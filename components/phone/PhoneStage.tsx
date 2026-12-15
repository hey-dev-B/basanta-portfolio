"use client";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { useGame } from "@/components/game/GameProvider";
import { Tilt } from "@/components/ui/Tilt";
import { levels, type LevelId } from "@/lib/data";
import { screenSwap } from "@/lib/motion";
import { PhoneFrame } from "./PhoneFrame";
import { AppScreen, BoardScreen, ChatScreen, FeedScreen, HomeScreen, ProfileScreen } from "./screens";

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
  // Remember which way the visitor is scrolling so the screen slides the same way.
  const [nav, setNav] = useState({ index, direction: 0 });
  if (nav.index !== index) setNav({ index, direction: index - nav.index });
  const { direction } = nav;

  return (
    <div className="sticky top-24 hidden h-[calc(100dvh-7rem)] items-center justify-center self-start lg:flex">
      <div aria-hidden className="absolute size-72 rounded-full opacity-30 blur-3xl" style={{ background: "var(--accent)" }} />
      <Tilt className="relative w-full max-w-[min(20rem,calc((100dvh-10rem)*9/19))]">
        <PhoneFrame>
          <div aria-hidden className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <m.div
                key={level === "apps" ? `apps-${appId}` : level}
                custom={direction}
                variants={screenSwap}
                initial="enter"
                animate="center"
                exit="exit"
                className="h-full"
              >
                {screens[level]}
              </m.div>
            </AnimatePresence>
          </div>
          <div className="flex shrink-0 flex-col items-center py-3">
            <span aria-hidden className="h-1 w-28 rounded-full bg-fg/60" />
          </div>
          <div aria-hidden className="boot-screen pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-black text-white">
            <span className="h-1 w-32 overflow-hidden rounded-full bg-white/15"><span className="boot-bar block h-full bg-[#22d3ee]" /></span>
          </div>
        </PhoneFrame>
        <p aria-hidden className="mt-3 text-center font-mono text-xs text-muted">{current.level} · {current.label}</p>
      </Tilt>
    </div>
  );
}
