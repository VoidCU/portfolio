/* Stack orbit — the tools on each ring, and which real products use them.
   Product stacks come from the projects' own repositories; keep them factual. */

export type LayerId = "interface" | "services" | "intelligence" | "data" | "infra";

export const layers: { id: LayerId; label: string; tools: string[] }[] = [
  {
    id: "interface",
    label: "Interface",
    tools: ["Next.js", "React", "React Native", "Tailwind", "three.js", "Framer Motion"],
  },
  {
    id: "services",
    label: "Services",
    tools: ["NestJS", "FastAPI", "Django", "Fastify", "WebSockets", "Auth & RBAC"],
  },
  {
    id: "intelligence",
    label: "Intelligence",
    tools: ["PyTorch", "YOLO", "OpenVINO", "OpenCV", "Plate OCR", "Re-ID"],
  },
  {
    id: "data",
    label: "Data",
    tools: ["PostgreSQL", "Redis", "Prisma", "Drizzle", "S3", "Job queues"],
  },
  {
    id: "infra",
    label: "Infrastructure",
    tools: ["Docker", "GitHub Actions", "Vercel", "Railway", "Kubernetes", "AWS"],
  },
];

export const orbitProducts: {
  name: string;
  meta: string;
  desc: string;
  url: string | null;
  tools: string[];
}[] = [
  {
    name: "AuctionMandu",
    meta: "Co-founder · Web, API, mobile",
    desc: "Bank auctions on one map: scrapers collect notices, banks manage listings, buyers search and get alerts.",
    url: "https://auctionmandu.com",
    tools: ["Next.js", "React", "React Native", "Tailwind", "NestJS", "Auth & RBAC", "PostgreSQL", "Redis", "Prisma", "S3", "AWS", "GitHub Actions", "Railway"],
  },
  {
    name: "Chitwan Tiger & Vehicle AI",
    meta: "Kairos Technologies · Computer vision",
    desc: "Camera-trap tiger re-identification and real-time multi-camera vehicle and number-plate tracking.",
    url: null,
    tools: ["PyTorch", "YOLO", "OpenVINO", "OpenCV", "Plate OCR", "Re-ID", "FastAPI", "WebSockets"],
  },
  {
    name: "College ERP",
    meta: "Neuron Nest · Higher education, Sydney",
    desc: "Admissions to graduation: timetabling, results, finance, HR, forms and compliance, with Microsoft 365 sign-in.",
    url: null,
    tools: ["Django", "Next.js", "React", "Auth & RBAC", "PostgreSQL", "Prisma", "S3", "Vercel"],
  },
  {
    name: "NFL Fantasy",
    meta: "AgrimAI · Official fantasy game",
    desc: "Squads, transfers, chips and live scoring for the Nepal Football League, settled by background workers.",
    url: "https://nfl.com.np",
    tools: ["Next.js", "React", "Fastify", "Auth & RBAC", "PostgreSQL", "Redis", "Drizzle", "Job queues", "Docker"],
  },
  {
    name: "Check-in (Hajiri)",
    meta: "AgrimAI · Staff attendance",
    desc: "Bluetooth beacons and geofences decide presence on the phone; owners see branches, sessions and reports.",
    url: "https://track.voidcu.com",
    tools: ["React Native", "Next.js", "Auth & RBAC", "PostgreSQL", "Drizzle", "Docker", "GitHub Actions", "Railway"],
  },
  {
    name: "Neuron Nest SaaS",
    meta: "Lead Developer · Multi-tenant EdTech",
    desc: "LMS, CRM and finance modules on one multi-tenant platform with dynamic role-based access.",
    url: "https://www.neuronnest.com",
    tools: ["Next.js", "React", "FastAPI", "Auth & RBAC", "PostgreSQL", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    name: "Amarnepal",
    meta: "Civic data platform",
    desc: "Nepal's budgets, hydropower and economy made explorable with interactive comparisons and maps.",
    url: "https://amarnepal.com",
    tools: ["Next.js", "React", "Tailwind", "Framer Motion", "Vercel"],
  },
  {
    name: "AgenticView",
    meta: "Open source · Claude Code plugin",
    desc: "A 3D office where AI coding agents split work, hand it off and edit real project files.",
    url: "https://github.com/VoidCU/agenticView",
    tools: ["React", "three.js", "WebSockets", "GitHub Actions"],
  },
];
