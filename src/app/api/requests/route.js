// The legacy handler and mail transport are retained in src/lib for future use.
export function POST() {
  return Response.json(
    { ok: false, error: "Email submissions are no longer available. Please use the WhatsApp request form." },
    { status: 410, headers: { "Cache-Control": "no-store" } }
  );
}
