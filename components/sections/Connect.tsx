import { Milestone } from "@/components/game/Milestone";
import { Section } from "@/components/ui/Section";
import { profile } from "@/lib/data";
import { Avatar } from "@/components/ui/Avatar";
import { ContactActions } from "./ContactActions";
import { ContactForm } from "./ContactForm";

export function Connect() {
  const bubble = "w-fit max-w-[85%] rounded-3xl rounded-bl-md border border-line bg-surface-2 px-4 py-3";
  return (
    <Section id="connect">
      <div className="card overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line p-4">
          <Avatar size={44} />
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="text-sm text-muted">{profile.title}</p>
          </div>
        </div>
        <div className="space-y-3 p-4 sm:p-6">
          <p className={bubble}>Hi, I&apos;m {profile.firstName}. Building a mobile app or a mobile team? Send me a message.</p>
          <p className={`${bubble} break-all`}>{profile.email}</p>
          <ContactActions />
          <ContactForm />
        </div>
      </div>
      <Milestone id="connect" />
    </Section>
  );
}
