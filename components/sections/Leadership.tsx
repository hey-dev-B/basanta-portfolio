import { Boxes, ChevronRight, Gauge, GitPullRequest, GraduationCap, Rocket, UsersRound } from "lucide-react";
import { Milestone } from "@/components/game/Milestone";
import { Section } from "@/components/ui/Section";
import { Tilt } from "@/components/ui/Tilt";
import { deliveryLoop, leadership, type LeadershipArea } from "@/lib/data";

const icons: Record<LeadershipArea["id"], typeof Boxes> = {
  architecture: Boxes,
  reviews: GitPullRequest,
  mentoring: GraduationCap,
  team: UsersRound,
  delivery: Rocket,
  productivity: Gauge,
};

export function Leadership() {
  return (
    <Section id="leadership" intro="Shipping is a team sport. This is how I set a team up to do it well.">
      <ul className="grid gap-4 sm:grid-cols-2">
        {leadership.map((area) => {
          const Icon = icons[area.id];
          return (
            <li key={area.id} className="reveal">
              <Tilt className="h-full">
                <article className="card h-full p-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-on-accent"><Icon aria-hidden className="size-6" /></span>
                  <h3 className="mt-4 text-lg font-bold">{area.title}</h3>
                  <ul className="mt-2 space-y-2 text-sm text-muted">
                    {area.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              </Tilt>
            </li>
          );
        })}
      </ul>

      <div className="card reveal mt-4 p-5">
        <h3 className="text-lg font-bold">The release loop</h3>
        <ol className="mt-3 flex flex-wrap items-center gap-2">
          {deliveryLoop.map((step, i) => (
            <li key={step} className="flex items-center gap-2 font-mono text-xs">
              <span className="rounded-full border border-line bg-surface-2 px-3 py-2">{step}</span>
              {i < deliveryLoop.length - 1 && <ChevronRight aria-hidden className="size-4 text-accent" />}
            </li>
          ))}
        </ol>
      </div>
      <Milestone id="leadership" />
    </Section>
  );
}
