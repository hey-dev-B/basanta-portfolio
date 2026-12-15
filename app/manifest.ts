import type { MetadataRoute } from "next";
import { profile, seo } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.title,
    short_name: profile.firstName,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07090d",
    theme_color: "#07090d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Shipped apps", url: "/#apps" },
      { name: "Contact", url: "/#connect" },
    ],
  };
}
