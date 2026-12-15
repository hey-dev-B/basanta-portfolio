/**
 * Builds the portrait, favicon, app icons and social preview crop from assets/portrait-source.webp.
 * Run: node scripts/make-brand-assets.mjs
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const src = "assets/portrait-source.webp";
const BG = "#07090d";

// Tight crop around the face for small icons: left, top, size (in source pixels).
const face = { left: 270, top: 60, width: 740, height: 740 };
const faceCrop = () => sharp(src).extract(face);

const rounded = (size, radius) =>
  Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`);

async function roundedIcon(size, path) {
  await faceCrop()
    .resize(size, size)
    .composite([{ input: rounded(size, Math.round(size * 0.22)), blend: "dest-in" }])
    .png()
    .toFile(path);
}

// Main portrait used on the page (square, 1200px).
await sharp(src).resize(1200, 1200).webp({ quality: 86 }).toFile("public/portrait.webp");

// Light-theme portrait (white background), shown instead of the dark one when the light theme is on.
await sharp("assets/portrait-light-source.png").resize(1200, 1200).webp({ quality: 86 }).toFile("public/portrait-light.webp");

// Favicons and PWA icons.
await roundedIcon(192, "app/icon.png");
await roundedIcon(192, "public/icons/icon-192.png");
await roundedIcon(512, "public/icons/icon-512.png");
await faceCrop().resize(180, 180).png().toFile("app/apple-icon.png"); // iOS applies its own mask

// Maskable icon: face in the safe zone on the brand background.
const inner = await faceCrop().resize(360, 360).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: BG } })
  .composite([{ input: inner, left: 76, top: 76 }])
  .png()
  .toFile("public/icons/maskable-512.png");

// favicon.ico: a 48px PNG wrapped in an ICO container.
const png = await faceCrop().resize(48, 48).ensureAlpha().png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(48, 6); header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
await writeFile("app/favicon.ico", Buffer.concat([header, png]));

// Social preview portrait (right side of the 1200x630 card).
await sharp(src).extract({ left: 90, top: 0, width: 1070, height: 1254 }).resize(520, 610, { fit: "cover", position: "top" }).jpeg({ quality: 85 }).toFile("public/og-portrait.jpg");
console.log("brand assets written");
