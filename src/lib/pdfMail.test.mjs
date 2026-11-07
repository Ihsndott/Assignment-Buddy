import test from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { readDocument, MAX_FILE_BYTES } from "./requestDocument.mjs";
import { createNotifier, notificationMessage } from "./mailer.js";
import { createRequestHandler, MAX_REQUEST_BYTES } from "./requestHandler.mjs";
import { submitRequest } from "./submitRequest.mjs";
import { initialValues } from "./requestValidation.mjs";

function smallPdf() {
  let text = "%PDF-1.4\n";
  const offsets = [0];
  for (const [index, object] of ["<< /Type /Catalog /Pages 2 0 R >>", "<< /Type /Pages /Kids [3 0 R] /Count 1 >>", "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources <<>> >>"].entries()) {
    offsets.push(Buffer.byteLength(text)); text += `${index + 1} 0 obj\n${object}\nendobj\n`;
  }
  const xref = Buffer.byteLength(text);
  text += "xref\n0 4\n0000000000 65535 f \n" + offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  text += `trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(text);
}
const file = () => new File([smallPdf()], "brief.pdf", { type: "application/pdf" });
const values = { ...initialValues, fullName: "Fixture Student", email: "fixture@example.com", whatsapp: "+94761015198", institute: "ICBT", course: "Computing", module: "Databases", assignmentType: "Written Assignment", requirements: "Please provide feedback on my database design.", deadline: "2030-01-01", consent: true };
const env = { SMTP_HOST: "smtp.example.com", SMTP_PORT: "587", SMTP_SECURE: "false", SMTP_USER: "fixture-user", SMTP_PASS: "fixture-secret", SMTP_FROM: "sender@example.com", NOTIFICATION_EMAIL: "team@example.com" };
const payload = (attachment) => ({ values, attachment, reference: "AB-12345678-1234-1234-1234-123456789abc", submittedAt: new Date("2026-11-07T12:00:00Z") });

test("small PDF validates without changing bytes; invalid/oversized PDF fails before unnecessary buffer allocation", async () => {
  const document = await readDocument(file());
  assert.ok(Buffer.isBuffer(document.content)); assert.deepEqual(document.content, smallPdf()); assert.equal(document.contentType, "application/pdf");
  await assert.rejects(readDocument(new File(["not PDF data"], "invalid.pdf", { type: "application/pdf" })), (error) => error.status === 422);
  let converted = false;
  await assert.rejects(readDocument({ name: "oversize.pdf", type: "application/pdf", size: MAX_FILE_BYTES + 1, arrayBuffer() { converted = true; } }), (error) => error.status === 413);
  assert.equal(converted, false); assert.equal(MAX_FILE_BYTES, 4 * 1024 * 1024); assert.equal(MAX_REQUEST_BYTES, MAX_FILE_BYTES + 64 * 1024);
  const named = await readDocument(new File([smallPdf()], "folder/brief?.pdf", { type: "application/pdf" })); assert.equal(named.filename, "brief_.pdf");
});

test("real Nodemailer MIME compilation encodes the PDF as base64 with byte-for-byte recovery", async () => {
  const document = await readDocument(file());
  const message = notificationMessage(payload(document), { from: env.SMTP_FROM, to: env.NOTIFICATION_EMAIL });
  assert.equal(message.attachments[0].contentDisposition, "attachment"); assert.equal(message.attachments[0].filename, "brief.pdf");
  const compiled = await nodemailer.createTransport({ streamTransport: true, buffer: true, disableFileAccess: true, disableUrlAccess: true }).sendMail(message);
  const raw = compiled.message.toString();
  const part = raw.slice(raw.indexOf("Content-Type: application/pdf"));
  assert.ok(part.includes("Content-Transfer-Encoding: base64")); assert.ok(part.includes("filename=brief.pdf"));
  const encoded = part.split(/\r?\n\r?\n/)[1].split(/\r?\n--/)[0].replace(/\s/g, "");
  assert.deepEqual(Buffer.from(encoded, "base64"), smallPdf());
  assert.ok(compiled.message.length > document.content.length); assert.ok(raw.includes("Content-Type: text/html")); assert.ok(raw.includes("Content-Type: text/plain"));
});

test("PDF submission distinguishes CONN failure, uncertain DATA interruption and explicit DATA rejection end to end", async () => {
  for (const [smtpError, outcome, code] of [
    [{ code: "ETIMEDOUT", command: "CONN" }, "not_sent", "EMAIL_CONNECTION_FAILED"],
    [{ code: "ESOCKET", command: "DATA" }, "unknown", "EMAIL_FAILED"],
    [{ code: "EMESSAGE", command: "DATA", responseCode: 554, response: "554 5.7.1 policy rejection" }, "not_sent", "EMAIL_FAILED"],
  ]) {
    let smtpAttempts = 0, confirmations = 0, serverBody;
    const notify = createNotifier({ env, createTransport(options) {
      if (options.streamTransport) return nodemailer.createTransport(options);
      return { close() {}, async sendMail(message) { smtpAttempts++; assert.ok(message.raw.toString().includes("Content-Type: application/pdf")); throw Object.assign(new Error("synthetic failure"), smtpError); } };
    } });
    const post = createRequestHandler({ sendNotification: notify, sendStudentConfirmation: async () => { confirmations++; }, security: { rateLimit: async () => {}, verifyCaptcha: async () => {} }, now: () => new Date("2026-11-07T12:00:00Z") });
    await assert.rejects(submitRequest(values, file(), "", { turnstileToken: "mock-token", fetchImpl: async (_, options) => {
      const response = await post(new Request("http://localhost/api/requests", { method: "POST", body: options.body }));
      serverBody = await response.clone().json(); assert.equal(response.status, 502); return response;
    } }), (error) => error.outcome === outcome);
    assert.equal(serverBody.code, code); assert.equal(serverBody.outcome, outcome); assert.equal(serverBody.ok, false);
    assert.equal(smtpAttempts, 1); assert.equal(confirmations, 0);
  }
});

test("PDF MIME size cap rejects before SMTP rather than silently removing the attachment", async () => {
  let sent = false;
  const notify = createNotifier({ env: { ...env, SMTP_MAX_MESSAGE_BYTES: "100" }, createTransport(options) {
    if (options.streamTransport) return nodemailer.createTransport(options);
    sent = true; throw new Error("SMTP must not be created");
  } });
  await assert.rejects(notify(payload(await readDocument(file()))), (error) => error.status === 413 && error.code === "SMTP_MESSAGE_TOO_LARGE");
  assert.equal(sent, false);
});
