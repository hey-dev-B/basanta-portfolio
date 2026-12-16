"use client";
import { ChevronLeft, ChevronRight, ClipboardList, Code2, Pause, Play, Smartphone, Sparkles, Users, type LucideIcon } from "lucide-react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { smoothScrollX } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export interface Step { id: string; title: string; company: string; year: string; current: boolean }

/** Time each stage stays in focus, and how long the slide between stages takes. */
const INTERVAL = 2400;
const SLIDE_MS = 650;

function stepIcon(title: string): LucideIcon {
  if (/manager/i.test(title)) return ClipboardList;
  if (/lead/i.test(title)) return Users;
  if (/senior/i.test(title)) return Code2;
  return Smartphone;
}

/**
 * Career evolution, newest stage first, as a carousel that advances by itself.
 * Each card shows its stage level and the stage it evolved from.
 * It pauses on hover, keyboard focus, touch, when off screen, for reduced motion, and with its own button.
 */
export function CareerLadder({ ladder, onPick }: { ladder: Step[]; onPick: (id: string) => void }) {
  // `ladder` comes oldest first; show the newest first and count stages from the start of the career.
  const stages = [...ladder].reverse().map((s, i) => ({ ...s, level: ladder.length - i }));
  const max = ladder.length;

  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const animating = useRef(false);
  const reduce = useReducedMotion();
  const running = playing && !held && visible && !reduce;

  const cancel = useRef<() => void>(() => {});

  const scrollTo = useCallback((i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    cancel.current();
    animating.current = true;
    cancel.current = smoothScrollX(el, card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), reduce ? 0 : SLIDE_MS, () => { animating.current = false; });
  }, [reduce]);

  const go = useCallback((i: number) => {
    const next = (i + max) % max;
    setActive(next);
    scrollTo(next);
  }, [max, scrollTo]);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, active, go]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancel.current(); };
  }, []);

  // Follow the visitor's own swipes.
  function onScroll() {
    const el = track.current;
    if (!el || animating.current) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    let best = 0;
    let dist = Infinity;
    [...el.children].forEach((c, i) => {
      const d = Math.abs((c as HTMLElement).offsetLeft - pad - el.scrollLeft);
      if (d < dist) { dist = d; best = i; }
    });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = Math.max(best, active);
    setActive(best);
  }

  const control = "grid size-9 place-items-center rounded-full border border-line bg-surface transition-transform duration-300 ease-spring hover:border-accent active:scale-90";

  return (
    <div
      className="mb-8"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          <Sparkles aria-hidden className="size-3.5 text-accent" /> Career evolution
        </h3>
        <div className="flex items-center gap-2">
          <button type="button" aria-label={playing ? "Pause auto-slide" : "Play auto-slide"} onClick={() => { haptic(6); setPlaying((p) => !p); }} className={control}>
            {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
          </button>
          <button type="button" aria-label="Newer stage" onClick={() => { haptic(6); go(active - 1); }} className={control}><ChevronLeft aria-hidden className="size-4" /></button>
          <button type="button" aria-label="Older stage" onClick={() => { haptic(6); go(active + 1); }} className={control}><ChevronRight aria-hidden className="size-4" /></button>
        </div>
      </div>

      <ol
        ref={track}
        onScroll={onScroll}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => window.setTimeout(() => setHeld(false), 2500)}
        data-lenis-prevent
        aria-label="Career evolution, newest first"
        className="scrollbar-none relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-2 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {stages.map((s, i) => {
          const Icon = stepIcon(s.title);
          const on = i === active;
          const older = stages[i + 1];
          return (
            <m.li
              key={s.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 220, damping: 24, delay: i * 0.07 }}
              className="relative w-[15rem] shrink-0 snap-start sm:w-[13.5rem]"
            >
              <m.button
                type="button"
                onClick={() => { setActive(i); onPick(s.id); }}
                aria-current={s.current ? "step" : undefined}
                animate={{ scale: on ? 1 : 0.95, y: on ? -4 : 0, opacity: on ? 1 : 0.7 }}
                whileHover={{ opacity: 1 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className={cn(
                  "relative flex h-full w-full flex-col overflow-hidden rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-500",
                  on ? "border-accent bg-accent/10 shadow-[0_18px_40px_-20px_var(--accent)]" : "border-line bg-surface",
                )}
              >
                {/* Light sweep across the card in focus */}
                {on && !reduce && (
                  <m.span
                    aria-hidden
                    key={`sweep-${active}`}
                    initial={{ x: "-120%" }}
                    animate={{ x: "220%" }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />
                )}

                <span className="flex items-center justify-between">
                  <m.span
                    key={on ? `icon-on-${active}` : "icon"}
                    initial={on && !reduce ? { scale: 0.6, rotate: -20 } : false}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 14 }}
                    className={cn("grid size-10 place-items-center rounded-xl transition-colors duration-500", on ? "bg-accent text-on-accent" : "bg-surface-2 text-accent")}
                  >
                    <Icon aria-hidden className="size-5" />
                  </m.span>
                  <span className="text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">Stage</span>
                    <span className="block font-display text-lg font-bold leading-none">{String(s.level).padStart(2, "0")}</span>
                  </span>
                </span>

                <span className="mt-3 flex items-center gap-2 font-mono text-xs text-accent">
                  {s.year}
                  {s.current && (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-500">
                      <span aria-hidden className="relative grid size-1.5 place-items-center">
                        <span className="ping absolute size-full rounded-full bg-emerald-500" />
                        <span className="relative size-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Current
                    </span>
                  )}
                </span>
                <span className="mt-1 block font-display text-[15px] font-semibold leading-snug">{s.title}</span>
                <span className="mt-0.5 block text-xs text-muted">{s.company}</span>

                {/* Level meter: one bar per stage, filled up to this stage. */}
                <span aria-hidden className="mt-4 flex gap-1">
                  {Array.from({ length: max }, (_, b) => (
                    <m.span
                      key={b}
                      className="h-1 flex-1 origin-left rounded-full"
                      initial={false}
                      animate={{ scaleX: b < s.level ? 1 : 0.35, opacity: b < s.level ? 1 : 0.35 }}
                      transition={{ delay: on ? b * 0.05 : 0, type: "spring", stiffness: 260, damping: 22 }}
                      style={{ background: b < s.level ? "var(--accent)" : "var(--line)" }}
                    />
                  ))}
                </span>
                <span className="mt-2 block truncate text-[11px] text-muted">
                  {older ? <>Evolved from <span className="text-fg/80">{older.title}</span></> : "Where it started"}
                </span>
              </m.button>
            </m.li>
          );
        })}
      </ol>

      {/* Progress: the current dot fills until the next slide. */}
      <div className="mt-1 flex items-center justify-center gap-1.5">
        {stages.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to stage ${s.level}: ${s.title}`}
            aria-current={i === active}
            onClick={() => { haptic(6); go(i); }}
            className="grid h-6 place-items-center"
          >
            <span className={cn("relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ease-spring", i === active ? "w-8 bg-line" : i < active ? "w-1.5 bg-accent" : "w-1.5 bg-line")}>
              {i === active && (
                <span
                  key={`${active}-${running}`}
                  className={cn("absolute inset-y-0 left-0 rounded-full bg-accent", running ? "ladder-fill" : "w-full")}
                  style={{ animationDuration: `${INTERVAL}ms` }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
