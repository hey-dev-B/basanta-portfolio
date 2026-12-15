"use client";
import { Blocks, Briefcase, LayoutGrid, MessageCircle, Smartphone, Users } from "lucide-react";
import * as m from "motion/react-m";
import { useGame } from "@/components/game/GameProvider";
import { levels, type LevelId } from "@/lib/data";
import { haptic } from "@/lib/haptics";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

const icons: Record<LevelId, typeof Blocks> = {
  boot: Smartphone,
  career: Briefcase,
  apps: LayoutGrid,
  arsenal: Blocks,
  leadership: Users,
  connect: MessageCircle,
};

/** iOS-style tab bar: a pill slides between tabs and taps give a light haptic on supported phones. */
export function BottomNav() {
  const { level } = useGame();
  return (
    <nav aria-label="App tabs" className="glass fixed inset-x-0 bottom-0 z-40 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-6 px-1">
        {levels.map((l) => {
          const Icon = icons[l.id];
          const active = level === l.id;
          return (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active ? "location" : undefined}
                onClick={() => haptic(8)}
                className={cn("relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors", active ? "text-accent" : "text-muted")}
              >
                {active && <m.span layoutId="tab-pill" transition={spring} aria-hidden className="absolute inset-x-1 inset-y-1.5 rounded-2xl bg-accent/15" />}
                <m.span whileTap={{ scale: 0.8 }} transition={spring} className="relative">
                  <Icon aria-hidden className="size-5" />
                </m.span>
                <span className="relative">{l.short}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
