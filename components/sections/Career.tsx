import { Milestone } from "@/components/game/Milestone";
import { Section } from "@/components/ui/Section";
import { careerLadder, careerRoles } from "@/lib/career";
import { CareerTimeline } from "./CareerTimeline";

export function Career() {
  return (
    <Section id="career" intro="From Flutter developer to leading the team. Tap a step to jump to the role, or filter the timeline.">
      <CareerTimeline roles={careerRoles} ladder={careerLadder()} />
      <Milestone id="career" />
    </Section>
  );
}
