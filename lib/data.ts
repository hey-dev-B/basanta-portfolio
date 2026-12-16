/**
 * Every word of content on the site lives here. Edit this file, not the components.
 * Source: Basanta's CV. Optional fields that the CV does not cover are left out,
 * and the site hides whatever is missing.
 */

import assets from "./app-assets.json";

export type Platform = "Android" | "iOS" | "Web";

export interface Link {
  label: string;
  href: string;
  /** Set true for a link that no longer resolves. It is kept here but not shown. */
  unavailable?: boolean;
}

export interface Project {
  id: string;
  name: string;
  tagline?: string;
  description?: string;
  platforms?: Platform[];
  tech?: string[];
  links?: Link[];
  note?: string;
  // Fill these in to complete a case study. Each block appears once it has text.
  role?: string;
  problem?: string;
  solution?: string;
  result?: string;
  features?: string[];
  /** Paths under /public, e.g. "/apps/firmtech/icon.png" */
  icon?: string;
  screenshots?: { src: string; alt: string; width: number; height: number }[];
  /** Store category and dominant icon colour, filled in by scripts/fetch-store-assets.mjs */
  category?: string;
  color?: string;
}

export interface Role {
  id: string;
  title: string;
  company: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  note?: string;
  items: string[];
}

export interface LeadershipArea {
  id: "reviews" | "architecture" | "mentoring" | "delivery" | "productivity" | "team";
  title: string;
  points: string[];
}

/** When mobile work began. Years of experience across the site are counted from here, so they update by themselves. */
export const mobileSince = new Date("2018-12-01");
const now = new Date();
export const yearsOfExperience =
  now.getFullYear() - mobileSince.getFullYear() - (now.getMonth() < mobileSince.getMonth() ? 1 : 0);
export const experienceLabel = `${yearsOfExperience}+`;

export const profile = {
  name: "Basanta Sunuwar",
  firstName: "Basanta",
  title: "Lead Mobile Software Engineer",
  current: { title: "Principal Engineering Manager", company: "Metalogic Software", since: "Oct 2026" },
  valueStatement: "I build scalable, user-focused mobile apps and lead the team that ships them.",
  email: "dev.itsmebasn@gmail.com",
  cvPath: "/Basanta-Sunuwar-CV.pdf",
  photo: "/portrait.webp", // dark theme
  photoLight: "/portrait-light.webp", // light theme
  photoAlt: "Portrait of Basanta Sunuwar",
  cover: "/cover.svg", // developer-workspace banner on the phone preview's profile screen; swap for a photo such as /cover.jpg
  linkedin: "https://www.linkedin.com/in/basanta-sunuwar-531b7a1b2/",
  github: "" as string, // add your profile URL to show a GitHub button
  /** Total apps live on the App Store and Google Play. Only a few are featured on the site. */
  liveApps: "30+",
  quickFacts: [
    { value: experienceLabel, label: "years building apps" },
    { value: "4", label: "stacks: Flutter, Android, iOS, React Native" },
    { value: "2024", label: "leading mobile teams since" },
  ],
  about: [
    `I'm a hands-on mobile engineer with ${experienceLabel} years of experience across Flutter, Android, iOS and React Native. Flutter is my home ground: Clean Architecture, state management, testing and the full app lifecycle.`,
    "I also lead. I set up architecture and coding standards, mentor developers, form in-house teams and keep delivery predictable.",
  ],
  education: [
    { title: "BSc CSIT, Computer Science", place: "Godawari College, Itahari" },
    { title: "High School Diploma", place: "Vishwa Adarsha Higher Secondary School, Itahari" },
    { title: "SLC", place: "Shree Saraswoti Secondary School, Tehrathum" },
  ],
  languages: ["Nepali", "English", "Hindi"],
};

export const experience: Role[] = [
  {
    id: "metalogic-pem",
    title: "Principal Engineering Manager",
    company: "Metalogic Software",
    start: "Oct 2026",
    end: "Present",
    summary: "Running delivery from initiation to release and overseeing engineering performance.",
    highlights: [
      "Manage project execution from initiation to delivery, aligned with business objectives, technical requirements, timelines and quality standards.",
      "Lead planning, resource allocation, prioritization, progress tracking and risk management.",
      "Oversee team performance, workload distribution, technical reviews and continuous improvement.",
    ],
    tags: ["Delivery", "Planning", "Risk"],
  },
  {
    id: "metalogic-lead",
    title: "Lead Mobile Software Engineer",
    company: "Metalogic Software",
    start: "Jan 2026",
    end: "Oct 2026",
    summary: "Built an in-house mobile team and started a major in-house project from scratch.",
    highlights: [
      "Owned application architecture, development standards, code quality and end-to-end release management.",
      "Designed a scalable mobile architecture using Clean Architecture and modular development.",
      "Initiated a major in-house project from scratch: technical planning, implementation and deployment.",
      "Managed sprint planning, code reviews, CI/CD pipelines, app optimization and cross-functional work.",
      "Established an in-house mobile team through recruitment support, mentoring and performance guidance.",
    ],
    tags: ["Clean Architecture", "CI/CD", "Team building"],
  },
  {
    id: "aitc-lead",
    title: "Lead Mobile Software Engineer",
    company: "AITC International",
    start: "Aug 2024",
    end: "Jan 2026",
    summary: "Full ownership of architecture, development and releases for the mobile team.",
    highlights: [
      "Built a major in-house project from scratch and defined coding standards and deployment strategy.",
      "Trained and mentored team members and formed an in-house mobile team.",
      "Managed sprint planning, code reviews, performance evaluations and client interactions.",
      "Implemented modular, scalable Clean Architecture.",
      "Oversaw CI/CD pipelines, app optimization and release management.",
      "Collaborated with backend, UX/UI and product teams.",
    ],
    tags: ["Leadership", "Releases", "Mentoring"],
  },
  {
    id: "aitc-senior",
    title: "Senior Mobile Engineer",
    company: "AITC International",
    start: "Mar 2024",
    end: "Sep 2024",
    summary: "Shipped Flutter features and tightened testing and coding standards.",
    highlights: [
      "Developed Flutter apps with BLoC and GetX for maintainable features.",
      "Wrote unit and widget tests.",
      "Refined modular coding standards using TDD.",
      "Mentored engineers and joined client requirement discussions.",
    ],
    tags: ["Flutter", "BLoC", "TDD"],
  },
  {
    id: "coding-mountain",
    title: "Senior Software Engineer I",
    company: "Coding Mountain (YoungInnovations Pvt. Ltd.)",
    start: "Apr 2022",
    end: "Mar 2024",
    summary: "Set organization-wide coding standards and started knowledge sharing sessions.",
    highlights: [
      "Built apps with Flutter (BLoC and GetX) and Flutter Web.",
      "Integrated video calling with Agora and Firebase Authentication.",
      "Implemented Clean Architecture and set coding standards for the organization.",
      "Managed multiple projects independently, including team and project planning.",
      "Ran feasibility studies and requirement gathering.",
      "Initiated Knowledge Sharing Sessions and workshops.",
    ],
    tags: ["Flutter Web", "Agora", "Knowledge sharing"],
  },
  {
    id: "dryice",
    title: "Android/Flutter Developer (Mid-level)",
    company: "DryIce Solutions Pvt. Ltd.",
    start: "Aug 2021",
    end: "Apr 2022",
    summary: "BLoC apps with social logins, Apple Pay and REST APIs.",
    highlights: [
      "Developed Flutter apps with BLoC, social logins, Apple Pay and REST APIs.",
      "Implemented unit, widget and integration testing.",
      "Built animations with Lottie and Flare.",
      "Guided interns and managed features independently.",
    ],
    tags: ["Apple Pay", "Testing", "Lottie"],
  },
  {
    id: "bbrand",
    title: "Flutter Developer",
    company: "bBrand",
    start: "Aug 2019",
    end: "Aug 2021",
    summary: "Flutter apps with BLoC, Firebase and custom UI.",
    highlights: [
      "Developed apps with Flutter and BLoC state management.",
      "Implemented Firebase, social login, REST APIs and custom UI.",
      "Responsible for project design and unit testing.",
    ],
    tags: ["Flutter", "Firebase"],
  },
  {
    id: "aakash-hod",
    title: "IT Head of Department",
    company: "Aakash Institute",
    start: "Feb 2016",
    end: "May 2018",
    summary: "Led IT projects and coordinated teams for on-time delivery.",
    highlights: [
      "Led IT projects, analyzed performance data and optimized workflows.",
      "Coordinated teams to deliver projects on time.",
    ],
    tags: ["Coordination"],
  },
  {
    id: "aakash-teacher",
    title: "Teacher",
    company: "Aakash Institute",
    start: "May 2015",
    end: "Feb 2016",
    summary: "Taught classes before moving into IT leadership.",
    highlights: ["Delivered classes using new teaching strategies.", "Managed classroom behavior and student engagement."],
    tags: ["Teaching"],
  },
];

/** Shown as App Store style listings. Platforms come from the store links. */
const featuredBase: Project[] = [
  {
    id: "firmtech",
    name: "Firmtech",
    tagline: "Medical health monitoring",
    description: "Measures heartbeat, blood pressure and other vitals via the “Tech Ring”.",
    platforms: ["Android", "iOS"],
    tech: ["Flutter", "Dart", "BLoC", "GetX", "VelocityX", "AWS", "GraphQL"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.firmtech&hl=en_US" },
      { label: "App Store", href: "https://apps.apple.com/us/app/firmtech/id1598826712" },
    ],
  },
  {
    id: "trackon",
    name: "TrackOn GPS",
    platforms: ["Android"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.itsoch.trackon" }],
  },
  {
    id: "eyaatri",
    name: "eYaatri",
    platforms: ["Android", "iOS"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.eyaatri_app&hl=en_US" },
      { label: "App Store", href: "https://apps.apple.com/us/app/eyaatri/id6761366661" },
    ],
  },
  {
    id: "digital-yatra-affiliate",
    name: "Digital Yatra Affiliate",
    tagline: "Counter app",
    platforms: ["Android", "iOS"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.digitalyatraaffiliate.app&hl=en_US" },
      { label: "App Store", href: "https://apps.apple.com/us/app/digital-yatra-affiliate/id6789073877" },
    ],
  },
  {
    id: "digital-yatra-partner",
    name: "Digital Yatra Partner",
    tagline: "Organization and driver app",
    platforms: ["Android", "iOS"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.eYaatriOrgDriverApp&hl=en_US" },
      { label: "App Store", href: "https://apps.apple.com/us/app/digital-yatra-partner/id6761405548" },
    ],
  },
  {
    id: "dreemz",
    name: "Dreemz",
    platforms: ["Android"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=io.dreemz&hl=en_US" }],
  },
  {
    id: "aitc-homes",
    name: "AITC Homes",
    platforms: ["iOS"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/aitc-homes/id6741099280" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.aitchomes.aitc", unavailable: true },
      { label: "Guard on Google Play", href: "https://play.google.com/store/apps/details?id=com.aitc_homes_guard.aitc", unavailable: true },
    ],
  },
  {
    id: "r-u-in",
    name: "r u in?",
    platforms: ["iOS"],
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/r-u-in/id6462698428" }],
  },
  {
    id: "my-jwalaji",
    name: "My Jwalaji Loyalty",
    platforms: ["iOS"],
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/my-jwalaji-loyalty/id6780861142" }],
  },
];

type StoreAssets = Record<string, { icon: string; color: string; category?: string; screenshots: { src: string; width: number; height: number }[] }>;

const withAssets = (p: Project): Project => {
  const a = (assets as StoreAssets)[p.id];
  if (!a) return p;
  return {
    ...p,
    icon: a.icon,
    color: a.color,
    category: a.category,
    screenshots: a.screenshots.map((s, i) => ({ ...s, alt: `${p.name} screenshot ${i + 1}` })),
  };
};

export const featuredProjects = featuredBase.map(withAssets);

export const moreProjects: Project[] = [
  {
    id: "reed",
    name: "REED",
    tagline: "Government of Nepal · World Bank",
    description:
      "Rural Enterprise and Economic Development project led by the Ministry of Agriculture and Livestock Development (MoALD) with World Bank support. It strengthens rural market linkages, promotes entrepreneurship and creates jobs across key economic corridors.",
  },
  {
    id: "bpbb",
    name: "BPBB (Beti Padhau Beti Bachau)",
    tagline: "Sudurpashchim Province · Women's development",
    description:
      "Built for the Sudurpashchim Province Government as part of an international women's development programme, tracking the project's activities and overall progress.",
  },
  {
    id: "arm",
    name: "ARM (Annapurna Rural Municipality)",
    tagline: "Government · Local development",
    description: "Government app for Annapurna Rural Municipality to manage local development work and the municipality's internal resources.",
  },
  {
    id: "hrmis",
    name: "HRMIS",
    tagline: "Human Resource Management Information System",
    description:
      "A central platform for employee records, attendance, leave, payroll, recruitment and performance, replacing scattered spreadsheets and paper files.",
  },
  {
    id: "janakpurdham",
    name: "JanakpurDham App",
    tagline: "Civic alerts & city information",
    description: "Alert management, development updates and public information for Janakpur, in one app for residents.",
  },
  {
    id: "milaap",
    name: "Milaap",
    tagline: "Business idea matchmaking",
    description:
      "Swipe-style matching, like a dating app, for business: idea makers pitch their ideas and get matched with potential clients and investors.",
  },
  {
    id: "goodnight",
    name: "GoodNight",
    tagline: "Kids · Bedtime stories",
    description: "Bedtime stories and videos for young children, with a library of kids' and night-time stories.",
  },
  {
    id: "mbbf",
    name: "My Bed Bug Finder",
    description: "Detects bed bugs using a hardware wand and sends the results to the app.",
    tech: ["React Native"],
    note: "No longer listed on the App Store",
  },
  {
    id: "pickit",
    name: "PICK.it",
    description: "Photo sharing with paid albums, calling and payments.",
    tech: ["React Native"],
    note: "Available in Israel only",
  },
  {
    id: "lereveil",
    name: "Lereveil",
    description: "Shows product locations across Israel on maps.",
    tech: ["React Native", "Firebase"],
    note: "Available in Israel only",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    note: "Flutter is my primary stack. Good knowledge of Android; good knowledge of iOS and still learning.",
    items: ["Flutter", "Dart", "Flutter Web", "Kotlin", "Java", "XML", "Swift", "iOS", "React Native", "JavaScript"],
  },
  {
    id: "architecture",
    title: "Architecture & State",
    items: ["Clean Architecture", "Modular design", "BLoC", "Provider", "GetX", "SOLID", "OOP", "TDD"],
  },
  {
    id: "backend",
    title: "Backend, APIs & Data",
    note: "SQL at a basic level.",
    items: ["REST APIs", "GraphQL", "Firebase", "Firestore", "AWS", "JSON", "SQL", "SQLite", "sqflite", "Shared Preferences"],
  },
  {
    id: "devops",
    title: "DevOps & Release",
    items: ["CI/CD", "Release management", "App optimization", "Unit tests", "Widget tests", "Integration tests"],
  },
  {
    id: "tools",
    title: "Tools & Libraries",
    items: ["Git", "Xcode", "CocoaPods", "UML", "Agora", "Maps", "Lottie", "Flare", "Animation", "Localization", "Caching", "Debugging"],
  },
];

export const leadership: LeadershipArea[] = [
  {
    id: "architecture",
    title: "Architecture standards",
    points: [
      "Clean Architecture with modular, scalable structure.",
      "Coding standards defined for teams and, at Coding Mountain, the whole organization.",
    ],
  },
  {
    id: "reviews",
    title: "Code review and quality",
    points: ["Code reviews and technical reviews as part of the team's routine.", "Unit and widget testing, with TDD shaping modular standards."],
  },
  {
    id: "mentoring",
    title: "Mentoring",
    points: ["Trained and mentored developers and guided interns.", "Started Knowledge Sharing Sessions and workshops."],
  },
  {
    id: "team",
    title: "Building the team",
    points: ["Formed in-house mobile teams at AITC International and Metalogic Software.", "Recruitment support, performance guidance and evaluations."],
  },
  {
    id: "delivery",
    title: "Sprints and releases",
    points: ["Sprint planning, prioritization, progress tracking and risk management.", "CI/CD pipelines, deployment strategy and end-to-end release management."],
  },
  {
    id: "productivity",
    title: "Team productivity",
    points: ["Workload distribution and resource allocation.", "Continuous improvement initiatives to raise productivity and delivery efficiency."],
  },
];

export const deliveryLoop = ["Plan the sprint", "Build", "Review", "Test", "CI/CD", "Release"];

export const levels = [
  { id: "boot", label: "Boot Up", short: "Home", level: "Level 1" },
  { id: "career", label: "Career Journey", short: "Career", level: "Level 2" },
  { id: "apps", label: "Shipped Apps", short: "Apps", level: "Level 3" },
  { id: "arsenal", label: "Tech Arsenal", short: "Stack", level: "Level 4" },
  { id: "leadership", label: "Team Leadership", short: "Lead", level: "Level 5" },
  { id: "connect", label: "Let's Connect", short: "Connect", level: "Final Level" },
] as const;

export type LevelId = (typeof levels)[number]["id"];

export const achievements = {
  career: "Journey traced",
  apps: "Viewed all featured apps",
  leadership: "Met the lead",
  connect: "All levels complete",
  dev: "Developer mode unlocked",
} as const;

export type AchievementId = keyof typeof achievements;

export const seo = {
  title: "Basanta Sunuwar · Lead Mobile Software Engineer",
  description:
    `Basanta Sunuwar builds and ships Flutter, Android, iOS and React Native apps and leads the teams that do it. ${experienceLabel} years of mobile experience.`,
};
