"use client";
import { useEffect, useRef } from "react";
import type { AchievementId } from "@/lib/data";
import { useGame } from "./GameProvider";

/** Invisible marker that unlocks an achievement once it is scrolled into view. */
export function Milestone({ id }: { id: AchievementId }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { unlock } = useGame();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        unlock(id);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [id, unlock]);
  return <span ref={ref} aria-hidden className="block h-px w-full" />;
}
