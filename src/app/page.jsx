import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import CTASection from "@/components/home/CTASection";
import { HOME_TITLE, HOME_DESCRIPTION, pageMetadata, organizationData } from "@/lib/seo.mjs";

export const metadata = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION });

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData()).replace(/</g, "\\u003c") }} />
      <div className="overflow-x-clip">
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <CTASection />
      <p className="mx-auto w-full max-w-[1200px] px-4 pb-8 text-center text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
        Assignment Buddy provides independent academic guidance in Sri Lanka and is not affiliated with ICBT or ESOFT.
      </p>
      </div>
    </>
  );
}
