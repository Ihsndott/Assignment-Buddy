import test from "node:test";
import assert from "node:assert/strict";
import { smtpFailureOutcome, isSmtpConnectionFailure } from "./mailer.js";
import { submitRequest } from "./submitRequest.mjs";
import { createRequestHandler } from "./requestHandler.mjs";
import { RequestError } from "./requestErrors.mjs";

test("SMTP diagnostics distinguish definite pre-send/rejection failures from unknown DATA outcomes", () => {
  for (const error of [{ code: "EAUTH" }, { code: "EDNS" }, { code: "ECONNECTION", command: "CONN" }, { responseCode: 550 }, { responseCode: 451 }]) assert.equal(smtpFailureOutcome(error), "not_sent");
  assert.equal(smtpFailureOutcome({ code: "ECONNECTION", command: "DATA" }), "unknown");
  assert.equal(smtpFailureOutcome({ code: "ETIMEDOUT" }), "unknown");
});

test("observed ETIMEDOUT/CONN is a connection failure, never a message-policy rejection", () => {
  const error = { code: "ETIMEDOUT", command: "CONN" };
  assert.equal(isSmtpConnectionFailure(error), true); assert.equal(smtpFailureOutcome(error), "not_sent");
  assert.equal(isSmtpConnectionFailure({ code: "ETIMEDOUT", command: "DATA" }), false);
  assert.equal(isSmtpConnectionFailure({ code: "ETIMEDOUT" }), false);
  assert.equal(isSmtpConnectionFailure({ code: "EENVELOPE", command: "RCPT TO", responseCode: 550 }), false);
});

test("frontend preserves explicit not-sent versus unknown/network outcomes", async () => {
  for (const outcome of ["not_sent", "unknown"]) await assert.rejects(submitRequest({}, null, "", { fetchImpl: async () => Response.json({ ok: false, outcome, message: "safe message" }, { status: 502 }) }), (error) => error.outcome === outcome);
  await assert.rejects(submitRequest({}, null, "", { fetchImpl: async () => { throw new Error("network"); } }), (error) => error.outcome === "unknown");
});

test("API failures before email are explicitly not sent", async () => {
  const post = createRequestHandler({ security: { rateLimit: async () => { throw new RequestError(503, "SECURITY_UNAVAILABLE", "Unavailable"); } }, sendNotification: async () => assert.fail("no mail") });
  const response = await post(new Request("http://localhost/api/requests", { method: "POST", body: new FormData() }));
  assert.equal(response.status, 503); assert.equal((await response.json()).outcome, "not_sent");
});
