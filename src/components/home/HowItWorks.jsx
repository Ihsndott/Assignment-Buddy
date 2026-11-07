import ScrollReveal from "@/components/ui/ScrollReveal";
import { FilePenLine, ClipboardCheck, BookOpenCheck } from "lucide-react";

const steps = [
  {
    title: "Submit Your Request",
    description: "Fill in the form with your course, assignment details, and deadline.",
    icon: FilePenLine,
  },
  {
    title: "We Review Your Requirements",
    description: "Our team reviews your request and contacts you to discuss suitable academic support.",
    icon: ClipboardCheck,
  },
  {
    title: "Receive Guidance & Support",
    description: "Get academic guidance, feedback, and support based on the agreed requirements.",
    icon: BookOpenCheck,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="right" className="mb-10 text-center">
          <h2 id="how-it-works-heading" className="font-poppins text-2xl font-bold text-[#071F50] sm:text-3xl">How It Works</h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#168B16]" />
          <p className="mt-4 text-base text-slate-600">Get started in three simple steps.</p>
        </ScrollReveal>
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <ScrollReveal as="li" direction="up" spring delay={index * 0.12} key={title} className="relative min-w-0 text-center">
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-[calc(50%+2rem)] top-7 hidden h-px w-[calc(100%-2rem)] bg-[#168B16]/20 md:block" />
              )}
              <span className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F1F9F1] font-poppins text-xl font-bold text-[#168B16]">
                <span className="sr-only">Step </span>{index + 1}
              </span>
              <div className="mb-3 flex items-start justify-center gap-2 text-[#168B16]">
                <Icon size={20} strokeWidth={1.7} className="mt-0.5 shrink-0" aria-hidden="true" />
                <h3 className="font-poppins text-lg font-semibold text-[#071F50]">{title}</h3>
              </div>
              <p className="mx-auto max-w-xs text-sm leading-relaxed text-slate-600">{description}</p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
