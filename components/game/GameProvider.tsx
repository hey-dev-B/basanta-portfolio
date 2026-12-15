"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { haptic } from "@/lib/haptics";
import { featuredProjects, type AchievementId, type LevelId } from "@/lib/data";

interface Toast { key: number; id: AchievementId }

interface Game {
  level: LevelId;
  setLevel: (l: LevelId) => void;
  appId: string;
  setAppId: (id: string) => void;
  unlock: (id: AchievementId) => void;
  toasts: Toast[];
  dismiss: (key: number) => void;
  devMode: boolean;
  tapLogo: () => void;
}

const Ctx = createContext<Game | null>(null);

export function useGame() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useGame must be used inside GameProvider");
  return value;
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [level, setLevel] = useState<LevelId>("boot");
  const [appId, setAppId] = useState(featuredProjects[0]?.id ?? "");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [devMode, setDevMode] = useState(false);
  const unlocked = useRef(new Set<AchievementId>());
  const taps = useRef<number[]>([]);

  const unlock = useCallback((id: AchievementId) => {
    if (unlocked.current.has(id)) return;
    unlocked.current.add(id);
    haptic([12, 40, 12]);
    setToasts((t) => [...t, { key: Date.now() + Math.random(), id }]);
  }, []);

  const dismiss = useCallback((key: number) => setToasts((t) => t.filter((x) => x.key !== key)), []);

  // Easter egg: five taps on the logo within three seconds.
  const tapLogo = useCallback(() => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 3000), now];
    if (taps.current.length < 5) return;
    taps.current = [];
    setDevMode((on) => !on);
    unlock("dev");
  }, [unlock]);

  useEffect(() => {
    document.documentElement.dataset.dev = devMode ? "on" : "off";
  }, [devMode]);

  const value = useMemo(
    () => ({ level, setLevel, appId, setAppId, unlock, toasts, dismiss, devMode, tapLogo }),
    [level, appId, unlock, toasts, dismiss, devMode, tapLogo],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
