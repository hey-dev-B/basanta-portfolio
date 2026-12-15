import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Link } from "./data";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const liveLinks = (links?: Link[]) => links?.filter((l) => !l.unavailable) ?? [];

export const initials = (name: string) =>
  name
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

export function scrollToId(id: string) {
  window.dispatchEvent(new CustomEvent("app:scroll", { detail: id }));
}
