"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function TurnstileVerification({ onToken, resetKey, disabled, error }) {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!loaded || !window.turnstile || !siteKey) return;
    let active = true;
    const clear = (text) => { if (active) { onToken(""); setVerified(false); setMessage(text); } };
    try {
      widgetRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey, action: "student-request", size: "compact", theme: "light", "response-field": false,
        callback: (token) => { if (active) { onToken(token); setVerified(true); setMessage(""); } },
        "expired-callback": () => clear("Verification expired. Please complete the security check again."),
        "timeout-callback": () => clear("Verification timed out. Please try the security check again."),
        "error-callback": () => { clear("Verification could not load. Please retry or contact us on WhatsApp."); return true; },
      });
    } catch { clear("Verification is unavailable. Please reload the page or contact us on WhatsApp."); }
    return () => {
      active = false;
      if (widgetRef.current !== null) window.turnstile?.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, [loaded, onToken]);

  function reset() {
    onToken(""); setVerified(false); setMessage("");
    if (!loaded || !window.turnstile || widgetRef.current === null) {
      setMessage("Verification is unavailable. Please reload the page or contact us on WhatsApp.");
      return;
    }
    if (widgetRef.current !== null && window.turnstile) {
      try { window.turnstile.reset(widgetRef.current); }
      catch { setMessage("Verification is unavailable. Please reload the page or contact us on WhatsApp."); }
    }
  }

  useEffect(() => {
    if (!resetKey || widgetRef.current === null) return;
    onToken(""); setVerified(false); setMessage("");
    try { window.turnstile?.reset(widgetRef.current); }
    catch { setMessage("Verification is unavailable. Please reload the page or contact us on WhatsApp."); }
  }, [resetKey, onToken]);

  return (
    <div data-captcha-verification tabIndex={-1} className="min-w-0 scroll-mt-28 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16]" aria-label="Security verification" aria-describedby="request-verification-message">
      <p className="mb-3 text-sm font-semibold text-[#071F50]">Security Verification <span aria-hidden="true" className="text-red-700">*</span></p>
      {siteKey && <Script id="request-turnstile" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setLoaded(true)} onError={() => { onToken(""); setVerified(false); setMessage("Verification could not load. Please reload the page or contact us on WhatsApp."); }} />}
      <div ref={containerRef} inert={disabled || undefined} className="min-h-16 w-full min-w-0" />
      <div id="request-verification-message" aria-live="polite" aria-atomic="true" className="mt-2 text-sm leading-relaxed">
        {(!siteKey || message || error) ? <p className="text-red-700">{!siteKey ? "Verification is temporarily unavailable. Please contact us on WhatsApp." : message || error}</p> : <p className="text-slate-600">{verified ? "Security check complete." : "Complete the security check before submitting."}</p>}
      </div>
      {(message || error) && siteKey && <button type="button" disabled={disabled} onClick={reset} className="mt-2 min-h-11 rounded-sm text-sm font-semibold text-[#071F50] underline focus-visible:outline-2 focus-visible:outline-[#168B16]">Retry security check</button>}
      {(!siteKey || message || error) && <a href="https://wa.me/94761015198" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded-sm py-2 text-sm font-semibold text-[#071F50] underline focus-visible:outline-2 focus-visible:outline-[#168B16]">Contact us on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>}
    </div>
  );
}
