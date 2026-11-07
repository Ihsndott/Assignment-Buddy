import { inflateRawSync } from "node:zlib";
import { MAX_ATTACHMENT_BYTES, validateAttachment } from "./requestValidation.mjs";
import { RequestError } from "./requestErrors.mjs";

export const MAX_FILE_BYTES = MAX_ATTACHMENT_BYTES;

function invalid(message = "The document content does not match a supported PDF or Word file.") {
  return new RequestError(422, "INVALID_DOCUMENT", message, { attachment: message });
}

function isWordZip(buffer) {
  // Inspect the bounded ZIP central directory, not a filename substring in arbitrary data.
  let end = -1;
  for (let offset = buffer.length - 22; offset >= Math.max(0, buffer.length - 65557); offset--) {
    if (buffer.readUInt32LE(offset) === 0x06054b50 && offset + 22 + buffer.readUInt16LE(offset + 20) === buffer.length) { end = offset; break; }
  }
  if (end < 0 || buffer.readUInt16LE(end + 4) || buffer.readUInt16LE(end + 6)) return false;
  const entries = buffer.readUInt16LE(end + 10);
  if (!entries || entries > 2000 || entries !== buffer.readUInt16LE(end + 8)) return false;
  const directorySize = buffer.readUInt32LE(end + 12);
  const directoryStart = buffer.readUInt32LE(end + 16);
  if (directoryStart + directorySize !== end) return false;
  let offset = directoryStart;
  let expanded = 0;
  const wanted = new Map();
  const names = new Set();
  for (let index = 0; index < entries; index++) {
    if (offset + 46 > end || buffer.readUInt32LE(offset) !== 0x02014b50) return false;
    const flags = buffer.readUInt16LE(offset + 8);
    const method = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const size = buffer.readUInt32LE(offset + 24);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const localOffset = buffer.readUInt32LE(offset + 42);
    const next = offset + 46 + nameLength + extraLength + commentLength;
    if (next > end || flags & 1 || ![0, 8].includes(method)) return false;
    const name = buffer.subarray(offset + 46, offset + 46 + nameLength).toString("utf8");
    if (names.has(name) || name.startsWith("/") || name.includes("..") || name.includes("\\")) return false;
    names.add(name);
    expanded += size;
    if (expanded > 50 * 1024 * 1024 || localOffset + 30 > directoryStart || buffer.readUInt32LE(localOffset) !== 0x04034b50) return false;
    const localNameLength = buffer.readUInt16LE(localOffset + 26);
    const dataStart = localOffset + 30 + localNameLength + buffer.readUInt16LE(localOffset + 28);
    if (dataStart + compressedSize > directoryStart || buffer.readUInt16LE(localOffset + 8) !== method || buffer.readUInt16LE(localOffset + 6) !== flags) return false;
    if (buffer.subarray(localOffset + 30, localOffset + 30 + localNameLength).toString("utf8") !== name) return false;
    if (name === "[Content_Types].xml" || name === "word/document.xml") {
      if (size > 2 * 1024 * 1024) return false;
      const data = buffer.subarray(dataStart, dataStart + compressedSize);
      const content = method === 8 ? inflateRawSync(data, { maxOutputLength: 2 * 1024 * 1024 }) : data;
      if (content.length !== size) return false;
      wanted.set(name, content.toString("utf8"));
    }
    offset = next;
  }
  return offset === end && /application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document\.main\+xml/.test(wanted.get("[Content_Types].xml") || "") && /<(?:[\w]+:)?document\b/.test(wanted.get("word/document.xml") || "");
}

export async function readDocument(file) {
  if (!file) return null;
  if (typeof file.name !== "string" || typeof file.arrayBuffer !== "function" || !Number.isFinite(file.size)) throw invalid();
  // Check metadata before allocating the additional attachment Buffer.
  if (file.size > MAX_FILE_BYTES) throw new RequestError(413, "DOCUMENT_TOO_LARGE", "Please choose a document no larger than 4 MB.", { attachment: "Maximum document size is 4 MB." });
  const metadataError = validateAttachment(file);
  if (metadataError) throw invalid(metadataError);
  if (!file.size || file.name.length > 200 || /[\r\n\x00]/.test(file.name)) throw invalid("Choose a non-empty document with a filename under 200 characters.");
  const content = Buffer.from(await file.arrayBuffer());
  if (content.length !== file.size || content.length > MAX_FILE_BYTES) throw invalid();
  const extension = file.name.split(".").pop().toLowerCase();
  let supported = false;
  try {
    if (extension === "pdf") supported = content.subarray(0, 5).toString() === "%PDF-" && content.subarray(-1024).includes(Buffer.from("%%EOF"));
    if (extension === "doc") supported = content.subarray(0, 8).equals(Buffer.from("d0cf11e0a1b11ae1", "hex")) && content.includes(Buffer.from("WordDocument", "utf16le"));
    if (extension === "docx") supported = isWordZip(content);
  } catch { supported = false; }
  if (!supported) throw invalid();
  const filename = file.name.split(/[\\/]/).pop().replace(/[^\p{L}\p{N}._ -]/gu, "_");
  const contentType = { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }[extension];
  return { filename, content, contentType };
}
