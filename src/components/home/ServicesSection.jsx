"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { FilePenLine, Database, GraduationCap, Presentation, Code2, Smartphone, RotateCw, RotateCcw, Pause, Play } from "lucide-react";

const services = [
  {
    title: "University Assignment Guidance",
    icon: FilePenLine,
    intro: "Make sense of your assignment brief and plan your academic report.",
    detail: "Structure a literature review and get feedback on report formatting and Harvard or APA referencing in your own draft.",
  },
  {
    title: "ICT Project Support",
    icon: Database,
    intro: "Get programming and database guidance for university ICT assignments.",
    detail: "Bring your software brief or database design. We’ll help you understand the requirements and explain your technical decisions.",
  },
  {
    title: "Final-Year Project Guidance",
    icon: GraduationCap,
    intro: "Plan your final-year project from proposal to documentation.",
    detail: "Set a realistic project scope and milestones, then ask for feedback on how you explain your design and results.",
  },
  {
    title: "Academic Presentation Slides",
    icon: Presentation,
    intro: "Prepare clear coursework slides in PowerPoint or Canva.",
    detail: "Get feedback on slide order and layout so you can explain your findings clearly in a presentation or project defence.",
  },
  {
    title: "Web Development Mentoring",
    icon: Code2,
    intro: "Get mentoring on frontend, backend and full-stack web assignments.",
    detail: "Walk through your web application and learn how the interface, server logic and data layer fit together.",
  },
  {
    title: "Mobile App Development Mentoring",
    icon: Smartphone,
    intro: "Get mentoring on native or cross-platform mobile app coursework.",
    detail: "Review how users move between screens, how the app handles input, and how your mobile interface works with its data.",
  },
];

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

function ServiceCard({ service, index, flipped, interactive, onToggle }) {
  const descriptionId = useId();
  const Icon = service.icon;
  const faceClasses = "col-start-1 row-start-1 flex min-w-0 flex-col rounded-xl p-4 [overflow-wrap:anywhere] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <ScrollReveal as="article" direction="up" spring delay={index * 0.09} data-service-card className="min-w-0 [perspective:1000px]">
      <h3 className="sr-only">{service.title}</h3>
      <button
        type="button"
        aria-label={`${service.title} details`}
        aria-pressed={interactive ? flipped : undefined}
        disabled={!interactive}
        aria-describedby={`${descriptionId}-${flipped ? "back" : "front"}`}
        onClick={onToggle}
        className="block h-full w-full enabled:cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168B16]"
      >
        <span
          className="grid h-full min-h-[221px] [transform-style:preserve-3d] transition-transform duration-400 ease-in-out motion-reduce:transition-none"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <span
            aria-hidden={flipped}
            className={`${faceClasses} items-center border border-slate-200 bg-white text-center shadow-sm`}
          >
            <span className="mb-3 flex size-[50px] shrink-0 items-center justify-center rounded-full bg-[#F1F9F1] text-[#168B16]">
              <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="mb-1 font-poppins text-lg font-semibold leading-snug text-[#071F50]">{service.title}</span>
            <span id={`${descriptionId}-front`} className="mb-2 text-sm leading-relaxed text-primary-navy/80">{interactive ? service.intro : service.detail}</span>
            {interactive ? (
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-navy">
                <RotateCw size={14} aria-hidden="true" className="text-primary-green" /> View details
              </span>
            ) : <span aria-hidden="true" className="min-h-5" />}
          </span>
          <span
            aria-hidden={!flipped}
            className={`${faceClasses} bg-[#071F50] text-white shadow-sm [transform:rotateY(180deg)]`}
          >
            <span className="mb-2 font-poppins text-lg leading-snug font-semibold">{service.title}</span>
            <span id={`${descriptionId}-back`} className="mb-2 text-sm leading-relaxed">{service.detail}</span>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold">
              <span className="grid size-6 place-items-center rounded-full bg-light-green text-primary-green" aria-hidden="true">
                <RotateCcw size={14} />
              </span>
              Back
            </span>
          </span>
        </span>
      </button>
    </ScrollReveal>
  );
}

export default function ServicesSection() {
  const interactive = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [flippedIndex, setFlippedIndex] = useState(null);
  const [autoPaused, setAutoPaused] = useState(false);
  const autoPausedRef = useRef(false);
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
    const canRun = () => !autoPausedRef.current && !hovered.size && !focused && !document.hidden && !motion.matches;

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
      const enter = (event) => { if (event.pointerType !== "touch") { hovered.add(card); pause(); } };
      const leave = () => { hovered.delete(card); sync(); };
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      return () => { card.removeEventListener("pointerenter", enter); card.removeEventListener("pointerleave", leave); };
    });
    controllerRef.current = {
      sync,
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

  function toggleAutoFlip() {
    const paused = !autoPausedRef.current;
    autoPausedRef.current = paused;
    setAutoPaused(paused);
    controllerRef.current?.sync();
  }

  return (
    <section id="services" aria-labelledby="services-heading" tabIndex={-1} className="scroll-mt-20 bg-light-green py-10 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="left" className="text-center">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">
            Our Services
          </p>
          <h2 id="services-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
            Academic &amp; Technical Support
          </h2>
          <p className="mt-2 mb-8 text-base text-slate-600">Find university assignment guidance, presentation feedback and technical mentoring for your coursework.</p>
        </ScrollReveal>
        <div className="hidden mb-1 flex justify-end motion-reduce:mb-4">
          <button
            type="button"
            disabled={!interactive}
            onClick={toggleAutoFlip}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-xs font-semibold text-primary-navy/85 hover:underline focus-visible:outline-2 focus-visible:outline-primary-navy motion-reduce:hidden ${interactive ? "" : "invisible"}`}
          >
            {autoPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            {autoPaused ? "Resume automatic flips" : "Pause automatic flips"}
          </button>
        </div>
        <div ref={gridRef} className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} interactive={interactive} flipped={flippedIndex === index} onToggle={() => controllerRef.current?.toggle(index)} />)}
        </div>
      </div>
    </section>
  );
}
