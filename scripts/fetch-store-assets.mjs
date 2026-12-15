/**
 * One-off helper: downloads each app's icon, up to 4 screenshots, store category and a dominant
 * colour from its public store listing. Writes public/apps/<id>/* and lib/app-assets.json.
 * Run: node scripts/fetch-store-assets.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const apps = {
  firmtech: { ios: "1598826712" },
  eyaatri: { ios: "6761366661" },
  "digital-yatra-affiliate": { ios: "6789073877" },
  "digital-yatra-partner": { ios: "6761405548" },
  trackon: { play: "com.itsoch.trackon" },
  dreemz: { play: "io.dreemz" },
  "aitc-homes": { ios: "6741099280" },
  "r-u-in": { ios: "6462698428" },
  "my-jwalaji": { ios: "6780861142" },
};
const UA = { "User-Agent": "Mozilla/5.0" };
const get = async (url, type) => {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return type === "json" ? res.json() : type === "text" ? res.text() : Buffer.from(await res.arrayBuffer());
};

const out = {};
for (const [id, src] of Object.entries(apps)) {
  let iconUrl, shots = [], category;
  if (src.ios) {
    const { results: [r] } = await get(`https://itunes.apple.com/lookup?id=${src.ios}&country=us`, "json");
    iconUrl = r.artworkUrl512;
    shots = r.screenshotUrls.slice(0, 4);
    category = r.primaryGenreName;
  } else {
    const html = await get(`https://play.google.com/store/apps/details?id=${src.play}&hl=en_US`, "text");
    // og:image is the app icon. Portrait screenshots (=w480-h960) are used when the listing has them.
    const icon = html.match(/og:image" content="(https:\/\/play-lh\.googleusercontent\.com\/[A-Za-z0-9_-]+)/)[1];
    iconUrl = `${icon}=s512`;
    const bases = [...new Set(html.match(/https:\/\/play-lh\.googleusercontent\.com\/[A-Za-z0-9_-]+(?==w480-h960)/g) ?? [])];
    shots = bases.filter((u) => u !== icon).map((u) => `${u}=w480-h960`).slice(0, 4);
    category = html.match(/"applicationCategory":"([A-Z_]+)"/)?.[1];
  }
  if (src.play) category = category?.toLowerCase().replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
  const dir = `public/apps/${id}`;
  await mkdir(dir, { recursive: true });
  const icon = sharp(await get(iconUrl));
  const { dominant } = await icon.clone().stats();
  await icon.resize(256, 256).webp({ quality: 88 }).toFile(`${dir}/icon.webp`);
  const screenshots = [];
  for (const [i, url] of shots.entries()) {
    const img = sharp(await get(url)).resize({ width: 420 });
    const info = await img.webp({ quality: 78 }).toFile(`${dir}/shot-${i + 1}.webp`);
    screenshots.push({ src: `/apps/${id}/shot-${i + 1}.webp`, width: info.width, height: info.height });
  }
  out[id] = { icon: `/apps/${id}/icon.webp`, color: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`, category, screenshots };
  console.log(id, category, screenshots.length, "shots", out[id].color);
}
await writeFile("lib/app-assets.json", JSON.stringify(out, null, 2) + "\n");
