import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ClipboardCheck, Clock, Code2, GraduationCap, MessageCircle, Users } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const academicImage = "/images/why-choose-us/academic-support.webp";

const benefitGroups = [
  {
    direction: "left",
    benefits: [
      {
        title: "Personalized Guidance",
        description: "Bring your marking rubric and identify what your assignment needs to cover.",
        icon: Users,
      },
      {
        title: "Flexible Support",
        description: "Send a draft or code sample online and tell us what you want to work through.",
        icon: Clock,
      },
      {
        title: "Student-Focused Approach",
        description: "Use feedback to revise your own work and explain the choices you made.",
        icon: GraduationCap,
      },
    ],
  },
  {
    direction: "right",
    benefits: [
      {
        title: "Technical Expertise",
        description: "Trace a bug, review a SQL query or work through how your application handles data.",
        icon: Code2,
      },
      {
        title: "Clear Communication",
        description: "Share your deadline and questions on WhatsApp so we can clarify the brief.",
        icon: MessageCircle,
      },
      {
        title: "Structured Project Guidance",
        description: "Break a project into milestones and review how you document each stage.",
        icon: ClipboardCheck,
      },
    ],
  },
];

export default function WhyChooseUs() {
  const hasImage = existsSync(join(process.cwd(), "public", academicImage));

  return (
    <section id="why-choose-us" aria-labelledby="why-choose-heading" className="overflow-x-clip bg-light-green px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-[1200px] rounded-xl border-2 border-[#071F50] px-3 py-5 sm:px-5 sm:py-6 lg:px-8">
        <ScrollReveal direction="up" className="mb-6 text-center sm:mb-8">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">
            Why Choose Us
          </p>
          <h2 id="why-choose-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
            Why Choose Assignment Buddy?
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Supporting your academic journey with personalized guidance and practical expertise.
          </p>
        </ScrollReveal>

        <div className={`mx-auto grid gap-3 sm:grid-cols-2 sm:gap-4 ${hasImage ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)_minmax(0,1fr)]" : "max-w-[960px]"}`}>
          {hasImage && (
            <ScrollReveal direction="fade" className="mx-auto w-full max-w-[340px] self-center sm:col-span-2 lg:order-2 lg:col-span-1">
              <div className="relative aspect-[6/5]">
                <Image
                  src={academicImage}
                  alt="Laptop with a graduation cap and a stack of academic books"
                  fill
                  sizes="(min-width: 1200px) 330px, (min-width: 1024px) 28vw, 340px"
                  className="object-contain"
                />
              </div>
            </ScrollReveal>
          )}

          {benefitGroups.map(({ direction, benefits }) => (
            <ul key={direction} className={`grid min-w-0 auto-rows-fr gap-3 ${direction === "left" ? "lg:order-1" : "lg:order-3"}`}>
              {benefits.map(({ title, description, icon: Icon }, index) => (
                <ScrollReveal as="li" direction={direction} delay={index * 0.07} key={title}>
                  <div className="relative isolate flex h-full min-h-24 items-center gap-3 overflow-hidden rounded-[2rem] bg-white px-4 py-3 shadow-sm transition-[translate,box-shadow] duration-300 before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-4 before:rounded-l-[2rem] before:border-l-4 before:border-primary-green/65 before:transition-colors before:duration-300 hover:before:border-primary-green motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-reduce:transition-none motion-reduce:before:transition-none">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-light-green text-primary-green">
                      <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-poppins text-base leading-snug font-semibold text-primary-navy">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
