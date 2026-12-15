"use client";
import { Check, Copy, Download, ExternalLink, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/Button";
import { profile } from "@/lib/data";
import { haptic } from "@/lib/haptics";

export function ContactActions() {
  const canShare = useSyncExternalStore(() => () => {}, () => typeof navigator.share === "function", () => false);
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy("done");
      haptic(10);
    } catch {
      setCopy("failed");
    }
    setTimeout(() => setCopy("idle"), 2500);
  }

  async function share() {
    try {
      await navigator.share({ title: profile.name, text: `${profile.name}, ${profile.title}`, url: window.location.origin });
    } catch {
      // Dismissing the share sheet is not an error.
    }
  }

  const chip = buttonClass("ghost", "rounded-full text-sm");

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={copyEmail} className={chip}>
        {copy === "done" ? <Check aria-hidden className="size-4 text-accent" /> : <Copy aria-hidden className="size-4" />}
        <span aria-live="polite">{copy === "done" ? "Email copied" : copy === "failed" ? "Copy failed" : "Copy email"}</span>
      </button>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={chip}>LinkedIn <ExternalLink aria-hidden className="size-4" /></a>
      {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" className={chip}>GitHub <ExternalLink aria-hidden className="size-4" /></a>}
      {canShare && (
        <button type="button" onClick={share} className={chip}>Share <Share2 aria-hidden className="size-4" /></button>
      )}
      <a href={profile.cvPath} download className={chip}>Download CV <Download aria-hidden className="size-4" /></a>
    </div>
  );
}
