import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.title}`;

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/og-portrait.jpg"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#07090d", color: "#eef2f8" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 30px 0 80px" }}>
          <div style={{ width: 96, height: 8, background: "#22d3ee", marginBottom: 36, borderRadius: 4 }} />
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 38, color: "#22d3ee", marginTop: 18 }}>{profile.title}</div>
          <div style={{ fontSize: 28, color: "#98a2b3", marginTop: 32, lineHeight: 1.35 }}>{profile.valueStatement}</div>
        </div>
        <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={520} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
