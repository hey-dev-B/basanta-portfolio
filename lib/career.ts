import { experience, type Role } from "./data";

export type Category = "Leadership" | "Engineering" | "Early career";
export interface CareerRole extends Role {
  duration: string;
  category: Category;
}

const parse = (s: string) => (s === "Present" ? new Date() : new Date(`1 ${s}`));

function duration(role: Role) {
  const a = parse(role.start);
  const b = parse(role.end);
  const total = Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth());
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

function category(role: Role): Category {
  if (role.company === "Aakash Institute") return "Early career";
  return /manager|lead/i.test(role.title) ? "Leadership" : "Engineering";
}

export const careerRoles: CareerRole[] = experience.map((r) => ({ ...r, duration: duration(r), category: category(r) }));

/** The mobile career ladder: distinct titles in order, each pointing at the role card it came from. */
export function careerLadder() {
  const mobile = [...careerRoles].reverse().filter((r) => r.company !== "Aakash Institute");
  const steps: { id: string; title: string; company: string; year: string; current: boolean }[] = [];
  for (const r of mobile) {
    if (steps.at(-1)?.title === r.title) continue;
    steps.push({ id: r.id, title: r.title.replace(/ \(.*\)/, ""), company: r.company.replace(/ \(.*/, "").replace(/ Pvt\.? Ltd\.?/, ""), year: r.start.slice(-4), current: r.end === "Present" });
  }
  return steps;
}
