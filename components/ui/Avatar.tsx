import { cn } from "@/lib/utils";
import { ThemedPhoto } from "./ThemedPhoto";

/** Round portrait with an accent ring that is always visible, plus a slowly turning highlight. */
export function Avatar({ size, alt = "", priority, ring = true, className }: { size: number; alt?: string; priority?: boolean; ring?: boolean; className?: string }) {
  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full", ring && "bg-accent p-[2px]", className)}
      style={{ width: size, height: size }}
    >
      {ring && <span aria-hidden className="avatar-ring absolute -inset-1/2" />}
      <ThemedPhoto
        alt={alt}
        width={size * 2}
        height={size * 2}
        sizes={`${size}px`}
        priority={priority}
        className="relative size-full rounded-full border-2 border-bg bg-surface object-cover object-[52%_22%]"
      />
    </span>
  );
}
