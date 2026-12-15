"use client";
import { Command } from "cmdk";
import { Copy, Download, ExternalLink, Hash, SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import { levels, profile } from "@/lib/data";
import { scrollToId } from "@/lib/utils";

const item = "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 data-[selected=true]:bg-surface-2";

export default function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { resolvedTheme, setTheme } = useTheme();
  const run = (action: () => void) => () => {
    onOpenChange(false);
    // Let the dialog release scroll and focus first.
    requestAnimationFrame(action);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Quick search"
      overlayClassName="fixed inset-0 z-[60] bg-black/60"
      contentClassName="fixed inset-x-2 bottom-2 z-[61] mx-auto max-w-lg sm:bottom-auto sm:top-24"
      className="pop-in overflow-hidden rounded-3xl border border-line bg-surface"
    >
      <div aria-hidden className="mx-auto mt-2 h-1 w-10 rounded-full bg-line" />
      <Command.Input placeholder="Search sections and actions" className="h-14 w-full border-b border-line bg-transparent px-5 text-base outline-none placeholder:text-muted" />
      <Command.List className="max-h-[50dvh] overflow-y-auto p-2" data-lenis-prevent>
        <Command.Empty className="p-4 text-muted">Nothing found.</Command.Empty>
        <Command.Group heading="Go to" className="text-muted [&_[cmdk-item]]:text-fg">
          {levels.map((l) => (
            <Command.Item key={l.id} className={item} onSelect={run(() => scrollToId(l.id))}>
              <Hash aria-hidden className="size-4 text-accent" /> {l.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Actions" className="text-muted [&_[cmdk-item]]:text-fg">
          <Command.Item className={item} onSelect={run(() => void navigator.clipboard.writeText(profile.email))}>
            <Copy aria-hidden className="size-4 text-accent" /> Copy email address
          </Command.Item>
          <Command.Item className={item} onSelect={run(() => window.location.assign(profile.cvPath))}>
            <Download aria-hidden className="size-4 text-accent" /> Download CV
          </Command.Item>
          <Command.Item className={item} onSelect={run(() => window.open(profile.linkedin, "_blank", "noopener"))}>
            <ExternalLink aria-hidden className="size-4 text-accent" /> Open LinkedIn
          </Command.Item>
          <Command.Item className={item} onSelect={run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
            <SunMoon aria-hidden className="size-4 text-accent" /> Toggle theme
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
