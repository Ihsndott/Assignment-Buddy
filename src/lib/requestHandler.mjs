import { createHash, randomUUID } from "node:crypto";
import { initialValues, validateRequest } from "./requestValidation.mjs";
import { MAX_FILE_BYTES, readDocument } from "./requestDocument.mjs";
import { RequestError } from "./requestErrors.mjs";
import { createRequestSecurity } from "./requestSecurity.mjs";

// Reserve room for bounded text fields and multipart headers below the platform cap.
export const MAX_REQUEST_BYTES = MAX_FILE_BYTES + 64 * 1024;
const limits = { fullName: 200, email: 254, whatsapp: 50, institute: 20, otherInstitute: 200, course: 200, module: 200, assignmentType: 60, requirements: 3000, deadline: 10 };
const allowed = new Set([...Object.keys(initialValues), "attachment", "website", "timeZone", "turnstileToken"]);

export function createAbuseGuard() {
  const buckets = new Map();
  let active = 0;
  return function guard(request, now = Date.now()) {
    const source = "shared"; // Additional local load guard only; never trust forwarded IPs.
    const key = createHash("sha256").update(source).digest("hex");
    for (const [id, bucket] of buckets) if (bucket.until <= now) buckets.delete(id);
    const bucket = buckets.get(key) || { count: 0, until: now + 60000 };
    if (active >= 4 || bucket.count >= 30 || (!buckets.has(key) && buckets.size >= 2000)) throw new RequestError(429, "RATE_LIMITED", "Too many requests. Please wait a minute or contact us on WhatsApp.");
    bucket.count++;
    buckets.set(key, bucket);
    active++;
    let released = false;
    return () => { if (!released) { active--; released = true; } };
  };
}

async function boundedFormData(request) {
  const contentType = request.headers.get("content-type") || "";
  if (!/^multipart\/form-data\s*;/i.test(contentType) || !/boundary=/i.test(contentType)) throw new RequestError(415, "UNSUPPORTED_MEDIA", "Submit this form with multipart/form-data.");
  const declared = request.headers.get("content-length");
  if (declared !== null && (!/^\d+$/.test(declared) || Number(declared) > MAX_REQUEST_BYTES)) throw new RequestError(413, "REQUEST_TOO_LARGE", "The complete request exceeds the 4 MB document allowance plus 64 KB for form data.");
  if (!request.body) throw new RequestError(400, "INVALID_BODY", "The request body is missing.");
  const reader = request.body.getReader();
  let timeout;
  const expired = new Promise((_, reject) => { timeout = setTimeout(() => { void reader.cancel().catch(() => {}); reject(new RequestError(408, "REQUEST_TIMEOUT", "The upload took too long. Please try a smaller document.")); }, 10000); });
  try {
    const consume = async () => {
      let size = 0;
      const chunks = [];
      while (true) {
        if (request.signal.aborted) throw new RequestError(400, "REQUEST_ABORTED", "The request was interrupted.");
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_REQUEST_BYTES) { void reader.cancel().catch(() => {}); throw new RequestError(413, "REQUEST_TOO_LARGE", "The complete request exceeds the 4 MB document allowance plus 64 KB for form data."); }
        chunks.push(value);
      }
      if (declared !== null && Number(declared) !== size) throw new RequestError(400, "INVALID_BODY", "The request body length is invalid.");
      return new Response(Buffer.concat(chunks, size), { headers: { "content-type": contentType } }).formData();
    };
    return await Promise.race([consume(), expired]);
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError(400, "INVALID_BODY", "The form data could not be read. Please try again.");
  } finally { clearTimeout(timeout); reader.releaseLock(); }
}

function calendarInZone(now, timeZone) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const value = (type) => parts.find((part) => part.type === type).value;
    return `${value("year")}-${value("month")}-${value("day")}`;
  } catch { throw new RequestError(422, "INVALID_TIMEZONE", "Your browser time zone is invalid. Please reload the page."); }
}

function validateForm(form, now) {
  for (const key of form.keys()) {
    if (!allowed.has(key) || form.getAll(key).length !== 1) throw new RequestError(400, "INVALID_FIELDS", "The request contains unexpected or repeated fields.");
  }
  const string = (name, max) => {
    const value = form.get(name) ?? "";
    if (typeof value !== "string" || value.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) throw new RequestError(422, "INVALID_FIELDS", "Please check the length and format of your information.", { [name]: `Use no more than ${max} characters and no control characters.` });
    return value;
  };
  if (string("website", 200).trim()) throw new RequestError(400, "INVALID_FORM", "The request could not be processed.");
  const values = { ...initialValues };
  for (const [name, max] of Object.entries(limits)) {
    const value = string(name, max);
    if (name !== "requirements" && /[\r\n]/.test(value)) throw new RequestError(422, "INVALID_FIELDS", "Please use a single line for this field.", { [name]: "Enter a single-line value." });
    values[name] = value.trim();
  }
  values.consent = string("consent", 5) === "true";
  const timeZone = string("timeZone", 100) || "Asia/Colombo";
  const errors = validateRequest(values, calendarInZone(now, timeZone));
  if (Object.keys(errors).length) throw new RequestError(422, "VALIDATION_FAILED", "Please check the highlighted fields.", errors);
  return values;
}

const json = (body, status = 200, retryAfter = 60) => Response.json(body, { status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": String(retryAfter) } : {}) } });

export function createRequestHandler({ sendNotification, sendStudentConfirmation, security = createRequestSecurity(), guard = createAbuseGuard(), now = () => new Date(), reference = () => `AB-${randomUUID()}`, diagnostic = (event) => { if (process.env.NODE_ENV === "development") console.info("[request-flow] " + JSON.stringify(event)); } }) {
  return async function POST(request) {
    // Generated here, never taken from a caller-controlled header or form field.
    const requestId = randomUUID();
    let requestReference;
    const trace = (event, details = {}) => diagnostic({ timestamp: new Date().toISOString(), requestId, ...(requestReference ? { reference: requestReference } : {}), event, ...details });
    const respond = (...args) => {
      const response = json(...args);
      response.headers.set("X-Request-ID", requestId);
      trace("response", { status: response.status, outcome: args[0].ok ? "accepted" : args[0].outcome });
      return response;
    };
    let release;
    let teamAttempted = false;
    trace("received");
    try {
      const origin = request.headers.get("origin");
      if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") throw new RequestError(403, "ORIGIN_REJECTED", "Submit your request from the Assignment Buddy website.");
      release = guard(request);
      await security.rateLimit(request);
      const form = await boundedFormData(request);
      const submittedAt = now();
      const values = validateForm(form, submittedAt);
      await security.verifyCaptcha(form.get("turnstileToken"));
      const attachment = await readDocument(form.get("attachment"));
      requestReference = reference();
      teamAttempted = true;
      trace("team_attempt", { hasAttachment: Boolean(attachment) });
      await sendNotification({ values, attachment, reference: requestReference, submittedAt, requestId });
      trace("team_accepted");
      let confirmationEmail = "accepted";
      try {
        // The confirmation never receives the uploaded document or other request details.
        trace("student_attempt");
        await sendStudentConfirmation({ values: { fullName: values.fullName, email: values.email }, reference: requestReference, requestId });
        trace("student_accepted");
      } catch {
        // Team acceptance is final for this submission: never retry or report total failure.
        confirmationEmail = "unconfirmed";
        trace("student_unconfirmed");
      }
      return respond({ ok: true, reference: requestReference, confirmationEmail, message: "Your request has been sent successfully! Our team will contact you to discuss your requirements.", ...(confirmationEmail === "unconfirmed" ? { warning: "Your request was received, but we could not confirm that the confirmation email was sent. Please do not submit again. Contact us on WhatsApp if you need help." } : {}) });
    } catch (error) {
      const definiteFailure = ["SMTP_NOT_CONFIGURED", "SMTP_MESSAGE_TOO_LARGE", "RECIPIENT_REJECTED", "INVALID_RECIPIENT"].includes(error.code);
      const outcome = error.outcome || (!teamAttempted || definiteFailure ? "not_sent" : "unknown");
      if (error instanceof RequestError) return respond({ ok: false, code: error.code, outcome, message: error.message, ...(error.fields ? { errors: error.fields } : {}) }, error.status, error.retryAfter);
      return respond({ ok: false, code: "REQUEST_FAILED", outcome, message: outcome === "unknown" ? "The sending outcome is unknown. Please contact us on WhatsApp before submitting again." : "We could not process your request. Your information has not been saved; please contact us on WhatsApp or try again." }, 500);
    } finally { release?.(); }
  };
}
