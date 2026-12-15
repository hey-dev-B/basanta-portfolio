import Image from "next/image";
import { cn, initials } from "@/lib/utils";

/** App icon: the store icon when provided, otherwise a monogram. Always decorative. */
export function AppIcon({ name, src, className, priority }: { name: string; src?: string; className?: string; priority?: boolean }) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={128}
        height={128}
        priority={priority}
        className={cn("size-14 shrink-0 rounded-[22%] border border-line object-cover shadow-md", className)}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn("grid size-14 shrink-0 place-items-center rounded-[22%] border border-line font-display text-lg font-bold text-accent shadow-md", className)}
      style={{ background: "linear-gradient(145deg, color-mix(in srgb, var(--accent) 22%, var(--surface)), var(--surface-2))" }}
    >
      {initials(name)}
    </span>
  );
}
