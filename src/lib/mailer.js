import nodemailer from "nodemailer";
import { RequestError } from "./requestErrors.mjs";
import { smtpDiagnostics } from "./smtpDiagnostics.mjs";

const addressPattern = /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/;
const unavailable = () => new RequestError(503, "SMTP_NOT_CONFIGURED", "Online submission is temporarily unavailable. Please contact us on WhatsApp.");

export function smtpConfiguration(env = process.env) {
  const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_SECURE", "SMTP_USER", "SMTP_PASS", "SMTP_FROM", "NOTIFICATION_EMAIL"];
  if (required.some((name) => !env[name]?.trim())) throw unavailable();
  const port = Number(env.SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535 || !["true", "false"].includes(env.SMTP_SECURE) || /[\s/:]/.test(env.SMTP_HOST) || !addressPattern.test(env.SMTP_FROM) || !addressPattern.test(env.NOTIFICATION_EMAIL)) throw unavailable();
  const maxMessageBytes = Number(env.SMTP_MAX_MESSAGE_BYTES || 20 * 1024 * 1024);
  if (!Number.isSafeInteger(maxMessageBytes) || maxMessageBytes <= 0) throw unavailable();
  return {
    options: {
      host: env.SMTP_HOST, port, secure: env.SMTP_SECURE === "true", requireTLS: env.SMTP_SECURE !== "true",
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000, dnsTimeout: 8000,
      pool: false, logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true,
    },
    from: env.SMTP_FROM, to: env.NOTIFICATION_EMAIL, maxMessageBytes,
  };
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

export function notificationMessage({ values, reference, attachment, submittedAt }, config) {
  const fields = [
    ["Request reference", reference], ["Student name", values.fullName], ["Email", values.email],
    ["WhatsApp number", values.whatsapp], ["Institute", values.institute === "Other" ? values.otherInstitute : values.institute],
    ["Course / program", values.course], ["Module / subject", values.module], ["Assignment type", values.assignmentType],
    ["Requirements", values.requirements], ["Deadline (student's local calendar)", values.deadline],
    ["Attachment", attachment?.filename || "None"], ["Submission date/time (UTC)", submittedAt.toISOString()],
    ["Contact consent", "Confirmed"],
  ];
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const rows = fields.map(([label, value]) => `<tr><th scope="row" style="padding:12px;text-align:left;vertical-align:top;border-bottom:1px solid #e2e8f0;width:180px">${escapeHtml(label)}</th><td style="padding:12px;border-bottom:1px solid #e2e8f0;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`).join("");
  return {
    from: config.from, to: config.to,
    subject: `New Assignment Buddy Request — ${reference}`,
    text, html: `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#071F50;background:#f1f9f1;padding:24px"><main style="max-width:760px;margin:auto;background:white;padding:24px"><h1 style="font-size:24px">New Assignment Buddy Request</h1><p>A student has requested academic guidance and support.</p><table style="width:100%;border-collapse:collapse">${rows}</table></main></body></html>`,
    attachments: attachment ? [{ ...attachment, contentDisposition: "attachment" }] : [],
    disableFileAccess: true, disableUrlAccess: true,
  };
}

export function studentConfirmationMessage({ values, reference }, config) {
  const paragraphs = [
    `Hello ${values.fullName},`,
    "Thank you for submitting your request to Assignment Buddy!",
    "We have successfully received your assignment support request.",
    `Request Reference: ${reference}`,
    "Our team will contact you as soon as possible to discuss your requirements.",
    "Thank you for choosing Assignment Buddy.",
    "Best regards,\nAssignment Buddy Team",
  ];
  return {
    from: config.from, to: values.email,
    subject: "Assignment Buddy — Request Received",
    text: paragraphs.join("\n\n"),
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;padding:16px;background:#f1f9f1;font-family:Arial,sans-serif;color:#071F50"><table role="presentation" style="width:100%;max-width:600px;margin:auto;border-collapse:collapse;background:white"><tr><td style="padding:24px;line-height:1.6;overflow-wrap:anywhere"><h1 style="font-size:22px;margin-top:0">Assignment Buddy</h1>${paragraphs.map((paragraph, index) => `<p style="margin:0 0 16px;white-space:pre-line${index === 3 ? ";font-weight:bold" : ""}">${escapeHtml(paragraph)}</p>`).join("")}</td></tr></table></body></html>`,
    attachments: [], disableFileAccess: true, disableUrlAccess: true,
  };
}

export function smtpFailureOutcome(error) {
  if (["EAUTH", "EDNS", "EMSGSIZE", "SMTP_NOT_CONFIGURED", "SMTP_MESSAGE_TOO_LARGE", "RECIPIENT_REJECTED", "INVALID_RECIPIENT"].includes(error.code) || (error.responseCode >= 400 && error.responseCode <= 599)) return "not_sent";
  return ["CONN", "EHLO", "HELO", "STARTTLS", "AUTH", "MAIL", "RCPT"].includes(String(error.command || "").split(/\s+/)[0]) ? "not_sent" : "unknown";
}

export function isSmtpConnectionFailure(error) {
  const command = String(error.command || "").split(/\s+/)[0];
  return ["EDNS", "ECONNREFUSED", "ECONNECTION", "ETIMEDOUT", "ESOCKET"].includes(error.code) && (command === "CONN" || (!command && ["EDNS", "ECONNREFUSED"].includes(error.code)));
}

export function createNotifier({ env = process.env, createTransport = nodemailer.createTransport, timeoutMs = 30000, messageBuilder = notificationMessage } = {}) {
  return async function sendNotification(request) {
    const config = smtpConfiguration(env);
    const message = messageBuilder(request, config);
    const recipient = message.to;
    if (typeof recipient !== "string" || !addressPattern.test(recipient)) throw new RequestError(422, "INVALID_RECIPIENT", "The email recipient is invalid.");
    // Compile once to measure actual MIME/base64 overhead before SMTP transmission.
    const compiler = createTransport({ streamTransport: true, buffer: true, disableFileAccess: true, disableUrlAccess: true });
    let compiled;
    try {
      compiled = await compiler.sendMail(message);
      if (!Buffer.isBuffer(compiled.message)) throw new Error("Invalid compiled message");
    } catch {
      const failure = new RequestError(502, "EMAIL_FAILED", "The notification could not be prepared. Please contact us on WhatsApp.");
      failure.outcome = "not_sent";
      throw failure;
    }
    if (compiled.message.length > config.maxMessageBytes) throw new RequestError(413, "SMTP_MESSAGE_TOO_LARGE", "This document makes the email larger than our provider allows. Please choose a smaller document or contact us on WhatsApp.", { attachment: "Choose a smaller document for email delivery." });
    const transport = createTransport(config.options);
    let timeout;
    try {
      const expired = new Promise((_, reject) => { timeout = setTimeout(() => {
        transport.close();
        reject(new RequestError(504, "SMTP_TIMEOUT", "Email confirmation timed out. It may have been sent; please contact us on WhatsApp before retrying."));
      }, timeoutMs); });
      const result = await Promise.race([
        transport.sendMail({ envelope: { from: config.from, to: [recipient], size: compiled.message.length }, raw: compiled.message, disableFileAccess: true, disableUrlAccess: true }),
        expired,
      ]);
      if (!result.accepted?.some((address) => typeof address === "string" && address.toLowerCase() === recipient.toLowerCase()) || result.rejected?.some((address) => typeof address === "string" && address.toLowerCase() === recipient.toLowerCase())) {
        throw new RequestError(502, "RECIPIENT_REJECTED", "Our email provider did not accept the notification. Please contact us on WhatsApp or try again.");
      }
    } catch (error) {
      if (env.NODE_ENV === "development") {
        const requestId = /^[a-f0-9-]{36}$/i.test(request.requestId || "") ? request.requestId : undefined;
        console.warn("[request-mail] " + JSON.stringify({ timestamp: new Date().toISOString(), requestId, ...smtpDiagnostics(error, messageBuilder === studentConfirmationMessage ? "student_confirmation" : "team_notification"), outcome: smtpFailureOutcome(error) }));
      }
      if (error instanceof RequestError) throw error;
      if (isSmtpConnectionFailure(error)) {
        const failure = new RequestError(502, "EMAIL_CONNECTION_FAILED", "We could not connect to our email provider. No request email was sent. Your details are still here; please try again later or contact us on WhatsApp.");
        failure.outcome = "not_sent";
        throw failure;
      }
      if (error.code === "EMSGSIZE" || error.responseCode === 552 || /(?:message|mail|size).*(?:too large|exceed|size limit)|too (?:large|big)/i.test(error.response || error.message || "")) throw new RequestError(413, "SMTP_MESSAGE_TOO_LARGE", "Our email provider rejected the email size. Please choose a smaller document or contact us on WhatsApp.");
      const outcome = smtpFailureOutcome(error);
      const failure = new RequestError(502, "EMAIL_FAILED", outcome === "not_sent" ? "The email provider did not accept your request. Your details are still here. Please contact us on WhatsApp or try again later." : "We could not confirm that your request was sent. It may already have reached our team. Please contact us on WhatsApp before submitting again.");
      failure.outcome = outcome;
      throw failure;
    } finally { clearTimeout(timeout); transport.close(); }
  };
}

export const sendNotification = createNotifier();
// Keep both sequential sends within the existing API/client timeout budget.
export const sendStudentConfirmation = createNotifier({ messageBuilder: studentConfirmationMessage, timeoutMs: 10000 });
