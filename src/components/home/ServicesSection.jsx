"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { useEffect, useId, useRef, useState } from "react";
import { FilePenLine, Code2, Presentation, BookOpen, ArrowRight, ArrowLeft } from "lucide-react";

const services = [
  {
    title: "Assignment Guidance",
    icon: FilePenLine,
    description: "Structured support for planning, researching, and improving university assignments.",
    options: ["Topic understanding", "Research guidance", "Assignment structure", "Referencing", "Feedback"],
  },
  {
    title: "ICT Projects",
    icon: Code2,
    description: "Practical support for programming and software development projects.",
    options: ["Technical mentoring", "Debugging guidance", "Architecture reviews", "Project feedback"],
  },
  {
    title: "Presentations & Slides",
    icon: Presentation,
    description: "Support for clear and professional academic presentations.",
    options: ["Slide organization", "Visual design", "Content clarity", "Presentation preparation"],
  },
  {
    title: "Other Academic Support",
    icon: BookOpen,
    description: "Additional guidance based on students' academic requirements.",
    options: ["Proofreading", "Referencing guidance", "Revision support", "Academic feedback"],
  },
];

function ServiceCard({ service, index, flipped, onToggle }) {
  const descriptionId = useId();
  const Icon = service.icon;
  const faceClasses = "col-start-1 row-start-1 flex min-w-0 flex-col rounded-2xl p-3 sm:p-6 [overflow-wrap:anywhere] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <ScrollReveal as="article" direction="up" spring delay={index * 0.09} data-service-card className="min-w-0 [perspective:1000px]">
      <h3 className="sr-only">{service.title}</h3>
      <button
        type="button"
        aria-label={`${service.title} details`}
        aria-pressed={flipped}
        aria-describedby={`${descriptionId}-${flipped ? "back" : "front"}`}
        onClick={onToggle}
        className="block h-full w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16]"
      >
        <span
          className="grid h-full min-h-[340px] [transform-style:preserve-3d] transition-transform duration-400 ease-in-out motion-reduce:transition-none"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <span
            aria-hidden={flipped}
            className={`${faceClasses} items-center border border-slate-200 bg-white text-center shadow-sm`}
          >
            <span className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F1F9F1] text-[#168B16]">
              <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="mb-3 font-poppins text-sm sm:text-lg font-semibold leading-snug text-[#071F50]">{service.title}</span>
            <span id={`${descriptionId}-front`} className="mb-6 text-sm leading-relaxed text-slate-600">{service.description}</span>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#137513]">
              View Details <ArrowRight size={15} aria-hidden="true" />
            </span>
          </span>
          <span
            aria-hidden={!flipped}
            className={`${faceClasses} bg-[#071F50] text-white shadow-sm [transform:rotateY(180deg)]`}
          >
            <span className="mb-5 font-poppins text-sm sm:text-lg font-semibold leading-snug">{service.title}</span>
            <span id={`${descriptionId}-back`} role="list" className="mb-6 flex flex-col gap-2.5 text-sm leading-relaxed">
              {service.options.map((option) => (
                <span role="listitem" key={option} className="flex gap-2">
                  <span aria-hidden="true" className="text-green-300">•</span>
                  <span>{option}</span>
                </span>
              ))}
            </span>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold">
              <ArrowLeft size={15} aria-hidden="true" /> Back
            </span>
          </span>
        </span>
      </button>
    </ScrollReveal>
  );
}

export default function ServicesSection() {
  const [flippedIndex, setFlippedIndex] = useState(null);
  const gridRef = useRef(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    const cards = Array.from(grid.querySelectorAll("[data-service-card]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hovered = new Set(cards.filter((card) => card.matches(":hover")));
    let focused = grid.contains(document.activeElement);
    let cursor = 0;
    let visible = null;
    let phase = "open";
    let remaining = 1000;
    let timer = null;
    let due = 0;
    const canRun = () => !hovered.size && !focused && !document.hidden && !motion.matches;

    function pause() {
      if (timer === null) return;
      remaining = Math.max(0, due - performance.now());
      window.clearTimeout(timer);
      timer = null;
    }
    function resume() {
      if (timer !== null || !canRun()) return;
      due = performance.now() + remaining;
      timer = window.setTimeout(advance, remaining);
    }
    function advance() {
      timer = null;
      if (!canRun()) { remaining = 0; return; }
      if (phase === "open") {
        visible = cursor;
        setFlippedIndex(cursor);
        phase = "close";
        // Finish the 400ms rotation before holding the back for 2 seconds.
        remaining = 2400;
      } else {
        visible = null;
        setFlippedIndex(null);
        cursor = (cursor + 1) % cards.length;
        phase = "open";
        // Finish the return rotation before the 1-second pause.
        remaining = 1400;
      }
      resume();
    }
    function sync() { if (canRun()) resume(); else pause(); }
    function focus() { focused = true; pause(); }
    function blur(event) { focused = grid.contains(event.relatedTarget); sync(); }
    const hoverHandlers = cards.map((card) => {
      const enter = () => { hovered.add(card); pause(); };
      const leave = () => { hovered.delete(card); sync(); };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      return () => { card.removeEventListener("mouseenter", enter); card.removeEventListener("mouseleave", leave); };
    });
    controllerRef.current = {
      toggle(index) {
        pause();
        visible = visible === index ? null : index;
        setFlippedIndex(visible);
        cursor = visible === null ? (index + 1) % cards.length : index;
        phase = visible === null ? "open" : "close";
        remaining = visible === null ? 1400 : 2400;
        resume();
      },
    };
    grid.addEventListener("focusin", focus);
    grid.addEventListener("focusout", blur);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    resume();
    return () => {
      pause();
      controllerRef.current = null;
      hoverHandlers.forEach((remove) => remove());
      grid.removeEventListener("focusin", focus);
      grid.removeEventListener("focusout", blur);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section aria-labelledby="services-heading" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="left" className="mb-9 text-center">
          <h2 id="services-heading" className="font-poppins text-2xl font-bold text-[#071F50] sm:text-3xl">Our Services</h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#168B16]" />
          <p className="mt-4 text-base text-slate-600">Academic support tailored to your university needs.</p>
        </ScrollReveal>
        <div ref={gridRef} className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} flipped={flippedIndex === index} onToggle={() => controllerRef.current?.toggle(index)} />)}
        </div>
      </div>
    </section>
  );
}
