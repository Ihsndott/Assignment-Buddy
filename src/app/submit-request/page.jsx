import RequestForm from "@/components/forms/RequestForm";
import { pageMetadata } from "@/lib/seo.mjs";

export const metadata = pageMetadata({
  title: "Request Academic Guidance in Sri Lanka | Assignment Buddy",
  description: "Tell Assignment Buddy about your university assignment, ICT project, or presentation to discuss personalized academic guidance and feedback in Sri Lanka.",
  path: "/submit-request",
});

export default function SubmitRequestPage() {
  return (
    <section aria-labelledby="request-heading" className="flex-1 bg-gradient-to-b from-[#F3F8FF] to-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-[880px]">
        <div className="mb-9 text-center">
        <h1 id="request-heading" className="text-3xl sm:text-4xl font-bold text-[#071F50] tracking-tight font-poppins">
          Tell Us What You Need
        </h1>
        <div aria-hidden="true" className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#168B16]" />
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Share your academic requirements with us, and our team will get in touch to discuss the support you need.
        </p>
        </div>
        <RequestForm />
      </div>
    </section>
  );
}

