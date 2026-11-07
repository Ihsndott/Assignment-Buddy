export const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;
export const institutes = ["ICBT", "ESOFT", "Other"];
export const assignmentTypes = [
  "Written Assignment",
  "ICT / Programming Project",
  "Presentation / Slides",
  "Research Support",
  "Other",
];

export const initialValues = {
  fullName: "", email: "", whatsapp: "", institute: "", otherInstitute: "",
  course: "", module: "", assignmentType: "", requirements: "", deadline: "", consent: false,
};

export function localCalendarDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function validateAttachment(file) {
  if (!file) return "";
  const extension = file.name.split(".").pop().toLowerCase();
  const mimeTypes = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };
  if (!Object.hasOwn(mimeTypes, extension)) return "Please choose a PDF or Word document (.pdf, .doc, or .docx).";
  // Some operating systems provide no MIME type; validate it when supplied.
  if (file.type && file.type.toLowerCase() !== mimeTypes[extension]) return "The file type does not match a supported PDF or Word document.";
  if (file.size > MAX_ATTACHMENT_BYTES) return "Please choose a file no larger than 4 MB.";
  return "";
}

export function validateRequest(values, today = localCalendarDate()) {
  const errors = {};
  const required = {
    fullName: "Enter your full name.", email: "Enter your email address.",
    whatsapp: "Enter your WhatsApp number.", institute: "Select your institute.",
    course: "Enter your course or program.", module: "Enter your module or subject.",
    assignmentType: "Select an assignment type.", requirements: "Describe your assignment requirements.",
    deadline: "Choose your assignment deadline.",
  };
  for (const [name, message] of Object.entries(required)) {
    if (!values[name].trim()) errors[name] = message;
  }
  if (values.email.trim() && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email.trim())) errors.email = "Enter a valid email address, such as name@example.com.";
  const phone = values.whatsapp.trim();
  const digits = phone.replace(/\D/g, "");
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15)) errors.whatsapp = "Enter a valid local or international number (7–15 digits); you can include +, spaces, brackets, or hyphens.";
  if (values.institute && !institutes.includes(values.institute)) errors.institute = "Select a listed institute.";
  if (values.institute === "Other" && !values.otherInstitute.trim()) errors.otherInstitute = "Specify your institute.";
  if (values.assignmentType && !assignmentTypes.includes(values.assignmentType)) errors.assignmentType = "Select a listed assignment type.";
  if (values.requirements.trim() && values.requirements.trim().length < 20) errors.requirements = "Please provide at least 20 characters of assignment details.";
  if (values.requirements.length > 3000) errors.requirements = "Keep assignment requirements within 3000 characters.";
  if (values.deadline) {
    const [year, month, day] = values.deadline.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.deadline) || localCalendarDate(date) !== values.deadline) errors.deadline = "Choose a valid calendar date.";
    else if (values.deadline < today) errors.deadline = "Choose today or a future date for your deadline.";
  }
  if (!values.consent) errors.consent = "Please confirm your details and consent to being contacted.";
  return errors;
}
