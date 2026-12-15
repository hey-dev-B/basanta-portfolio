import { Blocks, Cloud, Rocket, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { skillGroups } from "@/lib/data";
import { cn } from "@/lib/utils";

const groupIcon: Record<string, LucideIcon> = { mobile: Smartphone, architecture: Blocks, backend: Cloud, devops: Rocket, tools: Wrench };

export function Arsenal() {
  return (
    <Section id="arsenal" intro="My home screen: the stack I build and ship with.">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((g) => {
          const Icon = groupIcon[g.id] ?? Wrench;
          return (
            <article key={g.id} className={cn("card reveal relative overflow-hidden p-5 sm:p-6", g.id === "mobile" && "sm:col-span-2")}>
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-20 blur-3xl" style={{ background: "var(--accent)" }} />
              <div className="relative flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent"><Icon aria-hidden className="size-5" /></span>
                <h3 className="text-lg font-bold">{g.title}</h3>
              </div>
              {g.note && <p className="relative mt-3 text-sm text-muted">{g.note}</p>}
              <ul className="relative mt-5 grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-x-2 gap-y-5">
                {g.items.map((item) => (
                  <li key={item} className="flex flex-col items-center gap-2 text-center">
                    <SkillIcon name={item} className="size-14 transition-transform duration-300 ease-spring hover:-translate-y-1 hover:scale-110 active:scale-90 sm:size-16" />
                    <span className="text-[11px] font-medium leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
