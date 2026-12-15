"use client";
import * as Toast from "@radix-ui/react-toast";
import { Trophy, X } from "lucide-react";
import { achievements } from "@/lib/data";
import { useGame } from "./GameProvider";

export function Achievements() {
  const { toasts, dismiss } = useGame();
  return (
    <Toast.Provider duration={3200} swipeDirection="up" label="Achievement">
      {toasts.slice(0, 1).map((t) => (
        <Toast.Root key={t.key} onOpenChange={(open) => !open && dismiss(t.key)} className="glass pop-in flex items-center gap-3 rounded-2xl py-2 pl-4 pr-1 shadow-xl">
          <Trophy aria-hidden className="size-5 shrink-0 text-accent" />
          <div className="min-w-0">
            <Toast.Title className="font-mono text-[11px] uppercase tracking-widest text-muted">Achievement unlocked</Toast.Title>
            <Toast.Description className="text-sm font-medium">{achievements[t.id]}</Toast.Description>
          </div>
          <Toast.Close aria-label="Dismiss" className="grid size-11 place-items-center rounded-full text-muted">
            <X className="size-4" />
          </Toast.Close>
        </Toast.Root>
      ))}
      <Toast.Viewport className="fixed left-1/2 top-20 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0" />
    </Toast.Provider>
  );
}
