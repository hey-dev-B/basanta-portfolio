import type { ReactNode } from "react";
import { levels, type LevelId } from "@/lib/data";

export function Section({ id, intro, children }: { id: Exclude<LevelId, "boot">; intro?: string; children: ReactNode }) {
  const level = levels.find((l) => l.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-24">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{level.level}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl font-bold sm:text-5xl">{level.label}</h2>
        {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
