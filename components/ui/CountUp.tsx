"use client";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts up to the number inside `value` ("8+", "2024", "12") when it scrolls into view.
 * The server renders the final value, so the real number is there without JavaScript.
 */
export function CountUp({ value, from, className }: { value: string; from?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\D*)(\d+)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce || !match) return;
    const [, pre, num, post] = match;
    const target = Number(num);
    const controls = animate(from ?? (target > 1000 ? target - 12 : 0), target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = `${pre}${Math.round(v)}${post}`; },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, from]);

  return <span ref={ref} className={className}>{value}</span>;
}
