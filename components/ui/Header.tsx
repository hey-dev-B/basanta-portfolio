"use client";
import { Download, Search } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useGame } from "@/components/game/GameProvider";
import { ScrollEngine } from "@/components/game/ScrollEngine";
import { levels, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { ThemeToggle } from "./ThemeToggle";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export function Header() {
  const { level, tapLogo } = useGame();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const current = levels.find((l) => l.id === level)!;
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-x-0 border-t-0 pt-[env(safe-area-inset-top)] transition-colors duration-300",
        scrolled ? "glass" : "border border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <a href="#boot" onClick={tapLogo} className="flex min-h-11 min-w-0 items-center gap-3">
          <Avatar size={36} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display font-semibold">{profile.name}</span>
            <span className="block truncate font-mono text-[11px] text-muted">{current.level} · {current.label}</span>
          </span>
        </a>

        <nav aria-label="Sections" className="ml-auto hidden lg:block">
          <ul className="flex">
            {levels.slice(1).map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={level === l.id ? "location" : undefined}
                  className={cn("flex min-h-11 items-center rounded-xl px-3 text-sm", level === l.id ? "text-accent" : "text-muted hover:text-fg")}
                >
                  {l.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label="Quick search (Ctrl or Command + K)"
          onClick={() => { setLoaded(true); setOpen(true); }}
          className="ml-auto grid size-11 place-items-center rounded-xl border border-line lg:ml-2"
        >
          <Search aria-hidden className="size-5" />
        </button>
        <ThemeToggle />
        <a href={profile.cvPath} download className="hidden min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-on-accent sm:flex">
          <Download aria-hidden className="size-4" /> CV
        </a>
      </div>
      <ScrollEngine />
      {loaded && <CommandPalette open={open} onOpenChange={setOpen} />}
    </header>
  );
}
