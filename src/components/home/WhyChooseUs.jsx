import ScrollReveal from "@/components/ui/ScrollReveal";
import { UserRoundCheck, Clock, Clock3, GraduationCap } from "lucide-react";

const benefits = [
  {
    title: "Personalized Guidance",
    description: "Support tailored to individual course and assignment requirements.",
    icon: UserRoundCheck,
  },
  {
    title: "Quick & Friendly Response",
    description: "Our team aims to contact you within 2 hours of receiving your request to discuss your academic requirements.",
    icon: Clock,
  },
  {
    title: "Timely Support",
    description: "Organized assistance based on your academic deadlines, without guaranteeing specific turnaround times.",
    icon: Clock3,
  },
  {
    title: "Student-Friendly Experience",
    description: "A straightforward request process for ICBT, ESOFT, and other university students.",
    icon: GraduationCap,
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-[#F1F9F1] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="left" className="mb-9 text-center">
          <h2 id="why-choose-heading" className="font-poppins text-2xl font-bold text-[#071F50] sm:text-3xl">
            Why Choose Assignment Buddy?
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#168B16]" />
          <p className="mt-4 text-base text-slate-600">Reliable academic guidance designed around your needs.</p>
        </ScrollReveal>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, description, icon: Icon }, index) => (
            <ScrollReveal as="li" direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.07} key={title} className="min-w-0 rounded-xl p-4 transition-colors hover:bg-white/80 motion-reduce:transition-none">
              <Icon size={28} strokeWidth={1.7} className="mb-4 text-[#168B16]" aria-hidden="true" />
              <h3 className="mb-2 font-poppins text-lg font-semibold text-[#071F50]">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{description}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
