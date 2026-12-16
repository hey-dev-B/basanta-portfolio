import { ArrowDown, ArrowUpRight, CalendarClock, Download, Layers, Rocket, Users } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { AppIcon } from "@/components/ui/AppIcon";
import { CountUp } from "@/components/ui/CountUp";
import { Magnetic } from "@/components/ui/Magnetic";
import { RoleRotator } from "@/components/ui/RoleRotator";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { ThemedPhoto } from "@/components/ui/ThemedPhoto";
import { Tilt } from "@/components/ui/Tilt";
import { experience, featuredProjects, profile } from "@/lib/data";
import { liveLinks } from "@/lib/utils";

const roles = ["Flutter", "Android", "iOS", "React Native", "team leadership"];
const stack = ["Flutter", "Dart", "Kotlin", "Swift", "iOS", "React Native", "JavaScript", "Firebase", "GraphQL", "Git", "Xcode", "CocoaPods", "Agora", "Maps", "Lottie"];
// Role highlights floating over the portrait. Positions keep the face clear; phones show four.
const floating = [
  { label: "Team Lead", pos: "right-3 top-3 sm:right-4 sm:top-6", d: "0ms" },
  { label: "Mobile Engineer", pos: "left-3 top-3 sm:left-2 sm:top-[22%]", d: "900ms" },
];

const parse = (s: string) => (s === "Present" ? new Date() : new Date(`1 ${s}`));
const months = (a: Date, b: Date) => Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth());

/** Mobile employers, merged by company, from the CV's work history. Sized by real duration. */
function careerTrack() {
  const byCompany = new Map<string, { start: Date; end: Date; current: boolean }>();
  for (const r of experience) {
    if (r.company === "Aakash Institute") continue;
    const name = r.company.replace(/ \(.*/, "").replace(/ Pvt\.? Ltd\.?/, "").replace(/ Solutions$/, "");
    const start = parse(r.start);
    const end = parse(r.end);
    const cur = byCompany.get(name);
    const current = r.end === "Present" || Boolean(cur?.current);
    byCompany.set(name, cur ? { start: start < cur.start ? start : cur.start, end: end > cur.end ? end : cur.end, current } : { start, end, current });
  }
  return [...byCompany]
    .map(([name, v]) => ({ name, ...v, months: months(v.start, v.end) }))
    .sort((a, b) => a.start.getTime() - b.start.getTime());
}

const tile = "card enter p-4 sm:p-5";

export function Hero() {
  const track = careerTrack();
  const liveApps = featuredProjects.filter((p) => liveLinks(p.links).length > 0);
  const year = (d: Date) => d.getFullYear();

  const [years, platforms, leadingSince] = profile.quickFacts;
  const stats = [
    { icon: CalendarClock, value: years!.value, label: "Years building mobile apps" },
    { icon: Rocket, value: profile.liveApps, label: "Apps live on App Store & Play" },
    { icon: Layers, value: platforms!.value, label: "Platforms: Flutter, Android, iOS, RN" },
    { icon: Users, value: leadingSince!.value, label: "Leading mobile teams since" },
  ];

  return (
    <div className="py-4 sm:py-8">
      {/* Identity */}
      <article className="card glow enter overflow-hidden">
        <div aria-hidden className="hero-bg" />
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="relative order-first h-[22rem] sm:order-last sm:h-auto sm:min-h-[30rem]">
            <ThemedPhoto
              alt={profile.photoAlt}
              fill
              priority
              sizes="(min-width: 640px) 340px, 100vw"
              className="object-cover object-[52%_14%] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] sm:[mask-image:linear-gradient(to_left,#000_60%,transparent)]"
            />
            <div aria-hidden>
              {floating.map((c) => (
                <span key={c.label} style={{ "--d": c.d } as React.CSSProperties} className={`floaty absolute rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium shadow-lg backdrop-blur ${c.pos}`}>
                  <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
                  {c.label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 -mt-24 p-5 pt-0 sm:mt-0 sm:p-8 sm:pr-2">
            <p className="glass inline-flex max-w-full items-center gap-2 rounded-2xl px-3 py-1.5 text-xs leading-snug text-muted">
              <span className="relative grid size-2 shrink-0 place-items-center">
                <span aria-hidden className="ping absolute size-full rounded-full bg-emerald-500" />
                <span aria-hidden className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.current.title} at <span className="font-medium text-fg">{profile.current.company}</span></span>
            </p>
            <h1 className="mt-4 text-[clamp(3rem,13vw,4.75rem)] font-bold leading-[0.92] tracking-tight">
              {profile.name.split(" ").map((word, i) => (
                <span key={word} className="text-rise" style={{ animationDelay: `${i * 90}ms` }}>{word} </span>
              ))}
            </h1>
            <p className="mt-4 font-display text-xl font-semibold text-accent sm:text-2xl">{profile.title}</p>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{profile.valueStatement}</p>
            <p className="mt-3 text-sm text-muted">
              Specialised in <span className="font-semibold text-fg"><RoleRotator words={roles} /></span>
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <Magnetic>
                <a href="#apps" className={buttonClass("primary", "w-full whitespace-nowrap shadow-[0_10px_30px_-12px_var(--accent)]")}>View apps <ArrowDown aria-hidden className="size-4" /></a>
              </Magnetic>
              <Magnetic>
                <a href={profile.cvPath} download className={buttonClass("ghost", "w-full whitespace-nowrap")}><Download aria-hidden className="size-4" /> CV</a>
              </Magnetic>
            </div>

            {/* Social proof */}
            <a href="#apps" className="group mt-6 flex items-center gap-3">
              <ul aria-label="Featured apps" className="flex -space-x-2.5">
                {liveApps.slice(0, 5).map((p, i) => (
                  <li key={p.id} className="enter transition-transform duration-300 group-hover:translate-x-0.5" style={{ "--d": `${400 + i * 70}ms` } as React.CSSProperties}>
                    <AppIcon name={p.name} src={p.icon} className="size-9 border-2 border-surface" />
                    <span className="sr-only">{p.name}</span>
                  </li>
                ))}
              </ul>
              <span className="text-sm leading-tight">
                <b className="font-display">{profile.liveApps} apps live</b>
                <span className="block text-xs text-muted">App Store &amp; Google Play <ArrowUpRight aria-hidden className="inline size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </span>
            </a>
          </div>
        </div>
      </article>

      {/* Stats */}
      <ul aria-label="Quick facts" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label} className="stat card enter p-4" style={{ "--d": `${150 + i * 80}ms` } as React.CSSProperties}>
            <s.icon aria-hidden className="size-5 text-accent" />
            <CountUp value={s.value} className="mt-3 block font-display text-3xl font-bold tabular-nums sm:text-4xl" />
            <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
          </li>
        ))}
      </ul>

      {/* Status */}
      <Tilt className="mt-3">
        <article className={`${tile} flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`} style={{ "--d": "450ms" } as React.CSSProperties}>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Currently</p>
            <h2 className="mt-1 font-display text-lg font-bold leading-tight">{profile.current.title}</h2>
            <p className="text-sm text-muted">{profile.current.company} · since {profile.current.since}</p>
          </div>
          <p className="border-t border-line pt-3 text-xs text-muted sm:max-w-[15rem] sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">Previously Lead Mobile Software Engineer, hands-on with architecture, reviews and releases.</p>
        </article>
      </Tilt>

      {/* Career track */}
      <article className={`${tile} mt-3`} style={{ "--d": "350ms" } as React.CSSProperties}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Mobile career</h2>
          <p className="font-mono text-xs text-muted">{year(track[0]!.start)} – now</p>
        </div>
        <div role="img" aria-label={`Mobile career since ${year(track[0]!.start)}: ${track.map((t) => t.name).join(", ")}`} className="mt-4 flex h-3 gap-1">
          {track.map((t, i) => (
            <span
              key={t.name}
              className="grow-x rounded-full"
              style={{ flexGrow: t.months, background: `color-mix(in srgb, var(--accent) ${40 + i * 15}%, var(--surface-2))`, "--d": `${500 + i * 120}ms` } as React.CSSProperties}
            />
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-3">
          {track.map((t, i) => (
            <li key={t.name} className="flex items-start gap-2">
              <span aria-hidden className="mt-1 size-2 shrink-0 rounded-full" style={{ background: `color-mix(in srgb, var(--accent) ${40 + i * 15}%, var(--surface-2))` }} />
              <span className="min-w-0"><b className="block truncate font-semibold">{t.name}</b><span className="text-muted">{year(t.start)} – {t.current ? "now" : year(t.end)}</span></span>
            </li>
          ))}
        </ul>
      </article>

      {/* Stack marquee */}
      <article className={`${tile} mt-3 overflow-hidden`} style={{ "--d": "450ms" } as React.CSSProperties}>
        <h2 className="font-display text-lg font-bold">Built with</h2>
        <div className="marquee-wrap mt-4">
          <ul className="marquee gap-4" aria-label="Technologies">
            {[0, 1].map((copy) => (
              <li key={copy} aria-hidden={copy === 1} className={`flex gap-4 pr-4 ${copy === 1 ? "marquee-dup" : ""}`}>
                {stack.map((name) => (
                  <span key={name} className="flex w-16 shrink-0 flex-col items-center gap-1.5 text-center text-[10px] font-medium">
                    <SkillIcon name={name} className="size-12" />
                    {name}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </article>

    </div>
  );
}
