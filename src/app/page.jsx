import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import InstitutionsSection from "@/components/home/InstitutionsSection";
import ProjectSupportSection from "@/components/home/ProjectSupportSection";
import TechnologiesSection from "@/components/home/TechnologiesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
import FloatingWhatsApp from "@/components/home/FloatingWhatsApp";
import { HOME_TITLE, HOME_DESCRIPTION, pageMetadata, homepageStructuredData } from "@/lib/seo.mjs";

export const metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData()).replace(/</g, "\\u003c") }} />
      <div className="overflow-x-clip bg-light-green">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <InstitutionsSection />
      <ProjectSupportSection />
      <TechnologiesSection />
      <WhyChooseUs />
      <HowItWorks />
      <FAQSection />
      <CTASection />
      </div>
      <FloatingWhatsApp />
    </>
  );
}
