"use client";
import { Building2, ChevronDown, ChevronRight, ClipboardList, GraduationCap, Smartphone, Users, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Chips } from "@/components/ui/Chip";
import type { Category, CareerRole } from "@/lib/career";
import { haptic } from "@/lib/haptics";
import { cn, scrollToId } from "@/lib/utils";

interface Step { id: string; title: string; company: string; year: string; current: boolean }

const filters = ["All", "Leadership", "Engineering", "Early career"] as const;
type Filter = (typeof filters)[number];

const icons: Record<string, LucideIcon> = { manager: ClipboardList, lead: Users, teacher: GraduationCap, mobile: Smartphone };
function roleIcon(title: string): LucideIcon {
  if (/manager/i.test(title)) return icons.manager!;
  if (/lead/i.test(title)) return icons.lead!;
  if (/teacher/i.test(title)) return icons.teacher!;
  if (/mobile|flutter|android|software/i.test(title)) return icons.mobile!;
  return Building2;
}

const badge: Record<Category, string> = {
  Leadership: "bg-accent text-on-accent",
  Engineering: "border border-line bg-surface-2",
  "Early career": "border border-line text-muted",
};

export function CareerTimeline({ roles, ladder }: { roles: CareerRole[]; ladder: Step[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Set<string>>(() => new Set([roles[0]!.id]));
  const [touched, setTouched] = useState(false);

  const visible = roles.filter((r) => filter === "All" || r.category === filter);
  const allOpen = visible.every((r) => open.has(r.id));

  function toggle(id: string) {
    haptic(6);
    setOpen((s) => {
      const next = new Set(s);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  function chooseFilter(f: Filter) {
    haptic(6);
    setTouched(true);
    setFilter(f);
  }

  function jump(id: string) {
    haptic(8);
    setTouched(true);
    setFilter("All");
    setOpen(new Set([id]));
    setTimeout(() => scrollToId(`role-${id}`), 80);
  }

  return (
    <div>
      {/* Career ladder */}
      <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Career progression</h3>
      <ol aria-label="Career progression, oldest first" className="scrollbar-none -mx-4 mb-8 flex snap-x items-stretch gap-1 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {ladder.map((s, i) => (
          <li key={s.id} className="reveal flex shrink-0 snap-start items-center gap-1">
            <button
              type="button"
              onClick={() => jump(s.id)}
              className={cn(
                "group relative h-full min-h-[5.5rem] w-40 rounded-2xl border p-3 text-left transition-transform duration-300 ease-spring hover:-translate-y-1 active:scale-95",
                s.current ? "border-accent bg-accent/10" : "border-line bg-surface",
              )}
            >
              <span className={cn("flex items-center justify-between font-mono text-xs", s.current ? "font-semibold text-fg" : "text-accent")}>
                {s.year}
                {s.current && (
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider">
                    <span className="relative grid size-2 place-items-center">
                      <span aria-hidden className="ping absolute size-full rounded-full bg-emerald-500" />
                      <span aria-hidden className="relative size-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Now
                  </span>
                )}
              </span>
              <span className="mt-1 block text-sm font-semibold leading-tight">{s.title}</span>
              <span className="mt-0.5 block text-xs text-muted">{s.company}</span>
            </button>
            {i < ladder.length - 1 && <ChevronRight aria-hidden className="size-4 shrink-0 text-muted" />}
          </li>
        ))}
      </ol>

      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter roles" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => chooseFilter(f)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-transform duration-300 ease-spring active:scale-95",
                filter === f ? "border-accent bg-accent text-on-accent" : "border-line bg-surface",
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(visible.map((r) => r.id)))}
          className="ml-auto min-h-11 rounded-full px-3 text-sm font-medium text-accent"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">Showing {visible.length} of {roles.length} roles</p>

      {/* Timeline */}
      <ol key={filter} className="relative space-y-3 pl-7">
        <span aria-hidden className="absolute bottom-2 left-1 top-2 w-px bg-line" />
        <span aria-hidden className="rail-fill absolute bottom-2 left-1 top-2 w-px bg-accent" />
        {visible.map((role, i) => {
          const isOpen = open.has(role.id);
          const Icon = roleIcon(role.title);
          return (
            <li
              key={role.id}
              id={`role-${role.id}`}
              className={cn("relative", touched ? "enter" : "reveal")}
              style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute -left-7 top-7 size-[9px] rounded-full bg-accent ring-4 ring-bg transition-all duration-300 ease-spring",
                  isOpen && "scale-150 shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_25%,transparent)]",
                )}
              />
              <article className={cn("card overflow-hidden", isOpen && "border-accent/40")}>
                <h4>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${role.id}`}
                    id={`btn-${role.id}`}
                    onClick={() => toggle(role.id)}
                    className="flex w-full items-start gap-3 p-4 text-left sm:p-5"
                  >
                    <span
                      aria-hidden
                      className={cn("grid size-12 shrink-0 place-items-center rounded-2xl shadow-md transition-transform duration-300 ease-spring", role.category === "Leadership" ? "bg-accent text-on-accent" : "border border-line bg-surface-2 text-accent", isOpen && "scale-110 -rotate-3")}
                    >
                      <Icon className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-accent">
                        {role.start} – {role.end}
                        <span className="rounded-full border border-line px-2 py-0.5 text-muted">{role.duration}</span>
                      </span>
                      <span className="mt-1 block font-display text-base font-semibold leading-snug sm:text-lg">{role.title}</span>
                      <span className="block text-sm text-muted">{role.company}</span>
                      <span className="mt-2 block text-sm font-normal">{role.summary}</span>
                      <span className={cn("mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium", badge[role.category])}>{role.category}</span>
                    </span>
                    <ChevronDown aria-hidden className={cn("mt-1 size-5 shrink-0 text-muted transition-transform duration-300 ease-spring", isOpen && "rotate-180")} />
                  </button>
                </h4>
                {/* Stays in the page for search engines; animates open with a grid-row transition. */}
                <div
                  id={`panel-${role.id}`}
                  role="region"
                  aria-labelledby={`btn-${role.id}`}
                  inert={!isOpen}
                  className={cn("grid transition-[grid-template-rows] duration-500 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-5 sm:px-5">
                      <ul className="mb-4 space-y-2 border-t border-line pt-4 text-sm text-muted">
                        {role.highlights.map((h, j) => (
                          <li
                            key={h}
                            className={cn("flex gap-2 transition-all duration-500 ease-spring", isOpen ? "translate-y-0" : "translate-y-3")}
                            style={{ transitionDelay: isOpen ? `${150 + j * 60}ms` : "0ms" }}
                          >
                            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <Chips label="Focus areas" items={role.tags} />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
