"use client";

import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  const isHome = usePathname() === "/";
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#071F50] py-8 text-white">
      <ScrollReveal disabled={!isHome} direction="fade" className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-10">
          <div className="min-w-0">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Image src="/images/logo/logo.jpg" alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-md bg-white object-contain" />
              <span className="font-poppins text-lg font-bold text-white">Assignment Buddy</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">Academic guidance for university assignments, ICT projects, and presentations. Your success, our commitment.</p>
          </div>
          <nav aria-label="Footer navigation" className="min-w-0">
            <h2 className="mb-3 font-poppins text-sm font-semibold text-white">Quick Links</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {[
                { label: "Home", href: "/" },
                { label: "Submit Request", href: "/submit-request" },
                { label: "How It Works", href: "/#how-it-works" },
              ].map(({ label, href }) => (
                <li key={href}><Link href={href} className="inline-block rounded-sm py-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">
            <h2 className="mb-3 font-poppins text-sm font-semibold text-white">Contact Us</h2>
            <p className="mb-2 text-sm text-slate-300">Chat with us on WhatsApp</p>
            <a href="https://wa.me/94761015198" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm py-1 text-sm text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <MessageCircle size={18} className="shrink-0 text-green-300" aria-hidden="true" />
              +94 76 101 5198
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <p className="mt-7 border-t border-white/10 pt-5 text-center text-xs text-slate-300">
          © {year} Assignment Buddy. All rights reserved.
        </p>
      </ScrollReveal>
    </footer>
  );
}
