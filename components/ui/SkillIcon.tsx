import {
  Blocks, Bug, Cloud, Cpu, Database, FlaskConical, Flame, Gauge, Globe, HardDrive, Infinity as InfinityIcon,
  Languages, Layers, type LucideIcon, Rocket, Shapes, Share2, Sparkles, TestTube2, Webhook, Workflow, Zap,
} from "lucide-react";
import {
  siAgora, siCocoapods, siDart, siFirebase, siFlutter, siGit, siGooglemaps, siGraphql, siIos, siJavascript,
  siJson, siKotlin, siLottiefiles, siOpenjdk, siReact, siSqlite, siSwift, siUml, siXcode, siXml, type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

const brand: Record<string, SimpleIcon> = {
  Flutter: siFlutter, Dart: siDart, Kotlin: siKotlin, Java: siOpenjdk, XML: siXml, Swift: siSwift, iOS: siIos,
  "React Native": siReact, JavaScript: siJavascript, GraphQL: siGraphql, Firebase: siFirebase, Firestore: siFirebase,
  JSON: siJson, SQLite: siSqlite, Git: siGit, Xcode: siXcode, CocoaPods: siCocoapods, UML: siUml, Agora: siAgora,
  Maps: siGooglemaps, Lottie: siLottiefiles,
};

// Concepts and tools without a brand mark get a clean line icon on an accent tile.
const line: Record<string, LucideIcon> = {
  "Flutter Web": Globe, "Clean Architecture": Layers, "Modular design": Blocks, BLoC: Workflow, Provider: Share2,
  GetX: Zap, SOLID: Shapes, OOP: Cpu, TDD: FlaskConical, "REST APIs": Webhook, AWS: Cloud, SQL: Database,
  sqflite: Database, "Shared Preferences": HardDrive, "CI/CD": InfinityIcon, "Release management": Rocket,
  "App optimization": Gauge, "Unit tests": TestTube2, "Widget tests": TestTube2, "Integration tests": TestTube2,
  Flare: Flame, Animation: Sparkles, Localization: Languages, Caching: Zap, Debugging: Bug,
};

const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

/** Home-screen style tile: brand mark on its brand colour, or a line icon on the accent gradient. Decorative. */
export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const base = cn("grid size-14 shrink-0 place-items-center rounded-[22%] border border-white/10 shadow-md", className);
  const si = brand[name];
  if (si) {
    return (
      <span aria-hidden className={base} style={{ background: `#${si.hex}`, boxShadow: `0 8px 20px -8px #${si.hex}99` }}>
        <svg viewBox="0 0 24 24" className="size-[55%]" fill={luminance(si.hex) > 0.55 ? "#111" : "#fff"}>
          <path d={si.path} />
        </svg>
      </span>
    );
  }
  const Icon = line[name] ?? Sparkles;
  return (
    <span aria-hidden className={cn(base, "text-on-accent")} style={{ background: "linear-gradient(145deg, color-mix(in srgb, var(--accent) 100%, #fff 12%), color-mix(in srgb, var(--accent) 70%, #000))" }}>
      <Icon className="size-[48%]" strokeWidth={1.8} />
    </span>
  );
}
