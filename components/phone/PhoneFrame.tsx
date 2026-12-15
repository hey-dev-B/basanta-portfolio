import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative aspect-[9/19] w-full rounded-[3rem] border border-line bg-surface-2 p-2.5 shadow-2xl", className)}>
      <span aria-hidden className="absolute -right-1 top-32 h-16 w-1 rounded-r bg-surface-2" />
      <span aria-hidden className="absolute -left-1 top-24 h-10 w-1 rounded-l bg-surface-2" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.4rem] border border-line bg-bg">
        <div aria-hidden className="flex h-10 shrink-0 items-center justify-between px-6 font-mono text-[11px]">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-px">
              {[4, 6, 8, 10].map((h) => <span key={h} className="w-0.5 bg-fg" style={{ height: h }} />)}
            </span>
            <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-fg p-px"><span className="block h-full w-3/4 bg-fg" /></span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
