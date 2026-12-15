import { Bell, Check, Send } from "lucide-react";
import Image from "next/image";
import * as m from "motion/react-m";
import { AppIcon } from "@/components/ui/AppIcon";
import { Avatar } from "@/components/ui/Avatar";
import { deliveryLoop, experience, featuredProjects, leadership, profile } from "@/lib/data";
import { rise, stagger } from "@/lib/motion";
import { liveLinks } from "@/lib/utils";

const title = "font-display text-xl font-bold";
const tile = "rounded-2xl border border-line bg-surface p-3";
const Stage = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <m.div variants={stagger} initial="hidden" animate="show" className={className}>{children}</m.div>
);

export function ProfileScreen() {
  return (
    <Stage className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center">
      <m.div variants={rise}><Avatar size={104} /></m.div>
      <m.p variants={rise} className={title}>{profile.name}</m.p>
      <m.p variants={rise} className="text-sm text-muted">{profile.title}</m.p>
      <div className="mt-3 grid w-full gap-2">
        {profile.quickFacts.map((f) => (
          <m.p key={f.label} variants={rise} className={`${tile} flex items-center gap-3 text-left`}>
            <span className="font-mono text-lg font-bold text-accent">{f.value}</span>
            <span className="text-xs text-muted">{f.label}</span>
          </m.p>
        ))}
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
