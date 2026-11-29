import { ArrowUpRight, Code2, Database, FileCode2, GraduationCap, Smartphone } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import styles from "./ProjectSupportSection.module.css";

const services = [
  {
    title: "Software & Web Development",
    icon: Code2,
    description: "Build responsive websites and work through frontend and backend development or API integration. Bring your own code for review and debugging.",
  },
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description: "Get guidance on native or cross-platform mobile app layouts, app state, and connecting screens to your data.",
  },
  {
    title: "Database & ICT Projects",
    icon: Database,
    description: "Review your database design, normalization and SQL queries. Use entity–relationship diagrams (ERDs) and flowcharts to explain how your ICT project works.",
  },
  {
    title: "Final-Year Project Guidance",
    icon: GraduationCap,
    description: "Get feedback on your final-year project proposal, scope and milestones. Review software architecture, test cases and project documentation as you build.",
  },
];

function ProjectEditor() {
  return (
    <div className={styles.editor} aria-hidden="true">
      <div className={styles.toolbar}>
        <span className="flex gap-1.5">
          <span /><span /><span />
        </span>
        <span className={styles.tab}><FileCode2 size={15} /> project-plan.ts</span>
      </div>
      <div className={styles.code}>
        <span><b>01</b><code><i>const</i> projectPlan = {"{"}</code></span>
        <span><b>02</b><code>{"  "}scope: <em>&quot;Define the problem&quot;</em>,</code></span>
        <span><b>03</b><code>{"  "}build: <em>&quot;Prototype a solution&quot;</em>,</code></span>
        <span><b>04</b><code>{"  "}review: <em>&quot;Test and document&quot;</em>,</code></span>
        <span><b>05</b><code>{"};"}<span className={styles.caret} /></code></span>
      </div>
    </div>
  );
}

export default function ProjectSupportSection() {
  return (
    <section aria-labelledby="project-support-heading" className="bg-light-green py-8 sm:py-10">
      <div className="mx-auto grid max-w-[1200px] gap-7 px-4 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-9 lg:gap-16 lg:px-8">
        <div className="min-w-0">
          <ScrollReveal direction="up">
            <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">
              ICT &amp; Final-Year Projects
            </p>
            <h2 id="project-support-heading" className="max-w-[16ch] font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
              From Project Ideas to Real Solutions.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-primary-navy/85">
              Get ICT project help and final-year project guidance in Sri Lanka. Get technical feedback as you plan, build, test, and document your own work.
            </p>
            <ProjectEditor />
            <a
              href="https://wa.me/94761015198"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discuss Your Project on WhatsApp (opens in a new tab)"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#137513] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-navy motion-reduce:transition-none"
            >
              Discuss Your Project
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </ScrollReveal>
        </div>

        <ul className="min-w-0 divide-y divide-primary-navy/15 border-y border-primary-navy/15">
          {services.map(({ title, icon: Icon, description }, index) => (
            <ScrollReveal key={title} as="li" direction="up" delay={index * 0.08}
              className="grid grid-cols-[1.625rem_minmax(0,1fr)] gap-3 py-4 transition-colors hover:bg-white/60 motion-reduce:transition-none sm:gap-4 sm:py-5"
            >
              <Icon aria-hidden="true" size={24} strokeWidth={1.7} className="mt-0.5 text-primary-green" />
              <div>
                <h3 className="font-poppins text-lg leading-snug font-semibold text-primary-navy">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-primary-navy/85">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
