"use client";
import { ChevronDown } from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ThemedPhoto } from "@/components/ui/ThemedPhoto";
import { useRef, useState } from "react";
import { profile } from "@/lib/data";
import { haptic } from "@/lib/haptics";

/** Portrait with a gentle parallax and caption chips, framed like a profile card. */
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <figure ref={ref} className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-line bg-surface-2 shadow-xl sm:aspect-auto sm:h-full sm:min-h-[22rem]">
      <m.div style={{ y: reduce ? 0 : y }} className="absolute inset-x-0 -inset-y-[6%]">
        <ThemedPhoto alt={profile.photoAlt} fill sizes="(min-width: 640px) 224px, 90vw" className="object-cover object-[52%_20%]" />
      </m.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
        <p className="font-display text-lg font-bold leading-tight">{profile.name}</p>
        <p className="text-sm text-white/80">{profile.title}</p>
        <p className="mt-2 inline-flex rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono text-[11px] backdrop-blur">
          {profile.current.company}
        </p>
      </figcaption>
    </figure>
  );
}

export function About() {
  const [open, setOpen] = useState(false);
  const dragged = useRef(false);

  return (
    <section aria-labelledby="about-title" className="reveal card p-5 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-[14rem_1fr]">
        <Portrait />
        <div>
          <h2 id="about-title" className="text-2xl font-bold">Who I Am</h2>
          {profile.about.map((p) => <p key={p} className="mt-4 text-muted">{p}</p>)}
        </div>
      </div>

      <div id="about-more" hidden={!open} className="pop-in mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold">Education</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {profile.education.map((e) => (
              <li key={e.title}>{e.title}<span className="block text-muted">{e.place}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Languages</h3>
          <p className="mt-2 text-sm text-muted">{profile.languages.join(", ")}</p>
        </div>
      </div>

      {/* Pull down or tap. */}
      <m.button
        type="button"
        aria-expanded={open}
        aria-controls="about-more"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 30) { setOpen(true); haptic(10); }
          setTimeout(() => { dragged.current = false; }, 0);
        }}
        onClick={() => { if (!dragged.current) { setOpen((o) => !o); haptic(8); } }}
        whileTap={{ scale: 0.97 }}
        className="mt-5 flex min-h-12 w-full touch-none flex-col items-center justify-center gap-1 rounded-2xl text-sm text-muted"
      >
        <span aria-hidden className="h-1 w-10 rounded-full bg-line" />
        <span className="flex items-center gap-1">
          {open ? "Hide" : "Pull for"} education and languages
          <ChevronDown aria-hidden className={`size-4 ${open ? "rotate-180" : ""}`} />
        </span>
      </m.button>
    </section>
  );
}
