import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import nodemailer from "nodemailer";
import { createRequestHandler, createAbuseGuard, MAX_REQUEST_BYTES } from "./requestHandler.mjs";
import { readDocument, MAX_FILE_BYTES } from "./requestDocument.mjs";
import { RequestError } from "./requestErrors.mjs";
import { createNotifier, notificationMessage, studentConfirmationMessage, smtpConfiguration } from "./mailer.js";
import { initialValues } from "./requestValidation.mjs";
import { submitRequest, SUCCESS_MESSAGE } from "./submitRequest.mjs";

const reference = "AB-12345678-1234-1234-1234-123456789abc";
const valid = { ...initialValues, fullName: "Test Student", email: "student@example.com", whatsapp: "+94 76 101 5198", institute: "ICBT", course: "Computing", module: "Databases", assignmentType: "Written Assignment", requirements: "Please help me review my database design.", deadline: "2026-11-06", consent: true };
const config = { SMTP_HOST: "smtp.example.com", SMTP_PORT: "587", SMTP_SECURE: "false", SMTP_USER: "test-user", SMTP_PASS: "test-placeholder", SMTP_FROM: "sender@example.com", NOTIFICATION_EMAIL: "team@example.com" };
const now = new Date("2026-11-06T12:00:00Z");
const pdf = () => new File(["%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF"], "brief.pdf", { type: "application/pdf" });
function form(changes = {}) { const data = new FormData(); for (const [key, value] of Object.entries({ ...valid, ...changes })) data.append(key, String(value)); data.append("timeZone", "Asia/Colombo"); return data; }
function request(body = form(), headers = {}) { return new Request("http://localhost/api/requests", { method: "POST", body, headers }); }
const mockSecurity = { rateLimit: async () => {}, verifyCaptcha: async () => {} };
function handler(sendNotification = async () => {}, sendStudentConfirmation = async () => {}) { return createRequestHandler({ sendNotification, sendStudentConfirmation, security: mockSecurity, now: () => now, reference: () => reference }); }
async function expectFailure(post, req, status, field) { const response = await post(req); assert.equal(response.status, status); const body = await response.json(); assert.equal(body.ok, false); assert.equal(body.reference, undefined); if (field) assert.ok(body.errors[field]); return body; }

test("valid multipart submission reaches notifier once with a reference and validated in-memory attachment", async () => {
  const data = form(); data.append("attachment", pdf());
  let calls = 0;
  const post = handler(async (submission) => { calls++; assert.equal(submission.reference, reference); assert.equal(submission.values.fullName, valid.fullName); assert.equal(submission.attachment.filename, "brief.pdf"); assert.ok(Buffer.isBuffer(submission.attachment.content)); });
  const response = await post(request(data));
  assert.equal(response.status, 200); assert.equal((await response.json()).reference, reference); assert.equal(calls, 1);
});

test("server required fields, contact formats, deadline, consent and conditional institute validation", async () => {
  let calls = 0; const post = handler(async () => { calls++; });
  for (const [changes, field] of [
    [{ fullName: "" }, "fullName"], [{ email: "invalid" }, "email"], [{ whatsapp: "abc" }, "whatsapp"],
    [{ course: "" }, "course"], [{ module: "" }, "module"], [{ institute: "Other" }, "otherInstitute"],
    [{ assignmentType: "invalid" }, "assignmentType"], [{ consent: false }, "consent"],
    [{ requirements: "too short" }, "requirements"], [{ requirements: "x".repeat(3001) }, "requirements"],
    [{ deadline: "2026-11-05" }, "deadline"], [{ deadline: "2026-02-30" }, "deadline"],
  ]) await expectFailure(post, request(form(changes)), 422, field);
  assert.equal(calls, 0);
  assert.equal((await post(request(form({ institute: "Other", otherInstitute: "My University" })))).status, 200);
});

test("server uses student timezone at calendar boundaries and rejects invalid timezone", async () => {
  const post = createRequestHandler({ sendNotification: async () => {}, sendStudentConfirmation: async () => {}, security: mockSecurity, now: () => new Date("2026-11-06T20:00:00Z"), reference: () => reference });
  await expectFailure(post, request(form()), 422, "deadline"); // Already November 7 in Colombo.
  const data = form(); data.set("timeZone", "America/Los_Angeles");
  assert.equal((await post(request(data))).status, 200);
  data.set("timeZone", "invalid"); await expectFailure(post, request(data), 422);
});

test("malformed, repeated, unknown, honeypot and cross-origin submissions fail before mail", async () => {
  const post = handler(async () => assert.fail("must not send"));
  await expectFailure(post, request("not multipart", { "content-type": "text/plain" }), 415);
  await expectFailure(post, request("broken", { "content-type": "multipart/form-data; boundary=missing" }), 400);
  const repeated = form(); repeated.append("email", "other@example.com"); await expectFailure(post, request(repeated), 400);
  const unknown = form(); unknown.append("recipient", "attacker@example.com"); await expectFailure(post, request(unknown), 400);
  await expectFailure(post, request(form({ website: "spam" })), 400);
  await expectFailure(post, request(form(), { origin: "https://other.example.com" }), 403);
  await expectFailure(post, request(form({ fullName: "a\r\nb" })), 422);
});

test("total request cap checks declared and actual streamed size", async () => {
  const post = handler(async () => assert.fail("must not send"));
  await expectFailure(post, request(form(), { "content-length": String(MAX_REQUEST_BYTES + 1) }), 413);
  const body = new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(MAX_REQUEST_BYTES + 1)); controller.close(); } });
  await expectFailure(post, new Request("http://localhost/api/requests", { method: "POST", body, duplex: "half", headers: { "content-type": "multipart/form-data; boundary=x" } }), 413);
});

test("document metadata, MIME, signature, count and size limits", async () => {
  const post = handler(async () => assert.fail("must not send"));
  for (const file of [new File(["data"], "brief.exe"), new File(["data"], "brief.pdf", { type: "application/pdf" }), new File(["%PDF-1.7 %%EOF"], "brief.pdf", { type: "image/png" }), new File([""], "brief.pdf")]) {
    const data = form(); data.append("attachment", file); await expectFailure(post, request(data), 422, "attachment");
  }
  let read = false;
  await assert.rejects(readDocument({ name: "large.pdf", type: "application/pdf", size: MAX_FILE_BYTES + 1, arrayBuffer() { read = true; } }), (error) => error.status === 413);
  assert.equal(read, false);
  const twice = form(); twice.append("attachment", pdf()); twice.append("attachment", pdf()); await expectFailure(post, request(twice), 400);
  assert.equal(await readDocument(null), null);
  assert.equal((await readDocument(pdf())).filename, "brief.pdf");
  const doc = new File([Buffer.from("d0cf11e0a1b11ae1", "hex"), Buffer.from("WordDocument", "utf16le")], "brief.doc", { type: "application/msword" });
  assert.equal((await readDocument(doc)).contentType, "application/msword");
});

test("API accepts an exact 4 MB document and rejects one byte over before sending mail", async () => {
  assert.equal(MAX_FILE_BYTES, 4 * 1024 * 1024);
  assert.equal(MAX_REQUEST_BYTES, MAX_FILE_BYTES + 64 * 1024);
  const bytes = Buffer.alloc(MAX_FILE_BYTES);
  bytes.write("%PDF-1.7\n"); bytes.write("%%EOF", bytes.length - 5);
  const validForm = form(); validForm.append("attachment", new File([bytes], "limit.pdf", { type: "application/pdf" }));
  let calls = 0;
  const post = handler(async ({ attachment }) => { calls++; assert.equal(attachment.content.length, MAX_FILE_BYTES); });
  assert.equal((await post(request(validForm))).status, 200);
  const oversizedForm = form(); oversizedForm.append("attachment", new File([bytes, new Uint8Array(1)], "oversized.pdf", { type: "application/pdf" }));
  const result = await expectFailure(post, request(oversizedForm), 413, "attachment");
  assert.ok(result.errors.attachment.includes("4 MB")); assert.equal(calls, 1);
});

function zip(entries) {
  const locals = [], central = []; let offset = 0;
  for (const [name, text] of entries) {
    const filename = Buffer.from(name), content = Buffer.from(text);
    let crc = 0xffffffff;
    for (const byte of content) { crc ^= byte; for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0); }
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50); local.writeUInt16LE(20, 4); local.writeUInt32LE(crc, 14); local.writeUInt32LE(content.length, 18); local.writeUInt32LE(content.length, 22); local.writeUInt16LE(filename.length, 26);
    const entry = Buffer.concat([local, filename, content]); locals.push(entry);
    const record = Buffer.alloc(46); record.writeUInt32LE(0x02014b50); record.writeUInt16LE(20, 4); record.writeUInt16LE(20, 6); record.writeUInt32LE(crc, 16); record.writeUInt32LE(content.length, 20); record.writeUInt32LE(content.length, 24); record.writeUInt16LE(filename.length, 28); record.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([record, filename])); offset += entry.length;
  }
  const directory = Buffer.concat(central), end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
}

test("DOCX checks bounded ZIP structure and Word-specific content", async () => {
  const contents = '<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
  const content = zip([["[Content_Types].xml", contents], ["word/document.xml", '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body/></w:document>']]);
  const make = (bytes) => new File([bytes], "brief.docx", { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  assert.equal((await readDocument(make(content))).filename, "brief.docx");
  await assert.rejects(readDocument(make(zip([["random.txt", "not a Word document"]]))));
  await assert.rejects(readDocument(make(content.subarray(0, content.length - 5))));
});

test("process-local abuse guard limits concurrency and repeated attempts without trusting arbitrary proxy headers", () => {
  const guard = createAbuseGuard(), req = request(), releases = Array.from({ length: 4 }, () => guard(req, 100));
  assert.throws(() => guard(req, 100), (error) => error.status === 429);
  releases.forEach((release) => { release(); release(); });
  for (let index = 4; index < 30; index++) guard(req, 100)();
  assert.throws(() => guard(req, 100), (error) => error.status === 429);
  guard(req, 60101)();
});

const submission = () => ({ values: valid, reference, attachment: null, submittedAt: now });
function mockedNotifier(outcome, overrides = {}, messageBuilder = notificationMessage) {
  const messages = [], optionsSeen = []; let closed = 0;
  const notify = createNotifier({ env: { ...config, ...overrides }, messageBuilder, timeoutMs: 10, createTransport(options) {
    if (options.streamTransport) return nodemailer.createTransport(options); // Real MIME compilation, no SMTP.
    optionsSeen.push(options);
    return { close() { closed++; }, async sendMail(message) { messages.push(message); if (outcome instanceof Error) throw outcome; return typeof outcome === "function" ? outcome() : outcome; } };
  } });
  return { notify, messages, optionsSeen, get closed() { return closed; } };
}

test("mailer escapes HTML, includes text alternative, team-only envelope and raw attachment", async () => {
  const payload = submission(); payload.values = { ...valid, requirements: '<script>alert("test")</script> & details' }; payload.attachment = await readDocument(pdf());
  const message = notificationMessage(payload, { from: config.SMTP_FROM, to: config.NOTIFICATION_EMAIL });
  assert.ok(message.html.includes("&lt;script&gt;")); assert.ok(!message.html.includes("<script>")); assert.ok(message.text.includes("<script>")); assert.equal(message.to, config.NOTIFICATION_EMAIL); assert.equal(message.cc, undefined); assert.equal(message.bcc, undefined);
  const mock = mockedNotifier({ accepted: [config.NOTIFICATION_EMAIL], rejected: [] }); await mock.notify(payload);
  assert.equal(mock.messages.length, 1); const sent = mock.messages[0]; assert.deepEqual(sent.envelope.to, [config.NOTIFICATION_EMAIL]); assert.equal(sent.envelope.size, sent.raw.length); assert.ok(sent.raw.toString().includes('filename=brief.pdf')); assert.ok(sent.raw.toString().includes('multipart/alternative')); assert.equal(mock.optionsSeen[0].requireTLS, true); assert.ok(mock.closed > 0);
});

test("missing/invalid SMTP configuration never creates an SMTP transport", async () => {
  const notify = createNotifier({ env: {}, createTransport() { assert.fail("no transport without config"); } });
  await assert.rejects(notify(submission()), (error) => error.status === 503);
  assert.throws(() => smtpConfiguration({ ...config, NOTIFICATION_EMAIL: "a@example.com,b@example.com" }));
  await expectFailure(handler(notify), request(), 503);
});

test("SMTP rejection, failure, timeout, and provider size limits never return success", async () => {
  for (const outcome of [{ accepted: [], rejected: [config.NOTIFICATION_EMAIL] }, Object.assign(new Error("secret diagnostic"), { code: "EAUTH" })]) {
    const mock = mockedNotifier(outcome); const body = await expectFailure(handler(mock.notify), request(), 502); assert.ok(!JSON.stringify(body).includes("secret diagnostic")); assert.equal(mock.messages.length, 1);
  }
  const size = mockedNotifier({ accepted: [config.NOTIFICATION_EMAIL] }, { SMTP_MAX_MESSAGE_BYTES: "100" }); await assert.rejects(size.notify(submission()), (error) => error.status === 413); assert.equal(size.messages.length, 0);
  const rejectedSize = mockedNotifier(Object.assign(new Error("provider rejected size"), { responseCode: 552 })); await expectFailure(handler(rejectedSize.notify), request(), 413);
  const timeout = mockedNotifier(() => new Promise(() => {})); await assert.rejects(timeout.notify(submission()), (error) => error.status === 504); assert.ok(timeout.closed > 0);
});

test("frontend builds FormData and accepts only confirmed server success with a reference", async () => {
  let calls = 0;
  const result = await submitRequest(valid, pdf(), "", { timeZone: "Asia/Colombo", turnstileToken: "fresh-test-token", fetchImpl: async (url, options) => {
    calls++; assert.equal(url, "/api/requests"); assert.equal(options.method, "POST"); assert.ok(options.body instanceof FormData); assert.equal(options.body.get("turnstileToken"), "fresh-test-token"); assert.equal(options.body.get("consent"), "true"); assert.equal(options.body.get("attachment").name, "brief.pdf"); assert.equal(options.body.get("timeZone"), "Asia/Colombo"); return Response.json({ ok: true, reference });
  } });
  assert.equal(result.message, SUCCESS_MESSAGE); assert.equal(result.reference, reference); assert.equal(calls, 1);
  for (const fetchImpl of [async () => Response.json({ ok: false, message: "SMTP unavailable" }, { status: 503 }), async () => Response.json({ ok: true }), async () => new Response("invalid"), async () => { throw new Error("network"); }]) await assert.rejects(submitRequest(valid, null, "", { fetchImpl }));
});

test("actual form submit handler guards duplicate clicks, preserves errors/data, and resets only after confirmed success", async () => {
  const source = readFileSync(new URL("../components/forms/RequestForm.jsx", import.meta.url), "utf8");
  const functionSource = source.slice(source.indexOf("  async function handleSubmit("), source.indexOf("\n  const textField"));
  function mount(send, token = "verified-test-token") {
    const state = { values: { ...valid }, file: pdf(), errors: {}, success: null, sending: false };
    const context = {
      uncertainRef: { current: false }, values: state.values, turnstileToken: token, selectedFile: state.file, fileError: "", initialValues, submittingRef: { current: false }, websiteRef: { current: { value: "" } }, fileRef: { current: { value: "brief.pdf" } }, formRef: { current: { elements: [], querySelector: () => ({ focus() { state.captchaFocused = true; } }) } },
      validateRequest: () => ({}), validateAttachment: () => "", markChanged() {}, submitRequest: send, AbortController,
      window: { setTimeout, clearTimeout, requestAnimationFrame: (callback) => callback() },
      setErrors: (value) => { state.errors = value; }, setFileError() {}, setAttempted() {},
      setSuccess: (value) => { state.success = value; }, setValues: (value) => { state.values = value; }, setSelectedFile: (value) => { state.file = value; },
      setUncertain: (value) => { state.uncertain = value; }, setSending: (value) => { state.sending = value; }, setSubmissionError: (value) => { state.error = value; },
      setTurnstileToken: (value) => { state.token = value; }, setVerificationResetKey: (update) => { state.resetKey = update(state.resetKey || 0); },
    };
    const handle = vm.runInNewContext(`(${functionSource.trim()})`, context);
    return { state, submit: () => handle({ preventDefault() {} }) };
  }
  let finish, calls = 0;
  const success = mount(() => { calls++; return new Promise((resolve) => { finish = resolve; }); });
  const pending = success.submit(); await success.submit(); assert.equal(calls, 1); assert.equal(success.state.sending, true); assert.equal(success.state.values.fullName, valid.fullName);
  finish({ reference, message: SUCCESS_MESSAGE }); await pending;
  assert.equal(success.state.values.fullName, ""); assert.equal(success.state.file, null); assert.equal(success.state.success.reference, reference); assert.equal(success.state.sending, false);
  assert.equal(success.state.token, ""); assert.equal(success.state.resetKey, 1);
  const failure = mount(async () => { throw new Error("SMTP failed"); }); await failure.submit(); assert.equal(failure.state.values.fullName, valid.fullName); assert.ok(failure.state.file); assert.equal(failure.state.success, null); assert.equal(failure.state.error, "SMTP failed"); assert.equal(failure.state.sending, false);
  assert.equal(failure.state.token, ""); assert.equal(failure.state.resetKey, 1);
  assert.equal(failure.state.uncertain, true); await failure.submit(); assert.equal(failure.state.resetKey, 1);
  const partial = mount(async () => ({ reference, message: SUCCESS_MESSAGE, warning: "Request received. Please do not submit again." }));
  await partial.submit(); assert.equal(partial.state.values.fullName, ""); assert.equal(partial.state.file, null); assert.ok(partial.state.success.warning); assert.equal(partial.state.error, undefined);
  const missingCaptcha = mount(async () => assert.fail("no request without CAPTCHA"), "");
  await missingCaptcha.submit(); assert.ok(missingCaptcha.state.errors.captcha); assert.equal(missingCaptcha.state.captchaFocused, true);
});

test("student confirmation uses the actual name/reference, escaped HTML, plain text, configured sender and no attachments", async () => {
  const payload = { ...submission(), values: { ...valid, fullName: '<Student & "Name">' }, attachment: await readDocument(pdf()) };
  const message = studentConfirmationMessage(payload, { from: config.SMTP_FROM });
  assert.equal(message.subject, "Assignment Buddy — Request Received");
  assert.equal(message.from, config.SMTP_FROM); assert.equal(message.to, valid.email);
  assert.ok(message.text.includes(`Hello ${payload.values.fullName},`)); assert.ok(message.text.includes(`Request Reference: ${reference}`));
  assert.ok(message.html.includes("&lt;Student &amp; &quot;Name&quot;&gt;")); assert.ok(!message.html.includes(payload.values.fullName)); assert.ok(message.html.includes(reference));
  assert.ok(message.text.includes("Our team will contact you as soon as possible")); assert.ok(!message.text.includes("2 hours"));
  assert.deepEqual(message.attachments, []); assert.equal(message.cc, undefined); assert.equal(message.bcc, undefined);
  const mock = mockedNotifier({ accepted: [valid.email], rejected: [] }, {}, studentConfirmationMessage); await mock.notify(payload);
  assert.deepEqual(mock.messages[0].envelope.to, [valid.email]);
  assert.ok(!mock.messages[0].raw.toString().includes("filename=")); assert.ok(!mock.messages[0].raw.toString().includes("Content-Disposition: attachment"));
});

test("API awaits team SMTP acceptance before sending one student confirmation with matching reference", async () => {
  const order = [];
  const team = mockedNotifier(() => { order.push("team accepted"); return { accepted: [config.NOTIFICATION_EMAIL], rejected: [] }; });
  const student = mockedNotifier(() => { assert.deepEqual(order, ["team accepted"]); order.push("student accepted"); return { accepted: [valid.email], rejected: [] }; }, {}, studentConfirmationMessage);
  const data = form(); data.append("attachment", pdf());
  const response = await handler(team.notify, async (payload) => {
    assert.equal(payload.reference, reference); assert.equal(payload.attachment, undefined);
    assert.deepEqual(payload.values, { fullName: valid.fullName, email: valid.email }); await student.notify(payload);
  })(request(data));
  const body = await response.json(); assert.equal(response.status, 200); assert.equal(body.confirmationEmail, "accepted"); assert.equal(body.warning, undefined);
  assert.equal(team.messages.length, 1); assert.equal(student.messages.length, 1);
  assert.ok(team.messages[0].raw.toString().includes("filename=brief.pdf")); assert.ok(!student.messages[0].raw.toString().includes("filename="));
});

test("team rejection stops processing before the student confirmation", async () => {
  const team = mockedNotifier({ accepted: [], rejected: [config.NOTIFICATION_EMAIL] }); let confirmations = 0;
  await expectFailure(handler(team.notify, async () => { confirmations++; }), request(), 502);
  assert.equal(team.messages.length, 1); assert.equal(confirmations, 0);
});

test("student rejection/failure/timeout retains accepted API outcome and never repeats team notification", async () => {
  for (const outcome of [{ accepted: [], rejected: [valid.email] }, new Error("private SMTP detail"), () => new Promise(() => {})]) {
    const team = mockedNotifier({ accepted: [config.NOTIFICATION_EMAIL], rejected: [] });
    const student = mockedNotifier(outcome, {}, studentConfirmationMessage);
    const response = await handler(team.notify, student.notify)(request()); const body = await response.json();
    assert.equal(response.status, 200); assert.equal(body.ok, true); assert.equal(body.reference, reference); assert.equal(body.confirmationEmail, "unconfirmed");
    assert.ok(body.warning.includes("Please do not submit again")); assert.ok(!JSON.stringify(body).includes("private SMTP detail"));
    assert.equal(team.messages.length, 1); assert.equal(student.messages.length, 1);
    const frontend = await submitRequest(valid, null, "", { fetchImpl: async () => Response.json(body) });
    assert.equal(frontend.message, SUCCESS_MESSAGE); assert.equal(frontend.reference, reference); assert.equal(frontend.warning, body.warning);
  }
});
