"use client";
import { useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";

export function Tilt({ children, className, max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  }

  return (
    <m.div
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={move}
      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}
      className={className}
    >
      {children}
    </m.div>
  );
}
