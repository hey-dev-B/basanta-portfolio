"use client";
import {
  BellRing,
  BriefcaseBusiness,
  Bug,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers,
  MapPin,
  MoonStar,
  Pause,
  Play,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { animate, useDragControls, useMotionValue, useReducedMotion, type PanInfo } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGame } from "@/components/game/GameProvider";
import { AppIcon } from "@/components/ui/AppIcon";
import { buttonClass } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { haptic } from "@/lib/haptics";
import { rise } from "@/lib/motion";
import { featuredProjects, moreProjects, type Project } from "@/lib/data";
import { cn, liveLinks } from "@/lib/utils";

/** Icon, colour and category badge for the "More projects" cards, keyed by project id. */
const projectLook: Record<string, { icon: LucideIcon; color: string; kind: string }> = {
  reed: { icon: Sprout, color: "#22c55e", kind: "Government" },
  arm: { icon: Landmark, color: "#0ea5e9", kind: "Government" },
  hrmis: { icon: BriefcaseBusiness, color: "#6366f1", kind: "Enterprise" },
  bpbb: { icon: GraduationCap, color: "#ec4899", kind: "Government" },
  janakpurdham: { icon: BellRing, color: "#f59e0b", kind: "Civic" },
  goodnight: { icon: MoonStar, color: "#8b5cf6", kind: "Kids" },
  milaap: { icon: HeartHandshake, color: "#f43f5e", kind: "Startup" },
  mbbf: { icon: Bug, color: "#ef4444", kind: "Health tech" },
  pickit: { icon: Camera, color: "#d946ef", kind: "Social" },
  lereveil: { icon: MapPin, color: "#14b8a6", kind: "Maps" },
};
const fallbackLook = { icon: Layers, color: "var(--accent)", kind: "Project" };

/** Entrance for the app in focus, starting as the slide settles. */
const headStagger = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.28 } } };

function Listing({ app, active, run }: { app: Project; active: boolean; run: number }) {
  const links = liveLinks(app.links);
  const story = [
    ["My role", app.role],
    ["Problem", app.problem],
    ["Solution", app.solution],
    ["Result", app.result],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <m.article
      aria-labelledby={`${app.id}-name`}
      animate={{ opacity: active ? 1 : 0.45 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="card relative h-full overflow-hidden"
      style={{ "--tint": app.color ?? "var(--accent)" } as React.CSSProperties}
    >
      <div aria-hidden className="app-banner relative h-24 overflow-hidden sm:h-28">
        {active && (
          <m.span
            key={`sweep-${run}`}
            initial={{ x: "-100%" }}
            animate={{ x: "250%" }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.35 }}
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
        )}
      </div>
      <div className="relative -mt-12 px-5 pb-5 sm:px-7 sm:pb-7">
      <m.div key={`head-${active ? run : "idle"}`} variants={headStagger} initial={active ? "hidden" : false} animate="show">
        <div className="flex items-end gap-4">
          <m.div variants={{ hidden: { scale: 0.6, rotate: -12, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 320, damping: 16 } } }}>
            <AppIcon name={app.name} src={app.icon} className="size-24 border-2 border-surface text-3xl shadow-xl sm:size-28" />
          </m.div>
          <m.div variants={rise} className="min-w-0 pb-1">
            <h3 id={`${app.id}-name`} className="text-2xl font-bold">{app.name}</h3>
            <p className="text-sm text-muted">{[app.tagline, app.category].filter(Boolean).join(" · ")}</p>
          </m.div>
        </div>
        {app.platforms && <m.div variants={rise} className="mt-4"><Chips label="Platforms" items={app.platforms} /></m.div>}
      </m.div>

      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
              {l.label} <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only">(opens {app.name} in a new tab)</span>
            </a>
          ))}
        </div>
      )}

      {app.description && <p className="mt-5">{app.description}</p>}
      {story.length > 0 && (
        <dl className="mt-5 space-y-3">
          {story.map(([k, v]) => (
            <div key={k}><dt className="font-mono text-xs uppercase text-accent">{k}</dt><dd className="text-sm">{v}</dd></div>
          ))}
        </dl>
      )}
      {app.features && (
        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm marker:text-accent">
          {app.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      )}
      {app.tech && <div className="mt-5"><Chips label="Tech stack" items={app.tech} /></div>}
      {app.screenshots && app.screenshots.length > 0 && (
        <ul tabIndex={0} aria-label={`${app.name} screenshots`} data-lenis-prevent-horizontal data-no-drag className="scrollbar-none -mx-5 mt-6 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:-mx-7 sm:px-7">
          {app.screenshots.map((s, i) => (
            <m.li
              key={s.src}
              initial={{ opacity: 0, y: 24, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 220, damping: 22, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="w-36 shrink-0 snap-start sm:w-44"
            >
              <div className="rounded-[1.6rem] border border-line bg-surface-2 p-1.5 shadow-lg">
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="176px" loading="lazy" className="h-auto w-full rounded-[1.2rem]" />
              </div>
            </m.li>
          ))}
        </ul>
      )}
      </div>
    </m.article>
  );
}

const INTERVAL = 5000;
const GAP = 16;
const slideSpring = { type: "spring", stiffness: 170, damping: 26, mass: 0.9 } as const;

export function Apps() {
  const { appId, setAppId, unlock } = useGame();
  const viewport = useRef<HTMLDivElement>(null);
  const seen = useRef(new Set<string>());
  const index = Math.max(0, featuredProjects.findIndex((p) => p.id === appId));
  const [width, setWidth] = useState(0);
  const [run, setRun] = useState(0); // bumps on every change of app, to replay its entrance
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const drag = useDragControls();
  const running = playing && !held && !dragging && visible && !reduce;
  const count = featuredProjects.length;
  const step = width + GAP;

  /** Marks an app as seen by the visitor. Auto-play does not count towards the achievement. */
  const markSeen = useCallback((id: string) => {
    seen.current.add(featuredProjects[0]!.id).add(id);
    if (seen.current.size === count) unlock("apps");
  }, [count, unlock]);

  const show = useCallback((i: number, byUser: boolean) => {
    const next = (i + count) % count;
    const app = featuredProjects[next]!;
    if (app.id !== appId) { setAppId(app.id); setRun((r) => r + 1); }
    if (byUser) { haptic(6); markSeen(app.id); }
  }, [appId, count, markSeen, setAppId]);

  // Glide the strip to the app in focus. Only `transform` changes, so the move stays on the GPU.
  useEffect(() => {
    if (!step) return;
    const controls = animate(x, -index * step, reduce ? { duration: 0 } : slideSpring);
    return () => controls.stop();
  }, [index, step, reduce, x]);

  // Track the card width so the strip lines up at any screen size.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { if (e) setWidth(e.contentRect.width); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => show(index + 1, false), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, index, show]);

  function onDragEnd(_: unknown, info: PanInfo) {
    setDragging(false);
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -width * 0.18 && index < count - 1) show(index + 1, true);
    else if (swipe > width * 0.18 && index > 0) show(index - 1, true);
    else animate(x, -index * step, slideSpring);
  }

  const control = "grid size-11 place-items-center rounded-2xl border border-line bg-surface transition-transform duration-300 ease-spring hover:border-accent active:scale-90";

  return (
    <Section id="apps" intro="Featured apps as store listings. They play like a slideshow: swipe, pick an icon, or pause.">
      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
        onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      >
        {/* Icon dock: the sliding ring marks the app in focus. */}
        <div role="group" aria-label="Choose an app" className="scrollbar-none -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 py-1">
          {featuredProjects.map((p, i) => {
            const on = i === index;
            return (
              <m.button
                key={p.id}
                type="button"
                aria-current={on}
                onClick={() => show(i, true)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.88 }}
                animate={{ scale: on ? 1.08 : 1, opacity: on ? 1 : 0.6 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative shrink-0 rounded-[32%] p-0.5"
              >
                {on && <m.span layoutId="app-dock-ring" className="absolute inset-0 rounded-[32%] border-2 border-accent" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <AppIcon name={p.name} src={p.icon} className="relative size-12 text-sm" />
                <span className="sr-only">Show {p.name}</span>
              </m.button>
            );
          })}
        </div>

        <div
          ref={viewport}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured apps"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1, true); }
            if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1, true); }
          }}
          onPointerDown={(e) => { if (!(e.target as HTMLElement).closest("[data-no-drag], a, button")) drag.start(e); }}
          onTouchEnd={() => window.setTimeout(() => setHeld(false), 3000)}
          onTouchStart={() => setHeld(true)}
          className="overflow-hidden rounded-[1.5rem] py-2"
        >
          <m.ul
            drag={reduce ? false : "x"}
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ left: -(count - 1) * step, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => setDragging(true)}
            onDragEnd={onDragEnd}
            style={{ x, gap: GAP }}
            className="flex cursor-grab touch-pan-y will-change-transform active:cursor-grabbing"
          >
            {featuredProjects.map((p, i) => (
              <li
                key={p.id}
                aria-hidden={i !== index}
                inert={i !== index}
                className="shrink-0"
                style={{ width: width || "100%" }}
              >
                <Listing app={p} active={i === index} run={run} />
              </li>
            ))}
          </m.ul>
        </div>

        {/* Controls and story-style progress */}
        <div className="mt-4 flex items-center gap-3">
          <button type="button" aria-label="Previous app" onClick={() => show(index - 1, true)} className={control}><ChevronLeft aria-hidden /></button>
          <div className="min-w-0 flex-1">
            <div aria-hidden className="flex gap-1">
              {featuredProjects.map((p, i) => (
                <span key={p.id} className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
                  {i < index && <span className="absolute inset-0 bg-accent" />}
                  {i === index && (
                    <span key={`${index}-${running}-${run}`} className={cn("absolute inset-y-0 left-0 rounded-full bg-accent", running ? "ladder-fill" : "w-full")} style={{ animationDuration: `${INTERVAL}ms` }} />
                  )}
                </span>
              ))}
            </div>
            <p aria-live="polite" className="mt-2 flex items-center justify-between font-mono text-xs text-muted">
              <span className="truncate">{featuredProjects[index]!.name}</span>
              <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            </p>
          </div>
          <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => { haptic(6); setPlaying((v) => !v); }} className={control}>
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
          <button type="button" aria-label="Next app" onClick={() => show(index + 1, true)} className={control}><ChevronRight aria-hidden /></button>
        </div>
      </div>

      <h3 className="mb-4 mt-12 text-xl font-bold">More projects</h3>
      <p className="-mt-2 mb-5 text-sm text-muted">Government, enterprise and consumer apps delivered for clients.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {moreProjects.map((p, i) => {
          const look = projectLook[p.id] ?? fallbackLook;
          const Icon = look.icon;
          return (
            <li
              key={p.id}
              className="project-card card reveal group relative flex flex-col overflow-hidden p-5"
              style={{ "--tint": look.color, animationDelay: `${i * 40}ms` } as React.CSSProperties}
            >
              <span aria-hidden className="project-card-glow" />
              <div className="relative flex items-start justify-between gap-3">
                <span aria-hidden className="project-icon grid size-12 shrink-0 place-items-center rounded-2xl">
                  <Icon className="size-6 text-white" strokeWidth={2} />
                </span>
                <span className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: look.color, borderColor: `color-mix(in srgb, ${look.color} 40%, transparent)`, background: `color-mix(in srgb, ${look.color} 10%, transparent)` }}>
                  {look.kind}
                </span>
              </div>
              <h4 className="relative mt-4 font-display text-lg font-bold leading-tight">{p.name}</h4>
              {p.tagline && <p className="relative mt-1 text-xs font-medium" style={{ color: look.color }}>{p.tagline}</p>}
              {p.description && <p className="relative mt-2 text-sm leading-relaxed text-muted">{p.description}</p>}
              {(p.tech || p.note || liveLinks(p.links).length > 0) && (
                <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-4">
                  {p.tech?.map((t) => <span key={t} className="rounded-lg bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">{t}</span>)}
                  {p.note && <span className="text-xs text-muted">{p.note}</span>}
                  {liveLinks(p.links).map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent">
                      {l.label} <ExternalLink aria-hidden className="size-3.5" />
                      <span className="sr-only">(opens {p.name} in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
