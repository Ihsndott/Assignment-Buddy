import Image from "next/image";
import { ArrowUpRight, Award, BadgeDollarSign, BookOpen, CodeXml, GraduationCap, Headset, NotebookPen, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import ScrollReveal from "@/components/ui/ScrollReveal";
import styles from "./HeroSection.module.css";

const heroBlur = "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoKAAUAAwBSJQBOgBsy3/8AAP71Rs5TC1rywdp+bY/QGL8GX7NUvA1S6psOzo7N9C5gAAAA";

const statistics = [
  { Icon: Award, iconColor: "#168B16", value: "5+", label: "Years Experience" },
  { Icon: Users, iconColor: "#512DA8", value: "1000+", label: "Happy Students" },
  { Icon: BadgeDollarSign, iconColor: "#F59E0B", value: "Affordable", label: "Prices for Students", word: true },
  { Icon: Headset, iconColor: "#DC2626", value: "24/7", label: "Support" },
];

export default function HeroSection() {
  return (
    <div id="home" className={styles.hero} aria-labelledby="hero-heading" role="region">
      <div className={styles.field} aria-hidden="true">
        <svg className={styles.desktopShape} viewBox="0 0 1200 660" preserveAspectRatio="none">
          <path d="M915 0H1200V660H620L551 601C511 566 505 524 544 480Z" />
        </svg>
        <svg className={styles.mobileShape} viewBox="0 0 500 340" preserveAspectRatio="none">
          <path d="M500 0V340H75Q-37 296 18 231Z" />
        </svg>
        <NotebookPen className={styles.notes} strokeWidth={1} />
        <CodeXml className={styles.code} strokeWidth={1} />
        <BookOpen className={styles.book} strokeWidth={1} />
      </div>

      <Navbar integrated />

      <div className={styles.content}>
        <div className={styles.copy}>
          <ScrollReveal as="h1" id="hero-heading" direction="left" spring className={styles.heading}>
            Expert Assignment Help
            {" "}<span>in Sri Lanka.</span>
          </ScrollReveal>
          <ScrollReveal as="p" direction="fade" delay={0.12} className={styles.description}>
            Get help with university and ICT assignments, programming and final-year projects in Sri Lanka. We guide ICBT, ESOFT and other higher education students as they improve their own work.
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.24} spring>
            <a
              href="https://wa.me/94761015198"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Now (opens in a new tab)"
              className={styles.button}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Now
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </ScrollReveal>
          <ul className={styles.statistics} aria-label="Assignment Buddy statistics" role="list">
            {statistics.map(({ Icon, iconColor, value, label, word }) => (
              <li key={label} className={styles.statistic}>
                <Icon size={34} color={iconColor} aria-hidden="true" />
                <p className={word ? styles.statisticWord : styles.statisticValue}>{value}</p>
                <p className={styles.statisticLabel}>{label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.audience}>
          <span className={styles.audienceIcon}><GraduationCap size={24} aria-hidden="true" /></span>
          <div>
            <p>Supporting Your Academic Journey</p>
            <p>ICBT · ESOFT · Other Institutions</p>
          </div>
        </div>

        <div className={styles.photo}>
          <Image
            src="/images/hero/student-hero.webp"
            alt="University student working on a laptop surrounded by open textbooks"
            width={1600}
            height={872}
            preload
            placeholder="blur"
            blurDataURL={heroBlur}
            sizes="(min-width: 1024px) min(545px, 42vw), (min-width: 600px) 560px, calc(100vw - 40px)"
          />
        </div>

        <div className={styles.guidance}>
          <BookOpen size={20} aria-hidden="true" />
          <p>Academic &amp; Technical Guidance</p>
        </div>
      </div>
    </div>
  );
}
