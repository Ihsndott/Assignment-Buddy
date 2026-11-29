"use client";

import { useSyncExternalStore } from "react";
import { homepageLinks } from "@/lib/homeNavigation.mjs";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Code2, Database, FilePenLine, GraduationCap, Mail, MapPin, Presentation, Smartphone } from "lucide-react";

const whatsappUrl = "https://wa.me/94761015198";
const contactEmail = "support@assignmentshelps.works";
const getYear = () => new Date().getFullYear();
const initialYear = getYear();
const subscribe = () => () => {};
const serverYear = () => null;

const services = [
  { label: "University Assignment Guidance", icon: FilePenLine },
  { label: "ICT Project Support", icon: Database },
  { label: "Final-Year Project Guidance", icon: GraduationCap },
  { label: "Academic Presentation Slides", icon: Presentation },
  { label: "Web Development Mentoring", icon: Code2 },
  { label: "Mobile App Development Mentoring", icon: Smartphone },
];

const linkStyle = "group inline-flex min-h-8 items-center gap-2 rounded-sm py-1 text-sm text-white transition-colors hover:text-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";
const iconStyle = "shrink-0 text-green-300 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none";
const headingStyle = "mb-2 font-poppins text-base font-semibold text-white lg:mt-3";
const homeGutters = "px-5 lg:pl-[max(clamp(16px,calc(7vw_-_64px),46px),calc((100%_-_1440px)/2_+_46px))] lg:pr-[calc(max(0px,(100%_-_1440px)/2)_+_clamp(40px,5.4vw,78px))]";

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className={iconStyle} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Footer() {
  const isHome = usePathname() === "/";
  const year = useSyncExternalStore(subscribe, getYear, serverYear);

  return (
    <footer className="mt-auto bg-primary-navy py-7 text-white sm:py-8">
      <ScrollReveal disabled={!isHome} direction="fade" className={isHome ? homeGutters : "mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12 xl:px-16"}>
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.09fr)_minmax(0,0.67fr)_minmax(0,1.24fr)_minmax(0,1fr)] lg:gap-x-0 lg:divide-x lg:divide-white/15">
          <div className="min-w-0 lg:pr-5">
            <Link href="/#home" className="inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Image src="/images/logo/logo.webp" alt="" width={48} height={48} className="size-12 shrink-0 rounded-md bg-white object-contain" />
              <span className="font-poppins text-base font-semibold text-white">Assignment Buddy</span>
            </Link>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/85">
              Assignment Buddy provides personalized university assignment help, ICT project support and final-year project guidance for ICBT, ESOFT and other higher education students across Sri Lanka.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)" className="group mt-3 grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:border-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none">
              <WhatsAppIcon />
            </a>
          </div>

          <nav aria-label="Footer quick links" className="min-w-0 lg:px-5">
            <h2 className={headingStyle}>Quick Links</h2>
            <ul>
              {homepageLinks.map(({ label, href }) => (
                <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="min-w-0 lg:px-5">
            <h2 className={headingStyle}>Our Services</h2>
            <ul>
              {services.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <Link href="/#services" className={linkStyle}>
                    <Icon size={15} className={iconStyle} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 lg:pl-5">
            <h2 className={headingStyle}>Contact Us</h2>
            <ul>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                  <WhatsAppIcon />
                  <span>WhatsApp: +94 76 101 5198<span className="sr-only"> (opens in a new tab)</span></span>
                </a>
              </li>
              <li className="flex min-h-8 items-center gap-2 py-1 text-sm text-white">
                <MapPin size={17} className="shrink-0 text-green-300" aria-hidden="true" />
                Sri Lanka
              </li>
              <li>
                <a href={`mailto:${contactEmail}`} className={linkStyle}>
                  <Mail size={17} className={iconStyle} aria-hidden="true" />
                  <span className="min-w-0 wrap-anywhere">{contactEmail}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/85 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p className="shrink-0">&copy; <span key={year ?? "initial"} suppressHydrationWarning>{year ?? initialYear}</span> Assignment Buddy. All rights reserved.</p>
          <p className="lg:text-right">
            Assignment Buddy is an independent academic support service with no institutional affiliation or endorsement.
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
