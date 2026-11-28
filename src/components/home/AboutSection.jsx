import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const photo = "/images/about/students-studying.webp";

const highlights = [
  "Coursework and assignment guidance",
  "Support for students across Sri Lanka",
  "Enquiries via WhatsApp",
  "Academic and technical project support",
];

export default function AboutSection() {
  const hasPhoto = existsSync(join(process.cwd(), "public", photo));
  const heading = (
    <ScrollReveal direction="right">
      <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">
        About Assignment Buddy
      </p>
      <h2 id="about-heading" className="max-w-[16ch] font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
        Your Assignment Support Partner
      </h2>
    </ScrollReveal>
  );

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-light-green pt-8 sm:pt-11">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-5 border-t border-primary-navy/15 pt-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-10 md:pt-8 lg:gap-16">
          {hasPhoto ? (
            <ScrollReveal direction="left" className="relative aspect-[4/3] overflow-hidden rounded-xl md:self-center">
              <Image
                src={photo}
                alt="Students studying together and discussing coursework"
                fill
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 42vw, 480px"
                className="object-cover"
              />
            </ScrollReveal>
          ) : heading}

          <div className="min-w-0">
            {hasPhoto && <div className="mb-3">{heading}</div>}
            <ScrollReveal as="p" direction="right" delay={0.08} className="leading-relaxed text-primary-navy">
              When assignment deadlines, projects and presentations pile up, it can be hard to know where to start. Assignment Buddy provides structured online academic support for university and higher education students across Sri Lanka.
            </ScrollReveal>
            <ScrollReveal as="p" direction="right" delay={0.14} className="mt-3 leading-relaxed text-primary-navy">
              We help you interpret assignment briefs, plan your coursework and use feedback to improve your own work. Our guidance covers academic writing, ICT and programming assignments, presentations, research and final-year projects.
            </ScrollReveal>

            <ul className="mt-4 grid items-start gap-x-4 gap-y-2 text-sm leading-snug font-semibold text-primary-navy sm:grid-cols-2">
              {highlights.map((highlight, index) => (
                <ScrollReveal key={highlight} as="li" direction="up" delay={index * 0.07} className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-x-2">
                  <Check aria-hidden="true" className="mt-0.5 size-4 text-primary-green" />
                  {highlight}
                </ScrollReveal>
              ))}
            </ul>

            <p className="mt-3 text-xs leading-relaxed text-primary-navy/75">
              Assignment Buddy is an independent service and is not affiliated with ICBT or ESOFT.
            </p>

            <ScrollReveal direction="up" delay={0.18} className="mt-4">
              <a href="#services" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-navy/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-navy motion-reduce:transition-none">
                Explore Our Services
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
