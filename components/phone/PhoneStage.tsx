"use client";
import { Blocks, Briefcase, LayoutGrid, MessageCircle, Smartphone, Users } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { useGame } from "@/components/game/GameProvider";
import { Tilt } from "@/components/ui/Tilt";
import { levels, type LevelId } from "@/lib/data";
import { screenSwap } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./PhoneFrame";
import { AppScreen, BoardScreen, ChatScreen, FeedScreen, HomeScreen, ProfileScreen } from "./screens";

const tabIcons: Record<LevelId, typeof Blocks> = {
  boot: Smartphone,
  career: Briefcase,
  apps: LayoutGrid,
  arsenal: Blocks,
  leadership: Users,
  connect: MessageCircle,
};

/** Desktop only. On phones the page itself is the app. */
export function PhoneStage() {
  const { level, appId } = useGame();
  const screens: Record<LevelId, React.ReactNode> = {
    boot: <ProfileScreen />,
    career: <FeedScreen />,
    apps: <AppScreen appId={appId} />,
    arsenal: <HomeScreen />,
    leadership: <BoardScreen />,
    connect: <ChatScreen />,
  };
  const current = levels.find((l) => l.id === level)!;
  const index = levels.findIndex((l) => l.id === level);
  const ActiveIcon = tabIcons[level];
  // Remember which way the visitor is scrolling so the screen slides the same way.
  const [nav, setNav] = useState({ index, direction: 0 });
  if (nav.index !== index) setNav({ index, direction: index - nav.index });
  const { direction } = nav;

  return (
    <div className="sticky top-24 hidden h-[calc(100dvh-7rem)] items-center justify-center self-start lg:flex">
      {/* Ambient light that breathes behind the phone */}
      <div aria-hidden className="phone-aura absolute size-80 rounded-full blur-3xl" />

      <div className="phone-float relative w-full max-w-[min(20rem,calc((100dvh-11rem)*9/19.6))]">
        <Tilt>
          <PhoneFrame activity={{ key: level, icon: <ActiveIcon className="size-3" />, label: current.label }}>
            <div aria-hidden className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <m.div
                  key={level === "apps" ? `apps-${appId}` : level}
                  custom={direction}
                  variants={screenSwap}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="h-full pt-1"
                >
                  {screens[level]}
                </m.div>
              </AnimatePresence>
            </div>

            {/* In-phone tab bar mirrors the section being read */}
            <div aria-hidden className="relative z-10 shrink-0 border-t border-line bg-surface/70 px-3 pb-2 pt-1.5 backdrop-blur">
              <ul className="grid grid-cols-6">
                {levels.map((l) => {
                  const Icon = tabIcons[l.id];
                  const on = l.id === level;
                  return (
                    <li key={l.id} className="relative flex flex-col items-center gap-0.5 py-1">
                      {on && <m.span layoutId="phone-tab-pill" className="absolute inset-x-1 inset-y-0 rounded-xl bg-accent/15" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                      <Icon className={cn("relative size-4 transition-colors duration-300", on ? "text-accent" : "text-muted")} />
                      <span className={cn("relative text-[8px] transition-colors duration-300", on ? "font-semibold text-accent" : "text-muted")}>{l.short}</span>
                    </li>
                  );
                })}
              </ul>
              <span className="mx-auto mt-1.5 block h-1 w-24 rounded-full bg-fg/60" />
            </div>

            <div aria-hidden className="boot-screen pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black text-white">
              <span className="h-1 w-32 overflow-hidden rounded-full bg-white/15"><span className="boot-bar block h-full bg-[#22d3ee]" /></span>
            </div>
          </PhoneFrame>
        </Tilt>

        {/* Soft floor shadow and caption */}
        <span aria-hidden className="phone-shadow mx-auto mt-4 block h-3 w-3/5 rounded-[50%] bg-black/50 blur-md" />
        <p aria-hidden className="mt-2 flex items-center justify-center gap-2 font-mono text-xs text-muted">
          <span className="relative grid size-1.5 place-items-center">
            <span className="ping absolute size-full rounded-full bg-accent" />
            <span className="relative size-1.5 rounded-full bg-accent" />
          </span>
          {current.level} · {current.label}
        </p>
      </div>
    </div>
  );
}
