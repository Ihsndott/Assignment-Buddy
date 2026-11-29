"use client";

import Link from "next/link";
import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { ArrowRight, BookOpenCheck, ChevronRight, ClipboardCheck, FilePenLine, MessageCircle, Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const steps = [
  {
    title: "Submit Your Requirements",
    description: "Share your brief, marking rubric, deadline and the areas where you need guidance through the form or WhatsApp.",
    icon: FilePenLine,
  },
  {
    title: "Discuss Your Needs",
    description: "Discuss the scope of the guidance, timing and pricing before deciding whether to proceed.",
    icon: MessageCircle,
  },
  {
    title: "Receive Academic Guidance",
    description: "Get feedback on your draft, work through technical questions or review your code with a mentor.",
    icon: BookOpenCheck,
  },
  {
    title: "Review & Improve",
    description: "Use the feedback to revise your own work, improve your documentation and clarify anything you still don’t understand.",
    icon: ClipboardCheck,
  },
];

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const isPageVisible = () => !document.hidden;
const motionQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const prefersReducedMotion = () => motionQuery().matches;
const stepNumber = (index) => String(index + 1).padStart(2, "0");

function subscribeToMotion(update) {
  const query = motionQuery();
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function subscribeToVisibility(update) {
  document.addEventListener("visibilitychange", update);
  return () => document.removeEventListener("visibilitychange", update);
}

export default function HowItWorks() {
  const id = useId();
  const sectionRef = useRef(null);
  const tabRefs = useRef([]);
  const interactive = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, isPageVisible, serverSnapshot);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, serverSnapshot);
  const inView = useInView(sectionRef, { amount: 0.25 });
  const [selection, setSelection] = useState({ index: 0 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const progress = useMotionValue(0);
  const canPlay = interactive && inView && pageVisible && !reducedMotion && !paused && !hovered && !focused && !touching;

  useEffect(() => {
    if (!canPlay) return;

    const timer = animate(progress, 1, {
      duration: 4 * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        progress.set(0);
        setSelection(({ index }) => ({ index: (index + 1) % steps.length }));
      },
    });
    return () => timer.stop();
  }, [canPlay, progress, selection]);

  function selectStep(index) {
    progress.set(0);
    setSelection({ index });
  }

  function navigateTabs(event, index) {
    const next = {
      ArrowUp: (index - 1 + steps.length) % steps.length,
      ArrowDown: (index + 1) % steps.length,
      Home: 0,
      End: steps.length - 1,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    selectStep(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section ref={sectionRef} id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24 bg-light-green py-8 sm:py-10">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="mb-4 text-center">
          <p className="mb-2 text-[19px] leading-tight font-bold tracking-[0.1em] uppercase text-primary-green">How It Works</p>
          <h2 id="how-it-works-heading" className="font-poppins text-[clamp(1.6875rem,3.15vw,2.7rem)] leading-tight font-semibold text-primary-navy">
            Your Journey Starts Here
          </h2>
          <p className="mt-2 mb-6 text-base text-slate-600">Get the academic support you need in just four simple steps.</p>
        </ScrollReveal>

        {interactive && !reducedMotion && (
          <div className="hidden mb-1 flex justify-end">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-xs font-semibold text-primary-navy hover:underline focus-visible:outline-2 focus-visible:outline-primary-navy"
            >
              {paused ? <Play aria-hidden="true" size={14} /> : <Pause aria-hidden="true" size={14} />}
              {paused ? "Resume automatic steps" : "Pause automatic steps"}
            </button>
          </div>
        )}

        <div
          className={`grid gap-4 ${interactive ? "md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-6" : ""}`}
          onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={(event) => { if (event.pointerType === "touch") setTouching(true); }}
          onPointerUp={() => setTouching(false)}
          onPointerCancel={() => setTouching(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        >
          {interactive && (
            <div role="tablist" aria-label="Academic support steps" aria-orientation="vertical" className="grid auto-rows-fr gap-2 self-start">
              {steps.map(({ title }, index) => {
                const selected = selection.index === index;
                return (
                  <button
                    key={title}
                    ref={(element) => { tabRefs.current[index] = element; }}
                    id={`${id}-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${id}-panel-${index}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectStep(index)}
                    onKeyDown={(event) => navigateTabs(event, index)}
                    className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy motion-reduce:transition-none sm:px-4 ${selected ? "border-primary-navy bg-primary-navy text-white" : "border-primary-green/20 bg-light-green text-primary-navy hover:border-primary-green"}`}
                  >
                    <span className="shrink-0 font-poppins tabular-nums">{stepNumber(index)}</span>
                    <span className="flex-1">{title}</span>
                    <ChevronRight size={17} className="shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex min-w-0 flex-col rounded-xl border border-primary-navy/12 bg-white p-4 sm:p-5">
            <div className={interactive ? "grid" : "grid gap-4 sm:grid-cols-2"}>
              {steps.map(({ title, description, icon: Icon }, index) => {
                const hidden = interactive && selection.index !== index;
                return (
                  <motion.div
                    key={title}
                    id={`${id}-panel-${index}`}
                    role={interactive ? "tabpanel" : undefined}
                    aria-labelledby={interactive ? `${id}-tab-${index}` : undefined}
                    aria-hidden={hidden || undefined}
                    inert={hidden || undefined}
                    tabIndex={interactive && !hidden ? 0 : undefined}
                    initial={false}
                    animate={{ opacity: hidden && !reducedMotion ? 0 : 1, x: hidden && !reducedMotion ? 8 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    className={`min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-primary-navy ${interactive ? "col-start-1 row-start-1" : ""} ${hidden ? "invisible pointer-events-none" : ""}`}
                  >
                    <div className="mb-3 flex items-center gap-2 text-primary-navy">
                      <span className="grid size-10 place-items-center rounded-lg bg-light-green text-primary-green">
                        <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                      </span>
                      <span className="text-xs font-semibold">Step {stepNumber(index)}</span>
                    </div>
                    <h3 className="font-poppins text-lg leading-snug font-semibold text-primary-navy">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-auto pt-4">
              {interactive && !reducedMotion && (
                <div aria-hidden="true" className="mb-4 h-1 overflow-hidden rounded-full bg-primary-green/15">
                  <motion.div className="h-full origin-left bg-primary-green" style={{ scaleX: progress }} />
                </div>
              )}
              <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#137513] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#106410] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy motion-reduce:transition-none"
              >
                Get Started <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
