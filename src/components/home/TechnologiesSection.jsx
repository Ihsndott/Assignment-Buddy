import Image from "next/image";
import { Braces, Database, Wrench } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = [
  {
    title: "Programming Languages",
    icon: Braces,
    technologies: [
      ["Python", "python"],
      ["Java", "java"],
      ["JavaScript", "javascript"],
      ["C#", "csharp"],
      ["PHP", "php"],
    ],
  },
  {
    title: "Frameworks & Tools",
    icon: Wrench,
    technologies: [
      ["React", "react"],
      ["Next.js", "nextjs"],
      ["Node.js", "nodejs"],
    ],
  },
  {
    title: "Databases",
    icon: Database,
    technologies: [
      ["MongoDB", "mongodb"],
      ["MySQL", "mysql"],
    ],
  },
];

export default function TechnologiesSection() {
  return (
    <section aria-labelledby="technologies-heading" className="overflow-x-clip bg-light-green py-8 sm:py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="mb-8 text-center">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">
            Technologies We Support
          </p>
          <h2 id="technologies-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
            Tools &amp; Technologies for Your Projects
          </h2>
          <p className="mx-auto mt-2 max-w-[65ch] text-base leading-relaxed text-primary-navy/85">
            Get technical guidance for your assignments and projects across popular programming languages, frameworks, and databases.
          </p>
        </ScrollReveal>

        <div className="grid gap-x-4 gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {categories.map(({ title, icon: Icon, technologies }, index) => (
            <ScrollReveal
              key={title}
              as="article"
              direction="up"
              delay={index * 0.08}
              className="relative flex min-w-0 flex-col justify-center rounded-xl border border-primary-green/25 px-3 pt-7 pb-5 transition-colors duration-300 hover:border-primary-green motion-reduce:transition-none sm:px-4 md:last:col-span-2 md:last:w-full md:last:max-w-[20rem] md:last:justify-self-center"
            >
              <h3 className="absolute top-0 left-1/2 inline-flex max-w-[calc(100%_-_1rem)] -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-primary-green/25 bg-light-green px-3 py-1.5 font-poppins text-sm font-semibold whitespace-nowrap text-primary-navy">
                <Icon size={16} strokeWidth={1.8} className="shrink-0 text-primary-green" aria-hidden="true" />
                {title}
              </h3>
              <ul className="flex flex-wrap justify-center gap-x-1 gap-y-3 md:gap-x-2">
                {technologies.map(([name, file]) => (
                  <li key={name} className="group flex w-[3.75rem] flex-col items-center gap-2 text-center text-xs font-semibold text-primary-navy lg:w-[84px]">
                    <div className="grid size-14 place-items-center rounded-full bg-white shadow-[0_1px_2px_#071F5012] lg:size-[84px]">
                      <Image
                        src={`/images/technologies/${file}.svg`}
                        width={46}
                        height={46}
                        alt={name}
                        unoptimized
                        className="size-[46px] object-contain transition-transform duration-300 motion-safe:group-hover:scale-110 motion-reduce:transition-none lg:size-14"
                      />
                    </div>
                    <span aria-hidden="true">{name}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
