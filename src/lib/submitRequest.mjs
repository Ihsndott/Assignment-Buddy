export const SUCCESS_MESSAGE = "Your request has been sent successfully! Our team will contact you to discuss your requirements.";

export class SubmissionError extends Error {
  constructor(message, fields = {}, outcome = "unknown") { super(message); this.fields = fields; this.outcome = outcome; }
}

export async function submitRequest(values, attachment, website, { fetchImpl = fetch, signal, turnstileToken = "", timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone } = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries(values)) form.append(name, String(value));
  form.append("website", website);
  form.append("timeZone", timeZone);
  form.append("turnstileToken", turnstileToken);
  if (attachment) form.append("attachment", attachment);
  let response;
  try {
    response = await fetchImpl("/api/requests", { method: "POST", body: form, signal });
  } catch {
    throw new SubmissionError("We could not confirm that your request was sent. Your details are still here. Please contact us on WhatsApp before retrying if the connection was interrupted.");
  }
  let result;
  try { result = await response.json(); } catch { throw new SubmissionError("The server returned an unexpected response. Your details are still here; please contact us on WhatsApp before retrying."); }
  if (!response.ok || result?.ok !== true || typeof result.reference !== "string" || !/^AB-[a-f0-9-]{36}$/i.test(result.reference)) {
    throw new SubmissionError(typeof result?.message === "string" ? result.message : "Your request could not be confirmed. Please contact us on WhatsApp before submitting again.", result?.errors && typeof result.errors === "object" ? result.errors : {}, result?.outcome === "not_sent" ? "not_sent" : "unknown");
  }
  return { message: SUCCESS_MESSAGE, reference: result.reference, ...(result.confirmationEmail === "unconfirmed" ? { warning: typeof result.warning === "string" ? result.warning : "Your request was received, but the confirmation email could not be confirmed. Please do not submit again; contact us on WhatsApp if you need help." } : {}) };
}
