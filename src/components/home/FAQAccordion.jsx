"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const subscribe = () => () => {};
const hydrated = () => true;
const serverSnapshot = () => false;

export default function FAQAccordion({ questions }) {
  const id = useId();
  const interactive = useSyncExternalStore(subscribe, hydrated, serverSnapshot);
  const [active, setActive] = useState(0);
  const buttons = useRef([]);

  function moveFocus(event, index) {
    const next = {
      ArrowDown: (index + 1) % questions.length,
      ArrowUp: (index - 1 + questions.length) % questions.length,
      Home: 0,
      End: questions.length - 1,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <div className="min-w-0 divide-y divide-primary-navy/12 overflow-hidden rounded-xl border border-primary-navy/12 bg-white">
      {questions.map(({ question, answer }, index) => {
        const open = interactive && active === index;
        const hidden = interactive && !open;
        const buttonId = `${id}-question-${index}`;
        const answerId = `${id}-answer-${index}`;

        return (
          <ScrollReveal key={question} direction="up" delay={index * 0.035} className={`transition-colors duration-300 motion-reduce:transition-none ${open ? "bg-light-green" : ""}`}>
            <h3 className="font-poppins text-sm leading-snug font-semibold text-primary-navy sm:text-base">
              {interactive ? (
                <button
                  ref={(element) => { buttons.current[index] = element; }}
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={answerId}
                  onClick={() => setActive(open ? null : index)}
                  onKeyDown={(event) => moveFocus(event, index)}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-300 hover:bg-light-green focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-navy motion-reduce:transition-none sm:px-5"
                >
                  {question}
                  <span aria-hidden="true" className={`relative grid size-5 shrink-0 place-items-center text-primary-green transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
                    <span className="h-0.5 w-3.5 rounded-full bg-current" />
                    <span className={`absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "scale-y-0" : ""}`} />
                  </span>
                </button>
              ) : (
                <span className="block px-4 pt-3 sm:px-5">{question}</span>
              )}
            </h3>
            <div
              id={answerId}
              aria-hidden={hidden || undefined}
              inert={hidden || undefined}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={`px-4 pb-3 text-sm leading-relaxed text-slate-600 sm:px-5 ${interactive ? "" : "pt-1.5"}`}>{answer}</p>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
