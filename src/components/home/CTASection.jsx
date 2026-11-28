import { Code2, FilePenLine, GraduationCap } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import WhatsAppRequestForm from "./WhatsAppRequestForm";

const highlights = [
  { title: "Assignments", icon: FilePenLine },
  { title: "ICT Projects", icon: Code2 },
  { title: "Final-Year Projects", icon: GraduationCap },
];

export default function CTASection() {
  return (
    <section id="contact" aria-labelledby="cta-heading" className="bg-light-green px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1136px] items-center gap-6 rounded-xl bg-primary-navy p-4 sm:p-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8 lg:p-8">
        <ScrollReveal direction="left" className="min-w-0">
          <p className="mb-2 text-sm font-bold tracking-[0.1em] text-light-green">LET&apos;S GET STARTED</p>
          <h2 id="cta-heading" className="max-w-[18ch] font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-white">
            Need Help With Your Next Assignment?
          </h2>
          <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-white/90">
            Tell us what you&apos;re working on, and we&apos;ll help you find the right academic support.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold text-white sm:gap-x-4">
            {highlights.map(({ title, icon: Icon }) => (
              <li key={title} className="flex items-center gap-1.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-light-green text-primary-green">
                  <Icon aria-hidden="true" size={16} />
                </span>
                {title}
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1} className="min-w-0 lg:border-l lg:border-white/55 lg:pl-8">
          <WhatsAppRequestForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
