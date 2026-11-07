import test from "node:test";
import assert from "node:assert/strict";
import { createRequestSecurity, securityConfiguration, clientRateKey, RATE_LIMIT_SCRIPT } from "./requestSecurity.mjs";
import { createRequestHandler } from "./requestHandler.mjs";
import { initialValues } from "./requestValidation.mjs";

// Synthetic configuration. All network calls below are intercepted; no provider is contacted.
const env = {
  NODE_ENV: "production", SITE_URL: "https://security-test.invalid", SITE_ID: "test-netlify-runtime",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "public-test-site-key", TURNSTILE_SECRET_KEY: "private-test-key",
  UPSTASH_REDIS_REST_URL: "https://security-test.upstash.io", UPSTASH_REDIS_REST_TOKEN: "test-redis-token",
  RATE_LIMIT_HMAC_SECRET: "synthetic-hmac-secret-at-least-32-characters", RATE_LIMIT_PLATFORM: "netlify",
};
const now = Date.parse("2026-11-06T12:00:00Z");
function request(token = "valid-token", headers = {}, origin = env.SITE_URL) {
  const form = new FormData();
  const values = { ...initialValues, fullName: "Test Student", email: "student@example.com", whatsapp: "+94761015198", institute: "ICBT", course: "Computing", module: "Databases", assignmentType: "Written Assignment", requirements: "Please guide my database design and structure.", deadline: "2026-11-06", consent: true };
  for (const [key, value] of Object.entries(values)) form.append(key, String(value));
  form.append("timeZone", "Asia/Colombo"); if (token !== null) form.append("turnstileToken", token);
  return new Request(`${origin}/api/requests`, { method: "POST", body: form, headers: { "x-nf-client-connection-ip": "198.51.100.10", ...headers } });
}
function provider() {
  const counters = new Map(), consumed = new Set(), calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    assert.equal(options.redirect, "error"); assert.equal(options.cache, "no-store"); assert.ok(options.signal);
    if (url === env.UPSTASH_REDIS_REST_URL) {
      const command = JSON.parse(options.body);
      assert.equal(command[0], "EVAL"); assert.equal(command[1], RATE_LIMIT_SCRIPT); assert.equal(command[2], "1"); assert.equal(command[4], "600"); assert.equal(command[5], "5");
      const count = (counters.get(command[3]) || 0) + 1; counters.set(command[3], count);
      return Response.json({ result: [count > 5 ? 0 : 1, 600] });
    }
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(options.body.get("secret"), env.TURNSTILE_SECRET_KEY);
    assert.equal(options.body.has("remoteip"), false);
    const token = options.body.get("response");
    if (token !== "valid-token" || consumed.has(token)) return Response.json({ success: false, "error-codes": ["timeout-or-duplicate"] });
    consumed.add(token);
    return Response.json({ success: true, hostname: "security-test.invalid", action: "student-request", challenge_ts: new Date(now).toISOString() });
  };
  return { fetchImpl, counters, calls };
}
function endpoint(security) {
  const emails = [];
  const post = createRequestHandler({ security, now: () => new Date(now), sendNotification: async (data) => { emails.push({ kind: "team", data }); }, sendStudentConfirmation: async (data) => { emails.push({ kind: "student", data }); } });
  return { post, emails };
}
const security = (fetchImpl, overrides = {}) => createRequestSecurity({ env: { ...env, ...overrides }, fetchImpl, now: () => now });

test("valid Turnstile token is checked after shared rate limit and before both emails", async () => {
  const upstream = provider(), api = endpoint(security(upstream.fetchImpl));
  const response = await api.post(request()); const result = await response.json();
  assert.equal(response.status, 200); assert.equal(result.ok, true);
  assert.deepEqual(api.emails.map(({ kind }) => kind), ["team", "student"]);
  assert.equal(api.emails[0].data.reference, api.emails[1].data.reference);
  assert.equal(upstream.calls.length, 2); assert.ok(upstream.calls[0].url.includes("upstash.io")); assert.ok(upstream.calls[1].url.includes("siteverify"));
});

test("missing, blank, invalid, expired and reused CAPTCHA tokens send no further emails", async () => {
  for (const token of [null, "", "expired-token", "invalid-token", "x".repeat(2049)]) {
    const upstream = provider(), api = endpoint(security(upstream.fetchImpl)); const response = await api.post(request(token));
    assert.equal(response.status, 422); assert.ok((await response.json()).errors.captcha); assert.equal(api.emails.length, 0);
  }
  const upstream = provider(), api = endpoint(security(upstream.fetchImpl));
  assert.equal((await api.post(request())).status, 200);
  assert.equal((await api.post(request())).status, 422); assert.equal(api.emails.length, 2);
});

test("CAPTCHA provider rejection, malformed response, network failure and outage fail closed", async () => {
  for (const failure of [async () => new Response("outage", { status: 503 }), async () => Response.json({}), async () => Response.json({ success: false, "error-codes": ["internal-error"] }), async () => Response.json({ success: false, "error-codes": ["invalid-input-secret"] }), async () => { throw new Error("private provider diagnostic"); }]) {
    const upstream = provider();
    const api = endpoint(security((url, options) => url.includes("siteverify") ? failure() : upstream.fetchImpl(url, options)));
    const response = await api.post(request()); const result = await response.json();
    assert.equal(response.status, 503); assert.equal(result.ok, false); assert.equal(api.emails.length, 0);
    assert.ok(!JSON.stringify(result).includes("private provider diagnostic"));
  }
});

test("successful CAPTCHA response still requires expected hostname, action and fresh timestamp", async () => {
  for (const changes of [{ hostname: "other.invalid" }, { action: "other-action" }, { challenge_ts: new Date(now - 300001).toISOString() }, { challenge_ts: "invalid" }]) {
    const upstream = provider();
    const api = endpoint(security((url, options) => url.includes("siteverify") ? Response.json({ success: true, hostname: "security-test.invalid", action: "student-request", challenge_ts: new Date(now).toISOString(), ...changes }) : upstream.fetchImpl(url, options)));
    assert.equal((await api.post(request())).status, 422); assert.equal(api.emails.length, 0);
  }
});

test("shared quota applies across independent handler instances and returns Retry-After", async () => {
  const upstream = provider();
  // Only the rate-limit portion is under test here; token consumption is tested above.
  const firstSecurity = security(upstream.fetchImpl), secondSecurity = security(upstream.fetchImpl);
  const first = endpoint({ ...firstSecurity, verifyCaptcha: async () => {} }), second = endpoint({ ...secondSecurity, verifyCaptcha: async () => {} });
  for (let index = 0; index < 5; index++) assert.equal((await (index % 2 ? first : second).post(request())).status, 200);
  const blocked = await first.post(request()); assert.equal(blocked.status, 429); assert.equal(blocked.headers.get("retry-after"), "600");
  assert.equal(first.emails.length + second.emails.length, 10);
  assert.equal(upstream.counters.size, 1);
});

test("missing mandatory production configuration and testing keys fail closed without network/email", async () => {
  for (const key of ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN", "RATE_LIMIT_HMAC_SECRET", "RATE_LIMIT_PLATFORM", "SITE_URL"]) {
    const api = endpoint(security(async () => assert.fail("no provider call with missing config"), { [key]: "" }));
    assert.equal((await api.post(request())).status, 503); assert.equal(api.emails.length, 0);
  }
  assert.throws(() => securityConfiguration({ ...env, NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA" }));
  assert.throws(() => securityConfiguration({ ...env, RATE_LIMIT_PLATFORM: "local" }));
});

test("shared provider outage or malformed result never falls back to in-memory acceptance", async () => {
  for (const fetchImpl of [async () => { throw new Error("private Redis detail"); }, async () => Response.json({ error: "redis failure" }), async () => Response.json({ result: [1, -1] }), async () => new Response("down", { status: 500 })]) {
    const api = endpoint(security(fetchImpl)), response = await api.post(request());
    assert.equal(response.status, 503); const result = await response.json(); assert.equal(result.ok, false); assert.equal(api.emails.length, 0); assert.ok(!JSON.stringify(result).includes("private Redis detail"));
  }
});

test("trusted metadata ignores arbitrary forwarded headers and pseudonymizes normalized IPs", () => {
  const config = securityConfiguration(env);
  const first = clientRateKey(request("x", { "x-forwarded-for": "203.0.113.20" }), config, env);
  const second = clientRateKey(request("x", { "x-forwarded-for": "203.0.113.99" }), config, env);
  assert.equal(first, second); assert.ok(!first.includes("198.51.100.10"));
  assert.equal(first, clientRateKey(request("x", { "x-nf-client-connection-ip": "::ffff:198.51.100.10" }), config, env));
  assert.equal(clientRateKey(request("x", { "x-nf-client-connection-ip": "2001:db8::1" }), config, env), clientRateKey(request("x", { "x-nf-client-connection-ip": "2001:0db8:0:0:1234::5" }), config, env));
  for (const ip of ["", "198.51.100.10,203.0.113.20", "198.51.100.10:1234"]) assert.throws(() => clientRateKey(request("x", { "x-nf-client-connection-ip": ip }), config, env));
  assert.throws(() => clientRateKey(request(), config, { ...env, SITE_ID: "" }));
  assert.throws(() => clientRateKey(request(), config, { ...env, NETLIFY_DEV: "true" }));
  assert.throws(() => clientRateKey(request(), config, { ...env, NODE_ENV: "development" }));
});

test("localhost development verifies through both providers without Netlify metadata; production stays closed", async () => {
  const localEnv = { ...env, NODE_ENV: "development", SITE_URL: "http://localhost:3000", RATE_LIMIT_PLATFORM: "local", SITE_ID: "" };
  const calls = [];
  const localSecurity = createRequestSecurity({ env: localEnv, now: () => now, fetchImpl: async (url, options) => {
    calls.push(url);
    if (url === env.UPSTASH_REDIS_REST_URL) { assert.equal(options.headers.Authorization, `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`); return Response.json({ result: [1, 600] }); }
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(options.body.get("response"), "valid-token");
    return Response.json({ success: true, hostname: "localhost", action: "student-request", challenge_ts: new Date(now).toISOString() });
  } });
  const api = endpoint(localSecurity);
  const response = await api.post(request("valid-token", { "x-nf-client-connection-ip": "", "x-forwarded-for": "203.0.113.99" }, localEnv.SITE_URL));
  assert.equal(response.status, 200); assert.equal(api.emails.length, 2); assert.equal(calls.length, 2);
  const config = securityConfiguration(localEnv);
  assert.equal(clientRateKey(request(), config, localEnv), clientRateKey(request("x", { "x-forwarded-for": "203.0.113.100" }), config, localEnv));
  assert.throws(() => securityConfiguration({ ...localEnv, NODE_ENV: "production" }), (error) => error.status === 503);
  assert.throws(() => securityConfiguration({ ...localEnv, SITE_URL: "" }), (error) => error.status === 503);
});
