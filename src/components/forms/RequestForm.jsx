"use client";

import { useCallback, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { UserRound, GraduationCap, ClipboardList, UploadCloud, FileText, X, ArrowRight, CircleCheck } from "lucide-react";
import { assignmentTypes, initialValues, institutes, localCalendarDate, validateAttachment, validateRequest } from "@/lib/requestValidation.mjs";
import { submitRequest } from "@/lib/submitRequest.mjs";
import TurnstileVerification from "./TurnstileVerification";

const controlClass = "block min-h-12 w-full min-w-0 rounded-lg border bg-white px-3.5 py-3 text-base text-slate-700 placeholder:text-slate-500 focus:border-[#168B16] focus:outline-2 focus:outline-offset-2 focus:outline-[#168B16] aria-invalid:border-red-600 sm:text-sm";
const gridClass = "grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2";

function subscribeToCalendar(callback) {
  const timer = window.setInterval(callback, 60000);
  window.addEventListener("focus", callback);
  return () => { window.clearInterval(timer); window.removeEventListener("focus", callback); };
}
const serverCalendar = () => "";

function Field({ id, label, error, hint, children, optional = false, className = "" }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#071F50]">
        {label} {optional ? <span className="font-normal text-slate-500">(optional)</span> : <span className="text-red-700" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-slate-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function SectionLegend({ icon: Icon, children }) {
  return <legend className="mb-5 flex items-center gap-2.5 font-poppins text-lg font-semibold text-[#071F50]"><Icon size={22} className="shrink-0 text-[#168B16]" aria-hidden="true" />{children}</legend>;
}

export default function RequestForm() {
  const prefix = useId();
  const formRef = useRef(null);
  const fileRef = useRef(null);
  const submittingRef = useRef(false);
  const uncertainRef = useRef(false);
  const websiteRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [sending, setSending] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [success, setSuccess] = useState(null);
  const focusSuccess = useCallback((node) => {
    if (!node) return;
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "start" });
  }, []);
  const [uncertain, setUncertain] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [verificationResetKey, setVerificationResetKey] = useState(0);
  const handleVerification = useCallback((token) => {
    setTurnstileToken(token);
    if (token) setErrors((previous) => { const next = { ...previous }; delete next.captcha; return next; });
  }, []);
  // Empty during SSR; browser-local dates avoid UTC offsets and hydration mismatches.
  const today = useSyncExternalStore(subscribeToCalendar, localCalendarDate, serverCalendar);
  const id = (name) => `${prefix}-${name}`;

  function markChanged() { setSuccess(null); if (!uncertainRef.current) setSubmissionError(""); }

  function changeValue(event) {
    if (submittingRef.current) return;
    const { name, value, checked, type } = event.target;
    const next = { ...values, [name]: type === "checkbox" ? checked : value };
    setValues(next);
    markChanged();
    const validation = validateRequest(next);
    setErrors((previous) => {
      const updated = { ...previous };
      if (attempted || previous[name]) {
        if (validation[name]) updated[name] = validation[name];
        else delete updated[name];
      }
      if (name === "institute" && value !== "Other") delete updated.otherInstitute;
      return updated;
    });
  }

  function fieldProps(name, hint = false) {
    return {
      id: id(name), name, required: true, value: values[name],
      onBlur: () => {
        const message = validateRequest(values)[name];
        setErrors((previous) => { const next = { ...previous }; if (message) next[name] = message; else delete next[name]; return next; });
      },
      "aria-invalid": !!errors[name],
      "aria-describedby": [hint && `${id(name)}-hint`, errors[name] && `${id(name)}-error`].filter(Boolean).join(" ") || undefined,
      className: `${controlClass} border-slate-200 scroll-mt-28`,
    };
  }

  function chooseFiles(files) {
    if (submittingRef.current) return;
    markChanged();
    const file = files[0];
    const message = files.length > 1 ? "Please choose only one document." : validateAttachment(file);
    setSelectedFile(message ? null : file || null);
    setFileError(message);
    setErrors((previous) => { const next = { ...previous }; delete next.attachment; return next; });
    if (message && fileRef.current) fileRef.current.value = "";
  }

  function removeFile() {
    if (submittingRef.current) return;
    setSelectedFile(null);
    setFileError("");
    setErrors((previous) => { const next = { ...previous }; delete next.attachment; return next; });
    if (fileRef.current) { fileRef.current.value = ""; fileRef.current.focus(); }
    markChanged();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current || uncertainRef.current) return;
    markChanged();
    const nextErrors = validateRequest(values);
    if (!turnstileToken) nextErrors.captcha = "Please complete the security check before submitting.";
    const attachmentError = fileError || validateAttachment(selectedFile);
    if (attachmentError) nextErrors.attachment = attachmentError;
    setErrors(nextErrors);
    setFileError(attachmentError);
    setAttempted(true);
    if (Object.keys(nextErrors).length) {
      // DOM order also handles the conditional institute field and optional attachment.
      const invalid = Array.from(formRef.current.elements).find((element) => nextErrors[element.name]);
      invalid?.focus();
      if (!invalid && nextErrors.captcha) formRef.current.querySelector("[data-captcha-verification]")?.focus();
      return;
    }
    submittingRef.current = true;
    setSending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 60000);
    try {
      const result = await submitRequest(values, selectedFile, websiteRef.current?.value || "", { signal: controller.signal, turnstileToken });
      setSuccess(result);
      setValues({ ...initialValues });
      setSelectedFile(null);
      setFileError("");
      setErrors({});
      setAttempted(false);
      if (fileRef.current) fileRef.current.value = "";
      if (websiteRef.current) websiteRef.current.value = "";
    } catch (error) {
      if (error.outcome !== "not_sent") { uncertainRef.current = true; setUncertain(true); }
      setSubmissionError(error.message || "Your request could not be sent. Please contact us on WhatsApp.");
      const serverErrors = Object.fromEntries(Object.entries(error.fields || {}).filter(([name, message]) => (Object.hasOwn(initialValues, name) || name === "attachment" || name === "captcha") && typeof message === "string"));
      setErrors(serverErrors);
      if (serverErrors.attachment) setFileError(serverErrors.attachment);
      const firstInvalid = Object.keys(serverErrors)[0];
      if (firstInvalid) window.requestAnimationFrame(() => firstInvalid === "captcha" ? formRef.current?.querySelector("[data-captcha-verification]")?.focus() : formRef.current?.elements.namedItem(firstInvalid)?.focus());
    } finally {
      window.clearTimeout(timeout);
      submittingRef.current = false;
      setSending(false);
      setTurnstileToken("");
      setVerificationResetKey((value) => value + 1);
    }
  }

  const textField = (name, label, placeholder, extra = {}) => (
    <Field key={name} id={id(name)} label={label} error={errors[name]}>
      <input {...fieldProps(name)} onChange={changeValue} type="text" placeholder={placeholder} {...extra} />
    </Field>
  );

  if (success) {
    return (
      <section ref={focusSuccess} tabIndex={-1} aria-labelledby={id("success-heading")} className="min-w-0 scroll-mt-28 rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-[#071F50] shadow-sm focus:outline-none sm:px-8 sm:py-14">
        <CircleCheck size={60} className="mx-auto mb-5 text-[#168B16]" aria-hidden="true" />
        <h2 id={id("success-heading")} className="font-poppins text-2xl font-semibold sm:text-3xl">Request Submitted Successfully!</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">Thank you for choosing Assignment Buddy. Our team will contact you soon to discuss your requirements.</p>
        {success.reference && <p className="mt-5 break-all text-sm font-semibold">Request reference: {success.reference}</p>}
        {success.warning && <p className="mx-auto mt-5 max-w-lg rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">{success.warning}</p>}
        <Link href="/" className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#137513] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16] motion-reduce:transition-none sm:w-auto">Back to Home</Link>
      </section>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Student request form" aria-busy={sending} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <p className="mb-7 text-sm text-slate-500">Fields marked <span className="text-red-700">*</span> are required. Your details and optional document will be emailed to our team.</p>
      <div className="hidden" aria-hidden="true"><label htmlFor={id("website")}>Leave this field empty</label><input ref={websiteRef} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <noscript><p className="mb-5 text-sm text-red-700">Enable JavaScript to complete and check this form.</p></noscript>
      <fieldset disabled={!today || sending} className="min-w-0 space-y-7">
        <fieldset className="min-w-0">
          <SectionLegend icon={UserRound}>Personal Information</SectionLegend>
          <div className={gridClass}>
            {textField("fullName", "Full Name", "Enter your full name", { autoComplete: "name" })}
            {textField("email", "Email Address", "name@example.com", { type: "email", autoComplete: "email" })}
            <Field id={id("whatsapp")} label="WhatsApp Number" error={errors.whatsapp} hint="Include your country code for an international number, e.g. +94 76 101 5198.">
              <input {...fieldProps("whatsapp", true)} onChange={changeValue} type="tel" autoComplete="tel" placeholder="076 101 5198 or +94 76 101 5198" />
            </Field>
          </div>
        </fieldset>

        <fieldset className="min-w-0 border-t border-slate-100 pt-6">
          <SectionLegend icon={GraduationCap}>Academic Information</SectionLegend>
          <div className={gridClass}>
            <Field id={id("institute")} label="Institute" error={errors.institute}>
              <select {...fieldProps("institute")} onChange={changeValue}><option value="">Select your institute</option>{institutes.map((option) => <option key={option}>{option}</option>)}</select>
            </Field>
            {values.institute === "Other" && textField("otherInstitute", "Specify Your Institute", "Enter your institute name", { autoComplete: "organization" })}
            {textField("course", "Course / Program", "e.g. BSc in Computing")}
            {textField("module", "Module / Subject", "e.g. Database Systems")}
          </div>
        </fieldset>

        <fieldset className="min-w-0 border-t border-slate-100 pt-6">
          <SectionLegend icon={ClipboardList}>Assignment Details</SectionLegend>
          <div className={gridClass}>
            <Field id={id("assignmentType")} label="Assignment Type" error={errors.assignmentType}>
              <select {...fieldProps("assignmentType")} onChange={changeValue}><option value="">Select assignment type</option>{assignmentTypes.map((option) => <option key={option}>{option}</option>)}</select>
            </Field>
            <Field id={id("deadline")} label="Deadline" error={errors.deadline} hint="Select the date your assignment is due, using your local calendar. Choose today or a future date; support arrangements will be discussed with you.">
              <input {...fieldProps("deadline", true)} onChange={changeValue} type="date" min={today || undefined} />
            </Field>
            <Field id={id("requirements")} label="Assignment Requirements" error={errors.requirements} hint="Describe your topic, instructions, word count, and the guidance you need (20–3000 characters)." className="md:col-span-2">
              <textarea {...fieldProps("requirements", true)} onChange={changeValue} rows={5} minLength={20} maxLength={3000} placeholder="Tell us about your assignment and the support you need..." />
              <p className="mt-2 text-right text-xs text-slate-500" aria-label={`${values.requirements.length} of 3000 characters`}>{values.requirements.length} / 3000</p>
            </Field>
          </div>
        </fieldset>

        <div className="min-w-0 border-t border-slate-100 pt-6">
          <Field id={id("attachment")} label="Supporting Document" optional error={fileError} hint="One PDF or Word document (.pdf, .doc, .docx), up to 4 MB. Your document will be attached to the email sent to our team.">
            <div className="relative rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center focus-within:border-[#168B16] focus-within:ring-2 focus-within:ring-[#168B16] focus-within:ring-offset-2" onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = sending ? "none" : "copy"; }} onDrop={(event) => { event.preventDefault(); if (submittingRef.current) return; if (fileRef.current) fileRef.current.value = ""; chooseFiles(Array.from(event.dataTransfer.files)); }}>
              <UploadCloud size={28} className="mx-auto mb-3 text-[#168B16]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#071F50]">{selectedFile ? "Click to replace your document" : "Click to choose a document"}</p>
              <p className="mt-1 text-xs text-slate-500">or drag and drop it here</p>
              <input ref={fileRef} id={id("attachment")} name="attachment" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => { if (event.target.files.length) chooseFiles(Array.from(event.target.files)); }} aria-invalid={!!fileError} aria-describedby={`${id("attachment")}-hint${fileError ? ` ${id("attachment")}-error` : ""}`} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
            </div>
          </Field>
          <div aria-live="polite" className="min-w-0">
            {selectedFile && <div className="mt-3 flex min-w-0 items-center gap-3 rounded-lg bg-[#F1F9F1] p-3 text-sm">
              <FileText size={20} className="shrink-0 text-[#168B16]" aria-hidden="true" />
              <div className="min-w-0 flex-1"><p className="break-all font-medium text-[#071F50]">{selectedFile.name}</p><p className="mt-1 text-xs text-slate-500">{selectedFile.size < 1024 * 1024 ? `${(selectedFile.size / 1024).toFixed(1)} KB` : `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`}</p></div>
              <button type="button" onClick={removeFile} aria-label="Remove selected document" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#168B16]"><X size={19} aria-hidden="true" /></button>
            </div>}
          </div>
          {fileError && <button type="button" onClick={removeFile} className="mt-2 min-h-11 rounded-sm text-sm font-medium text-[#071F50] underline focus-visible:outline-2 focus-visible:outline-[#168B16]">Clear attachment error and continue without a file</button>}
        </div>

        <div className="border-t border-slate-100 pt-6">
          <div className="flex items-start gap-3">
            <input id={id("consent")} name="consent" type="checkbox" required checked={values.consent} onChange={changeValue} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${id("consent")}-error` : undefined} className="mt-1 h-5 w-5 shrink-0 scroll-mt-28 accent-[#168B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168B16]" />
            <label htmlFor={id("consent")} className="cursor-pointer text-sm leading-relaxed text-slate-700">I confirm that the information provided is accurate and agree to be contacted about my request. <span className="text-red-700" aria-hidden="true">*</span></label>
          </div>
          {errors.consent && <p id={`${id("consent")}-error`} className="mt-2 text-sm text-red-700">{errors.consent}</p>}
          <p className="mt-3 text-xs leading-relaxed text-slate-500">This form is for academic guidance and support to help you understand requirements and improve your own work.</p>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {attempted && Object.keys(errors).length > 0 && <p className="mb-4 text-sm text-red-700">Please review the highlighted fields before continuing.</p>}
        </div>
        <TurnstileVerification onToken={handleVerification} resetKey={verificationResetKey} disabled={sending} error={errors.captcha} />
        <button type="submit" disabled={sending || uncertain || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#137513] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16] disabled:cursor-default disabled:opacity-70 motion-reduce:transition-none sm:w-auto">
          {sending ? "Sending Request…" : "Submit Request"} <ArrowRight size={18} aria-hidden="true" />
        </button>
        <div role="status" aria-atomic="true">
          {sending && <p className="text-sm text-slate-600">Sending your request. Please keep this page open.</p>}
        </div>
        {submissionError && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800"><p>{submissionError}</p>{uncertain && <p className="mt-2 font-semibold">Submitting again is paused to avoid duplicate emails. Do not reload and resubmit until our team confirms the original outcome.</p>}<a href="https://wa.me/94761015198" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-sm font-semibold underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16]">Contact us on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></div>}
      </fieldset>
    </form>
  );
}
