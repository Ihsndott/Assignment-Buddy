import test from "node:test";
import assert from "node:assert/strict";
import { smtpDiagnostics } from "./smtpDiagnostics.mjs";
import { createNotifier } from "./mailer.js";

test("SMTP diagnostics retain codes/stage but never arbitrary provider text", () => {
  const detail = smtpDiagnostics({ code: "EENVELOPE", command: "MAIL FROM", responseCode: 550, response: "550 5.7.1 Sender private-student@example.com rejected; private-password" }, "team_notification");
  assert.equal(detail.code, "EENVELOPE"); assert.equal(detail.command, "MAIL"); assert.equal(detail.smtpStatus, 550); assert.equal(detail.enhancedStatus, "5.7.1"); assert.equal(detail.rejectionStage, "sender");
  assert.equal(detail.sanitizedResponse, "550 5.7.1 Sender address or send-as policy");
  assert.ok(!JSON.stringify(detail).includes("private-"));
});

test("SMTP diagnostics separate recipient/content/connection stages and redact unknown responses", () => {
  for (const [command, rejectionStage] of [["RCPT TO", "recipient"], ["DATA", "message"], ["CONN", "connection_or_auth"]]) assert.equal(smtpDiagnostics({ command }, "team_notification").rejectionStage, rejectionStage);
  const detail = smtpDiagnostics({ response: "554 private student name and full token" }, "team_notification");
  assert.equal(detail.sanitizedResponse, "554 Provider details withheld"); assert.ok(!JSON.stringify(detail).includes("student name"));
});

test("development SMTP failure emits one serialized sanitized diagnostic, not an object lost by log capture", async () => {
  const lines = [], original = console.warn;
  const env = { NODE_ENV: "development", SMTP_HOST: "smtp.example.com", SMTP_PORT: "587", SMTP_SECURE: "false", SMTP_USER: "fixture-user", SMTP_PASS: "fixture-secret", SMTP_FROM: "sender@example.com", NOTIFICATION_EMAIL: "team@example.com" };
  const notify = createNotifier({ env, createTransport(options) {
    if (options.streamTransport) return { sendMail: async () => ({ message: Buffer.from("synthetic MIME") }) };
    return { close() {}, sendMail: async () => { throw Object.assign(new Error("private detail"), { code: "EENVELOPE", command: "RCPT TO", responseCode: 550, response: "550 5.1.1 Recipient private-student@example.com not found" }); } };
  } });
  console.warn = (...args) => lines.push(args);
  try {
    await assert.rejects(notify({ values: { fullName: "Private Student", email: "private-student@example.com" }, reference: "test-reference", requestId: "12345678-1234-1234-1234-123456789abc", submittedAt: new Date() }));
  } finally { console.warn = original; }
  assert.equal(lines.length, 1); assert.equal(lines[0].length, 1); assert.equal(typeof lines[0][0], "string");
  const detail = JSON.parse(lines[0][0].slice("[request-mail] ".length));
  assert.equal(detail.requestId, "12345678-1234-1234-1234-123456789abc"); assert.ok(!Number.isNaN(Date.parse(detail.timestamp)));
  assert.equal(detail.command, "RCPT"); assert.equal(detail.smtpStatus, 550); assert.equal(detail.rejectionStage, "recipient");
  assert.ok(!lines[0][0].includes("private-student")); assert.ok(!lines[0][0].includes("fixture-secret"));
});

test("mailer reports observed CONN timeout as not sent without claiming provider rejection", async () => {
  const env = { SMTP_HOST: "smtp.example.com", SMTP_PORT: "587", SMTP_SECURE: "false", SMTP_USER: "fixture-user", SMTP_PASS: "fixture-secret", SMTP_FROM: "sender@example.com", NOTIFICATION_EMAIL: "team@example.com" };
  const notify = createNotifier({ env, createTransport(options) {
    if (options.streamTransport) return { sendMail: async () => ({ message: Buffer.from("synthetic MIME") }) };
    return { close() {}, sendMail: async () => { throw Object.assign(new Error("connection timed out"), { code: "ETIMEDOUT", command: "CONN" }); } };
  } });
  await assert.rejects(notify({ values: { fullName: "Fixture", email: "test@example.com" }, reference: "fixture-reference", submittedAt: new Date() }), (error) => error.code === "EMAIL_CONNECTION_FAILED" && error.outcome === "not_sent" && error.message.includes("No request email was sent"));
});
