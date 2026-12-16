"use client";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Live clock for the status bar. Shows 9:41 until it mounts, so the server and client markup match. */
function Clock() {
  const [time, setTime] = useState("9:41");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false }));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

/**
 * A modern phone: titanium edge, glass glare, live status bar and a Dynamic Island
 * that expands with `activity` for a moment whenever it changes.
 */
export function PhoneFrame({ children, className, activity }: { children: ReactNode; className?: string; activity?: { key: string; icon: ReactNode; label: string } }) {
  const [expanded, setExpanded] = useState(false);
  const [lastKey, setLastKey] = useState(activity?.key);
  if (activity?.key !== lastKey) {
    setLastKey(activity?.key);
    setExpanded(true);
  }
  useEffect(() => {
    if (!expanded) return;
    const id = window.setTimeout(() => setExpanded(false), 2200);
    return () => window.clearTimeout(id);
  }, [expanded, lastKey]);

  return (
    <div className={cn("phone-shell relative aspect-[9/19] w-full rounded-[3.1rem] p-[3px]", className)}>
      {/* Side buttons */}
      <span aria-hidden className="phone-btn absolute -left-[3px] top-[18%] h-7 w-[3px] rounded-l" />
      <span aria-hidden className="phone-btn absolute -left-[3px] top-[26%] h-12 w-[3px] rounded-l" />
      <span aria-hidden className="phone-btn absolute -left-[3px] top-[35%] h-12 w-[3px] rounded-l" />
      <span aria-hidden className="phone-btn absolute -right-[3px] top-[28%] h-16 w-[3px] rounded-r" />

      <div className="relative h-full rounded-[2.95rem] bg-black p-[7px]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2.5rem] bg-bg">
          {/* Status bar */}
          <div aria-hidden className="relative z-20 flex h-11 shrink-0 items-center justify-between px-7 pt-1 font-mono text-[11px] font-semibold">
            <Clock />
            <span className="flex items-center gap-1.5">
              <span className="flex items-end gap-px">
                {[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-[1px] bg-fg" style={{ height: h }} />)}
              </span>
              <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 fill-fg"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Zm-4-4.1L2.6 6a7.6 7.6 0 0 1 10.8 0L12 7.4a5.6 5.6 0 0 0-8 0ZM.5 4 0 3.5a11.3 11.3 0 0 1 16 0l-.5.5-1 .9a9.8 9.8 0 0 0-13 0Z" /></svg>
              <span className="ml-0.5 flex h-[11px] w-[22px] items-center rounded-[3px] border border-fg/50 p-px">
                <span className="block h-full w-[80%] rounded-[1.5px] bg-fg" />
              </span>
            </span>
          </div>

          {/* Dynamic Island */}
          <m.div
            aria-hidden
            layout
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className={cn(
              "absolute inset-x-0 top-2 z-30 mx-auto flex w-fit items-center overflow-hidden rounded-full bg-black text-white",
              expanded ? "h-9 gap-2 px-3" : "h-7 w-[6.5rem]",
            )}
          >
            <AnimatePresence mode="popLayout">
              {expanded && activity && (
                <m.span
                  key={activity.key}
                  initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.25, delay: 0.08 }}
                  className="flex items-center gap-2 whitespace-nowrap pr-1 text-[11px] font-medium"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-[#22d3ee] text-black">{activity.icon}</span>
                  {activity.label}
                  <span className="ml-1 flex items-end gap-[2px]">
                    {[0, 1, 2].map((b) => <span key={b} className="island-bar w-[2px] rounded-full bg-[#22d3ee]" style={{ animationDelay: `${b * 120}ms` }} />)}
                  </span>
                </m.span>
              )}
            </AnimatePresence>
          </m.div>

          {children}

          {/* Glass glare */}
          <span aria-hidden className="phone-glare pointer-events-none absolute inset-0 z-40" />
        </div>
      </div>
    </div>
  );
}
