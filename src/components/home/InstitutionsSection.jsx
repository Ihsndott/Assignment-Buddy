import { ArrowRight, Award, BookOpen, Building2, Check, GraduationCap, Info, Laptop } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const institutions = [
  {
    name: "ICBT Campus",
    icon: GraduationCap,
    description: "ICBT assignment help for higher diploma and degree students who need coursework or project feedback.",
    highlights: ["Module requirements", "Referencing guidance", "Capstone proposal feedback"],
    cornerIcon: Building2,
  },
  {
    name: "ESOFT Metro Campus",
    icon: Laptop,
    description: "ESOFT assignment help for Metro Campus students working through computing, IT, software engineering or business modules.",
    highlights: ["Computing and IT", "Software engineering", "Business management"],
    cornerIcon: Building2,
  },
  {
    name: "OTHM Qualifications",
    icon: Award,
    description: "OTHM assignment help for students working toward Levels 3–7 qualifications. OTHM is the awarding organisation.",
    highlights: ["Report structure", "Written answer feedback", "Citation review"],
    cornerIcon: GraduationCap,
  },
];

function InstitutionCard({ institution, index }) {
  const { name, icon: Icon, cornerIcon: CornerIcon, description, highlights } = institution;

  return (
    <ScrollReveal as="li" direction="up" delay={index * 0.08}>
      <div className="group relative isolate h-full overflow-hidden rounded-2xl border border-primary-navy/15 bg-white px-4 pt-3 pb-16 text-primary-navy shadow-sm transition-[background-color,border-color,color,translate,box-shadow] duration-300 hover:border-[#147D14] hover:bg-[#147D14] hover:text-white motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md motion-reduce:transition-none lg:px-5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-light-green text-primary-green">
            <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h3 className="font-poppins text-xl leading-tight font-bold text-inherit">{name}</h3>
        </div>
        <p className="mt-2 text-base leading-normal font-normal">{description}</p>
        <ul className="mt-2 grid gap-1.5 text-[15px] leading-normal font-medium">
          {highlights.map(highlight => (
            <li key={highlight} className="flex items-start gap-2">
              <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-primary-green transition-colors duration-300 group-hover:text-white motion-reduce:transition-none" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <svg aria-hidden="true" viewBox="0 0 232 64" className="pointer-events-none absolute right-0 bottom-0 w-[72%] max-w-60">
          <path d="M0 64C48 37 99 54 147 30c32-16 54-25 85-30v64Z" className="fill-primary-navy/15" />
          <path d="M35 64c48-18 86-11 125-29 26-12 46-23 72-26v55Z" className="fill-primary-navy" />
        </svg>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-2.5 flex items-end gap-1 text-white">
          <CornerIcon size={29} strokeWidth={1.5} />
          {name === "OTHM Qualifications" && <Award size={19} strokeWidth={1.5} />}
        </span>
      </div>
    </ScrollReveal>
  );
}

export default function InstitutionsSection() {
  return (
    <section aria-labelledby="institutions-heading" className="mx-4 my-4 rounded-lg bg-primary-navy py-8 sm:mx-6 lg:mx-12 xl:mx-[max(5rem,calc((100%_-_76rem)/2))]">
      <div className="px-3 sm:px-5 lg:px-8 xl:px-10">
        <ScrollReveal direction="up" className="mb-4 text-center">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-light-green">
            Institutions We Support
          </p>
          <h2 id="institutions-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-white">
            Supporting Students Across Sri Lanka
          </h2>
          <p className="mt-2 text-base text-white/85">
            Academic guidance tailored to your institution and qualification requirements.
          </p>
        </ScrollReveal>

        <ul className="grid auto-rows-fr gap-4 md:grid-cols-3 md:gap-5">
          {institutions.map((institution, index) => (
            <InstitutionCard key={institution.name} institution={institution} index={index} />
          ))}
        </ul>

        <ScrollReveal direction="fade" delay={0.12} className="mt-4 flex flex-col items-start gap-3 rounded-xl bg-light-green px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <BookOpen size={34} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-primary-green" />
            <div className="border-l border-primary-green/30 pl-3 sm:pl-4">
              <h3 className="font-poppins text-lg leading-snug font-semibold text-primary-navy">Studying at another institution?</h3>
              <p className="mt-1 text-sm text-primary-navy/80">Contact us to discuss your academic requirements.</p>
            </div>
          </div>
          <a
            href="https://wa.me/94761015198"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Us (opens in a new tab)"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#137513] px-4 py-2 text-sm font-semibold text-white transition-[background-color,box-shadow] hover:bg-[#106410] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-navy motion-reduce:transition-none"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Us
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </ScrollReveal>

        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-white/85">
          <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
          Assignment Buddy is an independent academic support service and is not affiliated with or endorsed by ICBT, ESOFT, or OTHM.
        </p>
      </div>
    </section>
  );
}
