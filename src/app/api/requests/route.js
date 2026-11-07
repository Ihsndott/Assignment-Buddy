import { createRequestHandler } from "@/lib/requestHandler.mjs";
import { sendNotification, sendStudentConfirmation } from "@/lib/mailer";

// App Router's default Node.js runtime; cacheComponents disallows a runtime override.
export const maxDuration = 60;

export const POST = createRequestHandler({ sendNotification, sendStudentConfirmation });
