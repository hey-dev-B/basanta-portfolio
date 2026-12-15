"use client";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useGame } from "@/components/game/GameProvider";
import { AppIcon } from "@/components/ui/AppIcon";
import { buttonClass } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { haptic } from "@/lib/haptics";
import { featuredProjects, moreProjects, type Project } from "@/lib/data";
import { cn, liveLinks } from "@/lib/utils";

function Listing({ app }: { app: Project }) {
  const links = liveLinks(app.links);
  const story = [
    ["My role", app.role],
    ["Problem", app.problem],
    ["Solution", app.solution],
    ["Result", app.result],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <article aria-labelledby={`${app.id}-name`} className="card relative h-full overflow-hidden">
      <div
        aria-hidden
        className="h-24 sm:h-28"
        style={{ background: `radial-gradient(120% 140% at 15% 0%, ${app.color ?? "var(--accent)"}, transparent 70%), linear-gradient(var(--surface-2), var(--surface))`, opacity: 0.9 }}
      />
      <div className="relative -mt-12 px-5 pb-5 sm:px-7 sm:pb-7">
      <div className="flex items-end gap-4">
        <AppIcon name={app.name} src={app.icon} className="size-24 border-2 border-surface text-3xl shadow-xl sm:size-28" />
        <div className="min-w-0 pb-1">
          <h3 id={`${app.id}-name`} className="text-2xl font-bold">{app.name}</h3>
          <p className="text-sm text-muted">{[app.tagline, app.category].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      {app.platforms && <div className="mt-4"><Chips label="Platforms" items={app.platforms} /></div>}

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
        <ul tabIndex={0} aria-label={`${app.name} screenshots`} data-lenis-prevent-horizontal className="scrollbar-none -mx-5 mt-6 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:-mx-7 sm:px-7">
          {app.screenshots.map((s) => (
            <li key={s.src} className="w-36 shrink-0 snap-start sm:w-44">
              <div className="rounded-[1.6rem] border border-line bg-surface-2 p-1.5 shadow-lg">
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="176px" loading="lazy" className="h-auto w-full rounded-[1.2rem]" />
              </div>
            </li>
          ))}
        </ul>
      )}
      </div>
    </article>
  );
}

export function Apps() {
  const { appId, setAppId, unlock } = useGame();
  const track = useRef<HTMLUListElement>(null);
  const seen = useRef(new Set<string>());
  const index = Math.max(0, featuredProjects.findIndex((p) => p.id === appId));

  function onScroll() {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (!list || !card) return;
    const i = Math.round(list.scrollLeft / (card.offsetWidth + parseFloat(getComputedStyle(list).columnGap)));
    const app = featuredProjects[i];
    if (!app) return;
    if (app.id !== appId) haptic(6);
    setAppId(app.id);
    seen.current.add(featuredProjects[0]!.id).add(app.id);
    if (seen.current.size === featuredProjects.length) unlock("apps");
  }

  function go(i: number) {
    const list = track.current;
    const card = list?.children[i] as HTMLElement | undefined;
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.offsetLeft, behavior: "smooth" });
  }

  const arrow = "grid size-12 place-items-center rounded-2xl border border-line bg-surface disabled:opacity-40";

  return (
    <Section id="apps" intro="Featured apps as store listings. Swipe the cards or pick an icon.">
      <div role="group" aria-label="Choose an app" className="mb-4 flex flex-wrap gap-2">
        {featuredProjects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-current={i === index}
            onClick={() => go(i)}
            className={cn("rounded-[32%] border-2 p-0.5 transition-transform ease-spring active:scale-90", i === index ? "border-accent" : "border-transparent")}
          >
            <AppIcon name={p.name} src={p.icon} className="size-12 text-sm" />
            <span className="sr-only">Show {p.name}</span>
          </button>
        ))}
      </div>

      <ul
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Featured apps, scrolls sideways"
        data-lenis-prevent-horizontal
        className="scrollbar-none relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain"
      >
        {featuredProjects.map((p) => (
          <li key={p.id} className="w-full shrink-0 snap-start">
            <Listing app={p} />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between">
        <button type="button" aria-label="Previous app" onClick={() => go(index - 1)} disabled={index === 0} className={arrow}><ChevronLeft aria-hidden /></button>
        <p aria-live="polite" className="font-mono text-sm text-muted">{index + 1} / {featuredProjects.length}</p>
        <button type="button" aria-label="Next app" onClick={() => go(index + 1)} disabled={index === featuredProjects.length - 1} className={arrow}><ChevronRight aria-hidden /></button>
      </div>

      <h3 className="mb-4 mt-12 text-xl font-bold">More projects</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {moreProjects.map((p) => (
          <li key={p.id} className="card reveal flex gap-3 p-4">
            <AppIcon name={p.name} src={p.icon} className="size-12 text-sm" />
            <span className="sr-only">Show {p.name}</span>
            <div className="min-w-0">
              <h4 className="font-semibold">{p.name}</h4>
              {p.description && <p className="text-sm text-muted">{p.description}</p>}
              {p.tech && <p className="mt-1 font-mono text-xs text-muted">{p.tech.join(" · ")}</p>}
              {p.note && <p className="mt-1 text-xs text-muted">{p.note}</p>}
              {liveLinks(p.links).map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent">
                  {l.label} <ExternalLink aria-hidden className="size-3.5" />
                  <span className="sr-only">(opens {p.name} in a new tab)</span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
