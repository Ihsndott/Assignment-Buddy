import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import FAQAccordion from "./FAQAccordion";

const questions = [
  {
    question: "What is Assignment Buddy?",
    answer: "Assignment Buddy is an independent academic support service for students in Sri Lanka. We help you understand assignment requirements, plan your work, and improve your own coursework through guidance and feedback.",
  },
  {
    question: "Do you provide assignment guidance for ICBT and ESOFT students?",
    answer: "Yes. We offer coursework guidance to ICBT and ESOFT students, along with students from other institutions. Assignment Buddy is independent and is not affiliated with either institution.",
  },
  {
    question: "What types of assignments and projects do you support?",
    answer: "We provide guidance on university coursework, academic writing, presentations, and ICT projects. We can help you interpret a brief, structure a draft, or work through technical questions in your own project.",
  },
  {
    question: "Do you provide final-year project guidance?",
    answer: "Yes. We can review your proposal and help you plan the scope and milestones. As your project develops, ask for feedback on architecture, test cases or documentation.",
  },
  {
    question: "Which programming languages and technologies do you support?",
    answer: "Our programming assignment help covers Python, Java, JavaScript, C#, PHP, React, Next.js, Node.js, MongoDB and MySQL. Share your brief and the code you’ve tried so we can discuss reviewing or debugging it with you.",
  },
  {
    question: "How much does assignment guidance cost?",
    answer: "Share your brief, deadline and the areas where you need guidance on WhatsApp. Ask about the scope and cost before deciding whether to proceed.",
  },
  {
    question: "Can I request guidance for an urgent deadline?",
    answer: "Include the submission date and the part you’re stuck on. We can discuss what guidance may be available before your deadline.",
  },
  {
    question: "How do I submit my assignment requirements?",
    answer: "Use the contact form to prepare a WhatsApp message or message us directly. Include your brief, marking rubric if available, deadline and the areas where you need help.",
  },
  {
    question: "What information does the WhatsApp form share?",
    answer: "The form prepares a draft with the details you enter. You can review, edit or discard it in WhatsApp before sending. Leave out passwords, sensitive documents and personal details unrelated to your request.",
  },
  {
    question: "Can I receive academic guidance online?",
    answer: "Yes. We offer online assignment guidance to students across Sri Lanka. Share your brief through WhatsApp to discuss how we can review your work remotely.",
  },
  {
    question: "Can you give feedback on work I’ve already started?",
    answer: "Yes. Bring your own draft, slides or code. We can explain what to improve and help you understand the feedback. You remain responsible for the work you submit.",
  },
];

export default function FAQSection() {
  return (
    <section aria-labelledby="faq-heading" className="overflow-x-clip bg-light-green py-8 sm:py-10">
      <div className="mx-auto grid max-w-[1200px] items-start gap-6 px-4 sm:px-6 md:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] md:gap-8 lg:gap-12 lg:px-8">
        <ScrollReveal direction="up">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">FAQ</p>
          <h2 id="faq-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-slate-600">
            Find quick answers to common questions about our assignment and project guidance services.
          </p>
          <Image
            src="/images/faq/faq-support.webp"
            alt="Student working on a laptop beside academic books and a notebook"
            width={1000}
            height={800}
            sizes="(min-width: 1024px) 340px, (min-width: 768px) 32vw, 240px"
            className="mt-4 h-auto w-full max-w-[240px] object-contain md:max-w-[340px]"
          />
          <a
            href="https://wa.me/94761015198"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (opens in a new tab)"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#137513] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-navy motion-reduce:transition-none"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </ScrollReveal>

        <FAQAccordion questions={questions} />
      </div>
    </section>
  );
}
