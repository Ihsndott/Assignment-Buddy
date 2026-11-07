import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowDown, Check } from "lucide-react";

export default function HeroSection() {
  const audiences = [
    "ICBT Students",
    "ESOFT Students",
    "Other University Students",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F1F9F1]">
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 xl:col-span-6 min-w-0 flex flex-col items-start text-left z-10">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 bg-[#EAF4FF] border border-[#D5E8FF] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-[#071F50] tracking-wide mb-5">
              <span>Academic Support for University Students</span>
            </div>

            {/* Main Heading */}
            <ScrollReveal as="h1" direction="left" spring className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.15] tracking-tight mb-5">
              <span className="block text-[#071F50]">Get Expert</span>
              <span className="block text-[#168B16] mt-1">Assignment Support</span>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal as="p" direction="right" delay={0.12} className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-[480px] mb-8 font-inter">
              Get reliable academic guidance for your university assignments, ICT projects, and presentations. We&apos;re here to help you understand requirements, improve your work, and stay on track.
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal direction="up" delay={0.24} spring className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto">
              {/* Primary Button */}
              <Link
                href="/submit-request"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#137513] hover:bg-[#106410] text-white px-6 sm:px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#168B16] focus:ring-offset-2"
              >
                <span>Submit Your Request</span>
                <ArrowRight className="w-[19px] h-[19px] shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Secondary Button */}
              <Link
                href="/#how-it-works"
                className="group inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#071F50] text-[#071F50] hover:bg-[#071F50]/5 px-6 sm:px-7 py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#071F50] focus:ring-offset-2"
              >
                <span>How It Works</span>
                <ArrowDown className="w-[19px] h-[19px] shrink-0 transition-transform group-hover:translate-y-0.5" />
              </Link>
            </ScrollReveal>

            {/* Audience Indicators */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-3 sm:gap-x-4 text-xs sm:text-sm font-medium text-slate-700 pt-2 border-t border-slate-100/80 w-full">
              {audiences.map((audience, index) => (
                <div key={audience} className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-[19px] h-[19px] rounded-full bg-[#168B16] text-white shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{audience}</span>
                  {index < audiences.length - 1 && (
                    <span className="text-slate-300 ml-2 sm:ml-3 select-none" aria-hidden="true">
                      |
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:col-span-5 xl:col-span-6 relative isolate flex min-w-0 w-full items-center justify-center lg:justify-end bg-transparent">
            {/* Hero Image Container */}
           <div className="relative w-full max-w-[450px] h-[350px] sm:h-[380px] lg:h-[420px] overflow-hidden rounded-2xl bg-transparent">

               <Image
                      src="/images/hero/student-hero.png"
                      alt="University student receiving academic assignment support"
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(min-width: 1024px) 450px, (min-width: 640px) 450px, calc(100vw - 32px)"
                    />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

