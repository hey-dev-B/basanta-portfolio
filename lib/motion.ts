import type { Transition, Variants } from "motion/react";

/** One set of spring presets so every interaction feels the same. */
export const spring: Transition = { type: "spring", stiffness: 420, damping: 32 };
export const softSpring: Transition = { type: "spring", stiffness: 220, damping: 26 };

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

/** Phone screen swap: slides in the direction the visitor is scrolling. */
export const screenSwap: Variants = {
  enter: (dir: number) => ({ opacity: 0, y: dir >= 0 ? 36 : -36, scale: 0.97 }),
  center: { opacity: 1, y: 0, scale: 1, transition: softSpring },
  exit: (dir: number) => ({ opacity: 0, y: dir >= 0 ? -36 : 36, scale: 0.97, transition: { duration: 0.18 } }),
};
