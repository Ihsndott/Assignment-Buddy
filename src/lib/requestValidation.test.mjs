import test from "node:test";
import assert from "node:assert/strict";
import { initialValues, localCalendarDate, validateAttachment, validateRequest } from "./requestValidation.mjs";

const today = "2026-11-06";
const valid = {
  ...initialValues, fullName: "Test Student", email: "student@example.com", whatsapp: "+94 76 101 5198",
  institute: "ICBT", course: "Computing", module: "Databases", assignmentType: "Written Assignment",
  requirements: "Please help me review my database design.", deadline: today, consent: true,
};
const check = (changes = {}) => validateRequest({ ...valid, ...changes }, today);

test("complete form passes without an attachment; required fields and consent fail when empty", () => {
  assert.deepEqual(check(), {});
  const errors = validateRequest(initialValues, today);
  for (const field of ["fullName", "email", "whatsapp", "institute", "course", "module", "assignmentType", "requirements", "deadline", "consent"]) assert.ok(errors[field], field);
  assert.equal(errors.otherInstitute, undefined);
  assert.ok(check({ fullName: "   ", course: "  ", module: " " }).fullName);
});

test("email format and local/international phone formats", () => {
  for (const email of ["student", "student@", "student@example", "a b@example.com", "a@@example.com"]) assert.ok(check({ email }).email, email);
  for (const whatsapp of ["0761015198", "+94 76 101 5198", "+1 (415) 555-0123", "0044 20 7946 0123"]) assert.equal(check({ whatsapp }).whatsapp, undefined, whatsapp);
  for (const whatsapp of ["123", "+94abc761015198", "1234567890123456", "12+3456789"]) assert.ok(check({ whatsapp }).whatsapp, whatsapp);
});

test("Other institute condition and supported dropdown options", () => {
  assert.ok(check({ institute: "Other" }).otherInstitute);
  assert.ok(check({ institute: "Other", otherInstitute: "   " }).otherInstitute);
  assert.deepEqual(check({ institute: "Other", otherInstitute: "My University" }), {});
  assert.deepEqual(check({ institute: "ESOFT", otherInstitute: "" }), {});
  assert.ok(check({ institute: "Unknown" }).institute);
  assert.ok(check({ assignmentType: "Unsupported" }).assignmentType);
});

test("requirements enforce meaningful minimum and maximum boundaries", () => {
  assert.ok(check({ requirements: "x".repeat(19) }).requirements);
  assert.ok(check({ requirements: " ".repeat(30) }).requirements);
  assert.ok(check({ requirements: ` ${"x".repeat(19)} ` }).requirements);
  assert.equal(check({ requirements: "x".repeat(20) }).requirements, undefined);
  assert.equal(check({ requirements: "x".repeat(3000) }).requirements, undefined);
  assert.ok(check({ requirements: "x".repeat(3001) }).requirements);
});

test("deadlines use local calendar dates, reject past and impossible dates", () => {
  assert.equal(localCalendarDate(new Date(2026, 0, 2, 0, 5)), "2026-01-02");
  assert.ok(check({ deadline: "2026-11-05" }).deadline);
  assert.equal(check({ deadline: today }).deadline, undefined);
  assert.equal(check({ deadline: "2026-11-07" }).deadline, undefined);
  for (const deadline of ["2026-02-30", "2026-13-01", "not-a-date", "2026-1-1"]) assert.ok(check({ deadline }).deadline, deadline);
});

test("optional PDF/Word attachments accept supported MIME types or an unavailable MIME type", () => {
  assert.equal(validateAttachment(null), "");
  for (const [name, type] of [
    ["brief.pdf", "application/pdf"], ["brief.DOC", "application/msword"],
    ["brief.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"], ["brief.pdf", ""],
  ]) assert.equal(validateAttachment({ name, type, size: 1024 }), "", name);
});

test("attachments reject unsupported extensions, mismatched MIME, and sizes above 4 MB", () => {
  for (const name of ["brief.ppt", "brief.exe", "brief.pdf.exe", "brief"]) assert.ok(validateAttachment({ name, type: "", size: 1024 }), name);
  assert.ok(validateAttachment({ name: "brief.pdf", type: "image/png", size: 1024 }));
  assert.equal(validateAttachment({ name: "brief.pdf", type: "application/pdf", size: 4 * 1024 * 1024 }), "");
  assert.ok(validateAttachment({ name: "brief.pdf", type: "application/pdf", size: 4 * 1024 * 1024 + 1 }).includes("4 MB"));
});
