import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { RequestError } from "./requestErrors.mjs";

export const RATE_LIMIT_REQUESTS = 5;
export const RATE_LIMIT_SECONDS = 600;
export const TURNSTILE_ACTION = "student-request";
// One atomic script shared by every instance. TTL is not renewed by rejected attempts.
export const RATE_LIMIT_SCRIPT = `local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
local ttl = redis.call('TTL', KEYS[1])
if ttl < 0 then redis.call('EXPIRE', KEYS[1], ARGV[1]); ttl = tonumber(ARGV[1]) end
if count > tonumber(ARGV[2]) then return {0, ttl} end
return {1, ttl}`;

const unavailable = () => new RequestError(503, "SECURITY_UNAVAILABLE", "Request verification is temporarily unavailable. Your details have not been sent. Please try later or contact us on WhatsApp.");
const invalidCaptcha = () => new RequestError(422, "CAPTCHA_INVALID", "Please complete a fresh security check and try again.", { captcha: "Verification is missing, expired, or invalid. Complete the security check again." });

export function securityConfiguration(env = process.env) {
  const required = ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN", "RATE_LIMIT_HMAC_SECRET", "RATE_LIMIT_PLATFORM", "SITE_URL"];
  if (required.some((name) => !env[name]?.trim()) || env.RATE_LIMIT_HMAC_SECRET.length < 32) throw unavailable();
  let redis, site;
  try { redis = new URL(env.UPSTASH_REDIS_REST_URL); site = new URL(env.SITE_URL); } catch { throw unavailable(); }
  if (redis.protocol !== "https:" || !redis.hostname.endsWith(".upstash.io") || redis.username || redis.password || redis.pathname !== "/" || redis.search || redis.hash) throw unavailable();
  const localSite = ["localhost", "127.0.0.1", "[::1]"].includes(site.hostname);
  if ((site.protocol !== "https:" && !(env.NODE_ENV !== "production" && localSite && site.protocol === "http:")) || site.username || site.password || site.pathname !== "/" || site.search || site.hash) throw unavailable();
  if (env.RATE_LIMIT_PLATFORM !== "netlify" && !(env.RATE_LIMIT_PLATFORM === "local" && env.NODE_ENV !== "production" && localSite)) throw unavailable();
  // Do not permit public testing keys on a production deployment.
  if (env.NODE_ENV === "production" && [env.NEXT_PUBLIC_TURNSTILE_SITE_KEY, env.TURNSTILE_SECRET_KEY].some((value) => /^[123]x0+/.test(value))) throw unavailable();
  return { redisUrl: redis.origin, redisToken: env.UPSTASH_REDIS_REST_TOKEN, hmacSecret: env.RATE_LIMIT_HMAC_SECRET, secret: env.TURNSTILE_SECRET_KEY, hostname: site.hostname.toLowerCase(), platform: env.RATE_LIMIT_PLATFORM };
}

function normalizeClientIp(ip) {
  if (isIP(ip) === 4) return ip;
  if (isIP(ip) !== 6 || ip.includes("%")) throw unavailable();
  const normalized = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
  const [left, right] = normalized.split("::");
  const first = left ? left.split(":") : [];
  const last = right ? right.split(":") : [];
  const groups = right !== undefined ? [...first, ...Array(8 - first.length - last.length).fill("0"), ...last] : first;
  if (groups.slice(0, 5).every((group) => parseInt(group, 16) === 0) && parseInt(groups[5], 16) === 65535) {
    const high = parseInt(groups[6], 16), low = parseInt(groups[7], 16);
    return `${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`;
  }
  // Aggregate IPv6 privacy addresses to a /64, preventing trivial suffix rotation.
  return `${groups.slice(0, 4).map((group) => parseInt(group, 16).toString(16)).join(":")}::/64`;
}

export function clientRateKey(request, config, env = process.env) {
  let identity;
  if (config.platform === "local" && env.NODE_ENV !== "production") {
    identity = "local-development"; // Ignore all IP headers in a plain local Next server.
  } else {
    // SITE_ID is Netlify runtime metadata. This mode must only run behind Netlify ingress.
    if (env.NODE_ENV !== "production" || !env.SITE_ID || env.NETLIFY_DEV === "true") throw unavailable();
    identity = normalizeClientIp((request.headers.get("x-nf-client-connection-ip") || "").trim());
  }
  return `assignment-buddy:requests:v1:${createHmac("sha256", config.hmacSecret).update(identity).digest("hex")}`;
}

export function createRequestSecurity({ env = process.env, fetchImpl = fetch, now = () => Date.now() } = {}) {
  return {
    async rateLimit(request) {
      const config = securityConfiguration(env);
      const key = clientRateKey(request, config, env);
      let result;
      try {
        const response = await fetchImpl(config.redisUrl, {
          method: "POST", headers: { Authorization: `Bearer ${config.redisToken}`, "Content-Type": "application/json" },
          body: JSON.stringify(["EVAL", RATE_LIMIT_SCRIPT, "1", key, String(RATE_LIMIT_SECONDS), String(RATE_LIMIT_REQUESTS)]),
          cache: "no-store", redirect: "error", signal: AbortSignal.timeout(2000),
        });
        if (!response.ok) throw unavailable();
        result = (await response.json()).result;
        if (!Array.isArray(result) || ![0, 1].includes(result[0]) || !Number.isInteger(result[1]) || result[1] < 0 || result[1] > RATE_LIMIT_SECONDS) throw unavailable();
      } catch { throw unavailable(); }
      if (result[0] === 0) {
        const error = new RequestError(429, "RATE_LIMITED", "Too many requests. Please wait before trying again or contact us on WhatsApp.");
        error.retryAfter = Math.max(1, result[1]);
        throw error;
      }
    },
    async verifyCaptcha(token) {
      const config = securityConfiguration(env);
      if (typeof token !== "string" || !token.trim() || token.length > 2048) throw invalidCaptcha();
      let result;
      try {
        const response = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST", body: new URLSearchParams({ secret: config.secret, response: token }),
          cache: "no-store", redirect: "error", signal: AbortSignal.timeout(3000),
        });
        if (!response.ok) throw unavailable();
        result = await response.json();
        const codes = result?.["error-codes"];
        if (typeof result?.success !== "boolean" || (codes !== undefined && !Array.isArray(codes)) || codes?.some((code) => ["internal-error", "missing-input-secret", "invalid-input-secret", "bad-request"].includes(code))) throw unavailable();
      } catch { throw unavailable(); }
      const age = now() - Date.parse(result.challenge_ts);
      if (!result.success || typeof result.hostname !== "string" || result.hostname.toLowerCase() !== config.hostname || result.action !== TURNSTILE_ACTION || !Number.isFinite(age) || age < -30000 || age > 300000) throw invalidCaptcha();
      // Siteverify enforces single use; never cache a successful token or retry it.
    },
  };
}
