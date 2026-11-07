"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useAnimationControls } from "framer-motion";

const motionPreference = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const serverMotionPreference = () => false;
function subscribeToMotion(callback) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const elements = { div: motion.div, h1: motion.h1, h2: motion.h2, p: motion.p, li: motion.li, article: motion.article };
const visible = { opacity: 1, x: 0, y: 0, scale: 1 };
const entrances = {
  left: { ...visible, opacity: 0, x: -24 },
  right: { ...visible, opacity: 0, x: 24 },
  up: { ...visible, opacity: 0, y: 20 },
  zoom: { ...visible, opacity: 0, scale: 0.96 },
  fade: { ...visible, opacity: 0 },
};

export default function ScrollReveal({ as = "div", direction = "up", delay = 0, spring = false, disabled = false, children, ...props }) {
  const controls = useAnimationControls();
  const reducedMotion = useSyncExternalStore(subscribeToMotion, motionPreference, serverMotionPreference);
  const revealed = useRef(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    // SSR and the first hydration render stay visible, including without JavaScript.
    const reduce = reducedMotion || motionPreference();
    if (reduce) revealed.current = true;
    if (disabled || reduce || revealed.current || !window.IntersectionObserver) {
      controls.set(visible);
      setArmed(false);
      return;
    }
    controls.set(entrances[direction]);
    setArmed(true);
  }, [controls, direction, disabled, reducedMotion]);

  if (disabled) {
    const Element = as;
    return <Element {...props}>{children}</Element>;
  }

  const Element = elements[as];
  return (
    <Element
      {...props}
      data-scroll-reveal={direction}
      initial={false}
      animate={reducedMotion ? visible : controls}
      whileInView={armed ? visible : undefined}
      viewport={{ once: true, amount: 0.12 }}
      transition={reducedMotion ? { duration: 0, delay: 0 } : spring ? { type: "spring", duration: 0.7, bounce: 0.18, delay } : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      onViewportEnter={() => { revealed.current = true; }}
      onFocusCapture={() => { revealed.current = true; controls.set(visible); }}
    >
      {children}
    </Element>
  );
}
