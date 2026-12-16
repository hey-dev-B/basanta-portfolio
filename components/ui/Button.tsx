import { cn } from "@/lib/utils";

export const buttonClass = (variant: "primary" | "ghost" = "primary", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-semibold transition-transform duration-300 ease-spring active:scale-95",
    variant === "primary" ? "btn-primary text-on-accent" : "border border-line bg-surface text-fg shadow-[var(--shadow-sm)]",
    className,
  );
