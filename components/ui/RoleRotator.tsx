"use client";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";

/** Cycles through short phrases in place. Screen readers get the full list once. */
export function RoleRotator({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className="relative inline-grid align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="relative inline-grid overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={words[i]}
            initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="col-start-1 row-start-1 whitespace-nowrap"
          >
            {words[i]}
          </m.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
