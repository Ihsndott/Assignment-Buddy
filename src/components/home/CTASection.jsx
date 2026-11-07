import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#071F50] px-6 py-10 text-center sm:px-10 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full border-[32px] border-white/5" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-48 w-48 rounded-full bg-[#168B16]/15" />
          <ScrollReveal as="h2" direction="zoom" id="cta-heading" className="font-poppins text-2xl font-bold text-white sm:text-3xl">Need Help With Your Next Assignment?</ScrollReveal>
          <ScrollReveal as="p" direction="fade" delay={0.1} className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/90">
            Tell us what you&apos;re working on, and we&apos;ll help you find the right academic support.
          </ScrollReveal>
          <ScrollReveal direction="fade" delay={0.2} className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/submit-request" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#137513] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none">
              Submit Your Request <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
            </Link>
            <a href="https://wa.me/94761015198" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none">
              <MessageCircle size={18} className="shrink-0" aria-hidden="true" /> Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
