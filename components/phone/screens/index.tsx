import { BadgeCheck, Bell, Check, Download, Send } from "lucide-react";
import Image from "next/image";
import * as m from "motion/react-m";
import { AppIcon } from "@/components/ui/AppIcon";
import { Avatar } from "@/components/ui/Avatar";
import { CountUp } from "@/components/ui/CountUp";
import { deliveryLoop, experience, featuredProjects, leadership, profile } from "@/lib/data";
import { rise, stagger } from "@/lib/motion";
import { liveLinks } from "@/lib/utils";

const title = "font-display text-xl font-bold";
const tile = "rounded-2xl border border-line bg-surface p-3";
const Stage = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <m.div variants={stagger} initial="hidden" animate="show" className={className}>{children}</m.div>
);

export function ProfileScreen() {
  const apps = featuredProjects.filter((p) => liveLinks(p.links).length > 0).slice(0, 4);
  const [years, platforms] = profile.quickFacts;
  const stats = [
    { value: years!.value, label: "Years" },
    { value: profile.liveApps, label: "Live apps" },
    { value: platforms!.value, label: "Platforms" },
  ];

  return (
    <Stage className="flex h-full flex-col">
      {/* Cover */}
      <m.div variants={rise} className="relative mx-3 h-24 shrink-0 overflow-hidden rounded-3xl bg-surface-2">
        <Image src={profile.cover} alt="" fill sizes="300px" className="object-cover" />
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent" />
      </m.div>

      <div className="-mt-11 flex flex-col items-center px-4 text-center">
        <m.div variants={rise} className="relative">
          <Avatar size={88} />
          <span className="absolute bottom-1 right-1 grid size-5 place-items-center rounded-full border-2 border-bg bg-emerald-500">
            <span className="ping absolute size-full rounded-full bg-emerald-500" />
          </span>
        </m.div>
        <m.p variants={rise} className="mt-2 flex items-center gap-1 font-display text-lg font-bold leading-tight">
          {profile.name} <BadgeCheck className="size-4 fill-accent text-on-accent" />
        </m.p>
        <m.p variants={rise} className="text-[11px] text-muted">{profile.current.title} · {profile.current.company}</m.p>

        {/* Stats */}
        <m.div variants={rise} className="mt-3 grid w-full grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface py-2.5">
          {stats.map((s) => (
            <p key={s.label} className="flex flex-col">
              <CountUp value={s.value} className="font-display text-lg font-bold leading-none tabular-nums" />
              <span className="mt-1 text-[10px] text-muted">{s.label}</span>
            </p>
          ))}
        </m.div>

        {/* Actions */}
        <m.div variants={rise} className="mt-2.5 grid w-full grid-cols-[1fr_auto] gap-2">
          <span className="flex h-9 items-center justify-center gap-1.5 rounded-xl bg-accent text-xs font-semibold text-on-accent shadow-[0_8px_20px_-8px_var(--accent)]">
            <Send className="size-3.5" /> Let&apos;s talk
          </span>
          <span className="flex h-9 items-center justify-center gap-1 rounded-xl border border-line bg-surface px-3 text-xs font-semibold">
            <Download className="size-3.5" /> CV
          </span>
        </m.div>

        {/* Highlights */}
        <m.div variants={rise} className="mt-3 w-full text-left">
          <p className="font-mono text-[9px] uppercase tracking-widest text-muted">Shipped apps</p>
          <ul className="mt-2 flex justify-between">
            {apps.map((p) => (
              <li key={p.id} className="flex w-14 flex-col items-center gap-1">
                <span className="story-ring rounded-[1.1rem] p-[2px]">
                  <AppIcon name={p.name} src={p.icon} className="size-11 border-2 border-bg" />
                </span>
                <span className="w-full truncate text-center text-[9px] text-muted">{p.name}</span>
              </li>
            ))}
          </ul>
        </m.div>

        {/* Now */}
        <m.div variants={rise} className={`${tile} mt-3 flex w-full items-center gap-3 text-left [@media(max-height:820px)]:hidden`}>
          <span className="relative grid size-2.5 shrink-0 place-items-center">
            <span className="ping absolute size-full rounded-full bg-emerald-500" />
            <span className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold">Leading mobile teams since {profile.quickFacts[2]!.value}</span>
            <span className="block truncate text-[10px] text-muted">Flutter · Android · iOS · React Native</span>
          </span>
        </m.div>
      </div>
    </Stage>
  );
}

export function FeedScreen() {
  return (
    <Stage className="space-y-2 px-4">
      <m.p variants={rise} className={`${title} flex items-center justify-between pb-1`}>Activity <Bell className="size-5 text-accent" /></m.p>
      {experience.slice(0, 5).map((r) => (
        <m.div key={r.id} variants={rise} className={tile}>
          <p className="font-mono text-[10px] text-accent">{r.start} – {r.end}</p>
          <p className="text-xs font-semibold">{r.title}</p>
          <p className="truncate text-[11px] text-muted">{r.company}</p>
        </m.div>
      ))}
    </Stage>
  );
}

export function AppScreen({ appId }: { appId: string }) {
  const app = featuredProjects.find((p) => p.id === appId) ?? featuredProjects[0]!;
  const shot = app.screenshots?.[0];
  return (
    <Stage className="px-5">
      <m.div variants={rise} className="flex items-center gap-3">
        <AppIcon name={app.name} src={app.icon} className="size-16" />
        <div className="min-w-0">
          <p className="font-display font-bold leading-tight">{app.name}</p>
          <p className="text-xs text-muted">{app.tagline ?? app.platforms?.join(" · ")}</p>
        </div>
      </m.div>
      {liveLinks(app.links).length > 0 && (
        <m.p variants={rise} className="mt-4 rounded-full bg-accent py-2 text-center text-sm font-semibold text-on-accent">Get</m.p>
      )}
      {app.description && <m.p variants={rise} className="mt-4 text-sm text-muted">{app.description}</m.p>}
      {app.tech && (
        <m.p variants={rise} className="mt-4 flex flex-wrap gap-1.5">
          {app.tech.map((t) => <span key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px]">{t}</span>)}
        </m.p>
      )}
      {shot && (
        <m.div variants={rise}>
          <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes="240px" className="mt-4 h-auto w-full rounded-2xl border border-line" />
        </m.div>
      )}
    </Stage>
  );
}

export function HomeScreen() {
  return (
    <Stage className="grid grid-cols-4 content-start gap-x-2 gap-y-4 px-4 pt-3">
      {featuredProjects.map((app) => (
        <m.div key={app.id} variants={rise} className="flex flex-col items-center gap-1">
          <AppIcon name={app.name} src={app.icon} className="size-12 text-sm" />
          <span className="w-full truncate text-center text-[9px]">{app.name}</span>
        </m.div>
      ))}
    </Stage>
  );
}

export function BoardScreen() {
  return (
    <Stage className="px-4">
      <m.p variants={rise} className={title}>Release board</m.p>
      <ol className="mt-3 space-y-2">
        {deliveryLoop.map((step) => (
          <m.li key={step} variants={rise} className={`${tile} flex items-center justify-between text-xs font-medium`}>
            {step} <Check className="size-4 text-accent" />
          </m.li>
        ))}
      </ol>
      <m.p variants={rise} className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted">Focus</m.p>
      <m.p variants={rise} className="mt-1 text-xs text-muted">{leadership.map((l) => l.title).slice(0, 3).join(" · ")}</m.p>
    </Stage>
  );
}

export function ChatScreen() {
  return (
    <Stage className="flex h-full flex-col justify-end gap-2 px-4 pb-4 text-xs">
      <m.p variants={rise} className={`${tile} mr-8 rounded-bl-md`}>Hi, I&apos;m {profile.firstName}.</m.p>
      <m.p variants={rise} className={`${tile} mr-8 rounded-bl-md`}>Building a mobile app or a mobile team? Send a message.</m.p>
      <m.p variants={rise} className="ml-12 rounded-2xl rounded-br-md bg-accent p-3 text-on-accent">Let&apos;s connect 👋</m.p>
      <m.p variants={rise} className="mt-2 flex items-center justify-between rounded-full border border-line px-4 py-2 text-muted">Message <Send className="size-4 text-accent" /></m.p>
    </Stage>
  );
}
