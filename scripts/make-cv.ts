/** Builds public/…CV.pdf from lib/data.ts. Needs Google Chrome or Chromium: `npm run cv`. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { experience, featuredProjects, moreProjects, profile, skillGroups } from "../lib/data.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const projects = [...featuredProjects, ...moreProjects];

const html = `<!doctype html><meta charset="utf-8"><title>${esc(profile.name)} CV</title>
<style>
  @page { size: A4; margin: 16mm }
  body { font: 10.5pt/1.45 system-ui, sans-serif; color: #111827 }
  h1 { margin: 0; font-size: 24pt } h2 { font-size: 12pt; border-bottom: 1px solid #0e7490; color: #0e7490; margin: 14pt 0 6pt }
  h3 { font-size: 10.5pt; margin: 8pt 0 0; break-after: avoid } p { margin: 3pt 0 } ul { margin: 3pt 0; padding-left: 14pt }
  a { color: #0e7490 }
</style>
<h1>${esc(profile.name)}</h1>
<p><b>${esc(profile.title)}</b> · ${esc(profile.current.title)} at ${esc(profile.current.company)} since ${profile.current.since}</p>
<p><a href="mailto:${profile.email}">${profile.email}</a> · <a href="${profile.linkedin}">LinkedIn</a></p>
<h2>Profile</h2>${profile.about.map((p) => `<p>${esc(p)}</p>`).join("")}
<h2>Skills</h2>${skillGroups.map((g) => `<p><b>${esc(g.title)}:</b> ${esc(g.items.join(", "))}${g.note ? ` <i>(${esc(g.note)})</i>` : ""}</p>`).join("")}
<h2>Experience</h2>${experience.map((r) => `<h3>${esc(r.title)}, ${esc(r.company)} · ${r.start} – ${r.end}</h3>${list(r.highlights)}`).join("")}
<h2>Projects</h2>${list(projects.filter((p) => p.description).map((p) => `${p.name}: ${p.description}${p.tech ? ` (${p.tech.join(", ")})` : ""}`))}
<p><b>Also:</b> ${esc(projects.filter((p) => !p.description).map((p) => p.name).join(", "))}</p>
<h2>Education</h2>${list(profile.education.map((e) => `${e.title}, ${e.place}`))}
<h2>Languages</h2><p>${esc(profile.languages.join(", "))}</p>`;

const dir = mkdtempSync(join(tmpdir(), "cv-"));
const source = join(dir, "cv.html");
writeFileSync(source, html);
execFileSync(process.env.CHROME_PATH || "google-chrome", [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${resolve("public" + profile.cvPath)}`,
  `file://${source}`,
]);
rmSync(dir, { recursive: true });
