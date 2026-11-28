"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { homepageLinks } from "@/lib/homeNavigation.mjs";

export default function Navbar({ integrated = false }) {
  const pathname = usePathname();

  if (pathname === "/" && !integrated) return null;

  return <Navigation key={pathname} pathname={pathname} integrated={integrated} />;
}

function Navigation({ pathname, integrated }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!integrated) return;

    const sections = homepageLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let frame = 0;

    function updateScrollState() {
      frame = 0;
      setIsScrolled(window.scrollY >= 50);

      const readingLine = headerRef.current.getBoundingClientRect().bottom + 12;
      const reachedBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      setActiveSection(reachedBottom ? "contact" : current?.id ?? "home");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [integrated]);

  useEffect(() => {
    if (!integrated) return;

    const hash = window.location.hash;
    const link = homepageLinks.find(({ href, id }) => id !== "home" && href.slice(1) === hash);
    const target = link && document.getElementById(link.id);
    if (!target) return;

    // The server-rendered fallbacks above the target can change height during hydration.
    function restoreAnchor() {
      if (window.location.hash !== hash) return;
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop);
      if (Math.abs(target.getBoundingClientRect().top - offset) > 2) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }

    const events = ["pointerdown", "wheel", "keydown", "hashchange", "popstate"];
    function stop() {
      window.clearInterval(interval);
      window.clearTimeout(expiry);
      events.forEach((event) => window.removeEventListener(event, stop));
    }

    const interval = window.setInterval(restoreAnchor, 200);
    const expiry = window.setTimeout(stop, 2500);
    events.forEach((event) => window.addEventListener(event, stop, { passive: true }));
    return stop;
  }, [integrated]);

  function closeMenu() {
    document.body.style.overflow = "";
    setIsOpen(false);
  }

  // Close mobile menu on ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onDesktop(event) {
      if (event.matches) closeMenu();
    }
    desktop.addEventListener("change", onDesktop);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const whatsappUrl = "https://wa.me/94761015198";

  return (
    <header ref={headerRef} role="banner" className={integrated ? `fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none ${isScrolled ? "bg-light-green shadow-[0_2px_8px_#071F501A]" : "bg-transparent"}` : "sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs"}>
      <div className={integrated ? "mx-auto max-w-[1440px] px-5 lg:max-w-none lg:pl-[max(clamp(16px,calc(7vw_-_64px),46px),calc((100%_-_1440px)/2_+_46px))] lg:pr-[calc(max(0px,(100%_-_1440px)/2)_+_clamp(40px,5.4vw,78px))]" : "max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"}>
        <div className={`relative flex items-center justify-between gap-3 ${integrated ? "h-[70px] lg:h-[76px]" : "h-[88px] sm:h-24"}`}>
          {/* Left: Brand Logo */}
          <Link
            href="/#home"
            className="flex min-w-0 items-center gap-2 sm:gap-3 focus:outline-hidden focus:ring-2 focus:ring-[#168B16] focus:ring-offset-2 rounded-lg z-10"
            aria-label="Assignment Buddy Homepage"
          >
            <div className={`relative shrink-0 ${integrated ? "size-[56px] lg:size-[62px]" : "size-[72px] sm:size-[78px]"}`}>
              <Image
                src="/images/logo/logo.webp"
                alt="Assignment Buddy Logo"
                width={78}
                height={78}
                sizes={integrated ? "(min-width: 1024px) 62px, 56px" : "(min-width: 640px) 78px, 72px"}
                className="w-full h-full object-contain rounded-md"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-poppins font-bold text-lg sm:text-xl tracking-tight text-[#071F50] leading-none">
                ASSIGNMENT <span className="block sm:inline text-[#168B16]">BUDDY</span>
              </span>
              <span className="text-[10px] sm:text-[13px] font-medium text-slate-500 tracking-tight mt-1 leading-none">
                Your Success, Our Commitment
              </span>
            </div>
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          <nav
            className={`hidden shrink-0 items-center whitespace-nowrap lg:flex ${integrated ? "ml-[clamp(68px,calc(15vw_-_86px),102px)] gap-3.5 xl:ml-[114px] xl:gap-5.5" : "gap-3 xl:gap-5"}`}
            aria-label="Main Navigation"
          >
            {homepageLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-semibold xl:text-base transition-colors ${
                    isActive
                      ? "text-[#071F50]"
                      : integrated ? "text-primary-navy hover:underline" : "text-slate-600 hover:text-[#071F50]"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#168B16] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: WhatsApp Button (Desktop) */}
          <div className={`hidden shrink-0 items-center lg:flex z-10 ${integrated ? "ml-auto" : ""}`}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-colors focus:outline-hidden focus:ring-2 focus:ring-offset-2 ${integrated ? `duration-300 motion-reduce:transition-none ${isScrolled ? "bg-[#137513] text-white hover:bg-[#106410] focus:ring-primary-green focus:ring-offset-light-green" : "bg-light-green text-primary-navy hover:bg-white focus:ring-white focus:ring-offset-primary-navy"}` : "bg-[#137513] hover:bg-[#106410] text-white shadow-xs hover:shadow-md active:scale-95 focus:ring-[#168B16]"}`}
              aria-label="WhatsApp Us at 076 101 5198"
            >
              <svg
                width="19"
                height="19"
                className="w-[19px] h-[19px] fill-current shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden shrink-0 items-center z-10">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-hidden focus:ring-2 ${integrated ? `duration-300 motion-reduce:transition-none ${isScrolled ? "text-primary-navy hover:bg-primary-navy/5 focus:ring-primary-navy" : "text-white hover:bg-white/15 focus:ring-white"}` : "text-slate-700 hover:text-[#071F50] hover:bg-slate-100 focus:ring-[#168B16]"}`}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close main navigation menu" : "Open main navigation menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className={`lg:hidden max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-slate-100 px-4 pt-3 pb-6 space-y-3 shadow-lg ${integrated ? "bg-light-green" : "bg-white"}`}
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {homepageLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-base font-semibold transition-colors ${
                    isActive
                      ? "text-[#137513] bg-green-50/80 font-bold"
                      : "text-slate-700 hover:text-[#071F50] hover:bg-slate-50"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#168B16]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-slate-100">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2.5 w-full bg-[#137513] hover:bg-[#106410] text-white py-3 px-4 rounded-full font-semibold text-sm transition-colors shadow-xs"
              aria-label="WhatsApp Us at 076 101 5198"
            >
              <svg
                width="19"
                height="19"
                className="w-[19px] h-[19px] fill-current shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WhatsApp Us (076 101 5198)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
