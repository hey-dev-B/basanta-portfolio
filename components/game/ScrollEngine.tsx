"use client";
import { useEffect, useRef } from "react";
import { levels } from "@/lib/data";
import { useGame } from "./GameProvider";

/** XP bar plus scroll choreography. GSAP and Lenis load after first paint. */
export function ScrollEngine() {
  const bar = useRef<HTMLDivElement>(null);
  const { setLevel } = useGame();

  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};
    let scroll = (id: string) => document.getElementById(id)?.scrollIntoView();
    const onScrollRequest = (e: Event) => scroll((e as CustomEvent<string>).detail);
    window.addEventListener("app:scroll", onScrollRequest);

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        });
        for (const { id } of levels) {
          ScrollTrigger.create({
            trigger: `#${id}`,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setLevel(id),
          });
        }
      });

      let stopLenis = () => {};
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const lenis = new Lenis({ anchors: { offset: -72 } });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        scroll = (id) => lenis.scrollTo(`#${id}`, { offset: -72 });
        stopLenis = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      }

      // Expanding a role or pulling open a panel changes section heights.
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      const main = document.getElementById("main");
      if (main) resize.observe(main);

      teardown = () => {
        resize.disconnect();
        stopLenis();
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      window.removeEventListener("app:scroll", onScrollRequest);
      teardown();
    };
  }, [setLevel]);

  return (
    <div aria-hidden className="h-1 w-full bg-surface-2">
      <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
