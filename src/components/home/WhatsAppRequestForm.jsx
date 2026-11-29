"use client";

import { useId, useState, useSyncExternalStore } from "react";

const whatsappUrl = "https://wa.me/94761015198";
const maxEncodedMessageLength = 6000;
const institutes = ["ICBT Campus", "ESOFT Metro Campus", "OTHM Qualifications", "Other"];
const fieldClassName = "min-h-11 w-full rounded-md border border-primary-navy/20 bg-white px-3 py-2 text-base text-primary-navy focus-visible:outline-2 focus-visible:outline-primary-navy";
const subscribe = () => () => {};
const hydrated = () => true;
const serverSnapshot = () => false;

export default function WhatsAppRequestForm() {
  const id = useId();
  const [institute, setInstitute] = useState("");
  const [lengthError, setLengthError] = useState(false);
  const interactive = useSyncExternalStore(subscribe, hydrated, serverSnapshot);
  const fieldId = (key) => `${id}-${key}`;

  function sendRequest(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (key) => form.elements.namedItem(fieldId(key));
    const keys = ["fullName", "email", "course", "institute", "message"];
    if (institute === "Other") keys.push("otherInstitute");

    const values = Object.fromEntries(keys.map((key) => {
      const input = field(key);
      const value = input.value.trim();
      input.value = value;
      input.setCustomValidity(value ? "" : key === "institute" ? "Select your institute." : "Please fill in this field.");
      return [key, value];
    }));

    if (values.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email)) {
      field("email").setCustomValidity("Enter a valid email address, such as name@example.com.");
    }

    if (!form.reportValidity()) return;

    const message = [
      "*New Assignment Buddy Request*",
      "",
      "Hello, I would like to request academic support.",
      "",
      `*Full Name:* ${values.fullName}`,
      `*Email:* ${values.email}`,
      `*Course / Module:* ${values.course}`,
      `*Institute:* ${values.otherInstitute || values.institute}`,
      `*Message:* ${values.message}`,
      "",
      "Thank you.",
    ].join("\n");

    const encodedMessage = encodeURIComponent(message.toWellFormed());
    if (encodedMessage.length > maxEncodedMessageLength) {
      setLengthError(true);
      return;
    }

    window.open(`${whatsappUrl}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      aria-labelledby={fieldId("heading")}
      onSubmit={sendRequest}
      onInput={(event) => {
        event.target.setCustomValidity("");
        if (lengthError) setLengthError(false);
      }}
      noValidate
      className="min-w-0 rounded-xl bg-white p-4 text-primary-navy sm:p-5"
    >
      <h3 id={fieldId("heading")} className="mb-3 font-poppins text-xl font-semibold text-primary-navy">Submit Your Request</h3>

      <div className="grid gap-3 md:grid-cols-2">
        <label htmlFor={fieldId("fullName")} className="grid min-w-0 gap-1 text-sm font-semibold">
          Full Name
          <input id={fieldId("fullName")} type="text" autoComplete="name" required className={fieldClassName} />
        </label>
        <label htmlFor={fieldId("email")} className="grid min-w-0 gap-1 text-sm font-semibold">
          Email Address
          <input id={fieldId("email")} type="email" autoComplete="email" required className={fieldClassName} />
        </label>
        <label htmlFor={fieldId("course")} className="grid min-w-0 gap-1 text-sm font-semibold">
          Course / Module
          <input id={fieldId("course")} type="text" required className={fieldClassName} />
        </label>
        <label htmlFor={fieldId("institute")} className="grid min-w-0 gap-1 text-sm font-semibold">
          Institute
          <select
            id={fieldId("institute")}
            required
            value={institute}
            onChange={(event) => setInstitute(event.target.value)}
            className={fieldClassName}
          >
            <option value="">Select your institute</option>
            {institutes.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        {institute === "Other" && (
          <label htmlFor={fieldId("otherInstitute")} className="grid min-w-0 gap-1 text-sm font-semibold md:col-span-2">
            Institution Name
            <input id={fieldId("otherInstitute")} type="text" required className={fieldClassName} />
          </label>
        )}
        <div className="grid min-w-0 gap-1 md:col-span-2">
          <label htmlFor={fieldId("message")} className="text-sm font-semibold">Your Message</label>
          <p id={fieldId("message-hint")} className="text-xs text-primary-navy/80">
            Include your deadline, the type of assignment or project, and the part you want help with.
          </p>
          <textarea id={fieldId("message")} aria-describedby={fieldId("message-hint")} rows={3} required className={`${fieldClassName} resize-y`} />
        </div>
      </div>

      <button
        type="submit"
        disabled={!interactive}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#137513] px-3 py-2 text-sm font-semibold text-white transition-colors enabled:cursor-pointer enabled:hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy disabled:opacity-60 motion-reduce:transition-none"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" className="shrink-0" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Send Request via WhatsApp
      </button>
      <p className="mt-2 text-center text-xs leading-relaxed text-primary-navy/80">This opens a draft in WhatsApp. Review it there and send it when you&apos;re ready.</p>
      {lengthError && (
        <p role="alert" className="mt-2 text-sm text-primary-navy">
          This request is too long for a WhatsApp link. Shorten your details and try again.
        </p>
      )}
      <noscript>
        <p className="mt-2 text-center text-xs text-primary-navy">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline">Open WhatsApp to enter your request directly</a>.
        </p>
      </noscript>
    </form>
  );
}
