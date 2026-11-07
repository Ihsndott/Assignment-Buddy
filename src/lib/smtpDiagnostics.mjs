export function smtpDiagnostics(error, stage) {
  const command = String(error.command || "").split(/\s+/)[0];
  const response = typeof error.response === "string" ? error.response : "";
  const prefix = response.match(/^\s*(\d{3})(?:[-\s]+(\d\.\d{1,3}\.\d{1,3}))?/);
  // Only fixed phrases are logged: arbitrary provider text may echo addresses or content.
  const categories = [
    [/quota|mailbox full|storage allocation/i, "Provider quota or mailbox storage limit"],
    [/relay.*(?:denied|not permitted|not allowed)/i, "Relay denied"],
    [/sender|send.as|from address/i, "Sender address or send-as policy"],
    [/recipient|user unknown|no such user|mailbox unavailable|address.*not found/i, "Recipient address rejected"],
    [/size|too (?:large|big)/i, "Message size limit"],
    [/authentication|credentials|password|login/i, "Authentication rejected or required"],
    [/spam|blacklist|blocklist|policy|blocked/i, "Content or provider policy rejection"],
    [/header|rfc.?5322|message.id|message format/i, "Message header or format rejection"],
    [/connection|timeout|timed out/i, "Connection or timeout"],
  ];
  const reason = response ? categories.find(([pattern]) => pattern.test(response))?.[1] || "Provider details withheld" : "No SMTP response received";
  return {
    stage,
    code: /^[A-Z_]{2,30}$/.test(error.code || "") ? error.code : "OTHER",
    command: ["CONN", "EHLO", "HELO", "STARTTLS", "AUTH", "MAIL", "RCPT", "DATA"].includes(command) ? command : "OTHER",
    smtpStatus: Number.isInteger(error.responseCode) ? error.responseCode : prefix ? Number(prefix[1]) : undefined,
    enhancedStatus: prefix?.[2],
    sanitizedResponse: [prefix?.[1], prefix?.[2], reason].filter(Boolean).join(" "),
    rejectionStage: command === "MAIL" ? "sender" : command === "RCPT" ? "recipient" : command === "DATA" ? "message" : ["CONN", "EHLO", "HELO", "STARTTLS", "AUTH"].includes(command) ? "connection_or_auth" : "unclassified",
  };
}
