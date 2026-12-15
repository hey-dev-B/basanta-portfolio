import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Achievements } from "@/components/game/Achievements";
import { BottomNav } from "@/components/ui/BottomNav";
import { Header } from "@/components/ui/Header";
import { Providers } from "@/components/ui/Providers";
import { profile, seo } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s · ${profile.name}` },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", title: seo.title, description: seo.description, url: "/", siteName: profile.name },
  appleWebApp: { capable: true, title: profile.firstName, statusBarStyle: "black-translucent" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#07090d",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <Providers>
          <a href="#main" className="sr-only z-[70] rounded-xl bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
            Skip to content
          </a>
          <div aria-hidden className="aurora" />
          <Header />
          {children}
          <footer className="border-t border-line px-4 pb-28 pt-8 text-center text-sm text-muted lg:pb-8">
            © {new Date().getFullYear()} {profile.name}
          </footer>
          <BottomNav />
          <Achievements />
        </Providers>
      </body>
    </html>
  );
}
