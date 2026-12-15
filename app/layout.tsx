import "./globals.css";
import "./cinema.css";
import "./story.css";
import "./film.css";
import "./universe.css";
import SignalPortal from "@/components/cinema/SignalPortal";
import "./fieldwork.css";
import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { clash, general, fraunces, jetbrains } from "./fonts";
import MotionRoot from "@/components/fx/MotionRoot";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Grain from "@/components/fx/Grain";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090c12" },
    { media: "(prefers-color-scheme: light)", color: "#f0efea" },
  ],
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://voidcu.com"),
  title: {
    default: "Saroj Prasad Mainali — Full-Stack Engineer & AI Builder",
    template: "%s · Saroj Prasad Mainali",
  },
  description:
    "Full-stack engineer and technical lead from Kathmandu, Nepal. 5+ years architecting SaaS platforms, AI systems, mobile apps, and production software. 200+ projects, 10+ client companies.",
  keywords: [
    "full-stack developer Nepal",
    "software engineer Kathmandu",
    "Next.js developer Nepal",
    "FastAPI developer",
    "TypeScript engineer",
    "AI ML engineer Nepal",
    "SaaS architect",
    "VoidCU",
    "Saroj Prasad Mainali",
    "Saroj Mainali developer",
    "Flutter developer Nepal",
    "Python developer Nepal",
    "freelance developer Nepal",
    "Neuron Nest",
    "Elytra Solutions",
    "AgrimAI",
    "AuctionMandu co-founder",
    "GenZ Link co-founder",
    "Kairos Technologies CTO",
    "Chitwan National Park AI",
  ],
  authors: [{ name: "Saroj Prasad Mainali", url: "https://voidcu.com" }],
  creator: "Saroj Prasad Mainali",
  publisher: "Saroj Prasad Mainali",
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://voidcu.com",
    siteName: "Saroj Prasad Mainali",
    title: "Saroj Prasad Mainali — Full-Stack Engineer & AI Builder",
    description:
      "Full-stack engineer from Kathmandu. 5+ years · 200+ projects · 10+ companies. Building SaaS, AI systems, and mobile apps that actually ship.",
    images: [
      {
        url: "/assets/art/saroj-editorial.webp",
        width: 1063,
        height: 1480,
        alt: "Saroj Prasad Mainali — Full-Stack Engineer from Kathmandu, Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saroj Prasad Mainali — Full-Stack Engineer & AI Builder",
    description:
      "Full-stack engineer from Kathmandu. Building SaaS, AI systems, and mobile apps that ship. 5+ years · 200+ projects.",
    images: ["/assets/art/saroj-editorial.webp"],
    creator: "@VoidCU",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  alternates: {
    canonical: "https://voidcu.com",
  },
  verification: {
    google: "",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://voidcu.com/#person",
    name: "Saroj Prasad Mainali",
    alternateName: ["VoidCU", "Saroj Mainali"],
    url: "https://voidcu.com",
    image: "https://voidcu.com/assets/art/saroj-editorial.webp",
    jobTitle: "Full-Stack Engineer & Technical Lead",
    description:
      "Full-stack engineer from Kathmandu, Nepal specializing in SaaS architecture, AI/ML systems, and mobile development.",
    worksFor: [
      { "@type": "Organization", name: "AgrimAI", url: "https://agrimai.com.np" },
      { "@type": "Organization", name: "Neuron Nest", url: "https://www.neuronnest.com" },
      { "@type": "Organization", name: "AuctionMandu", url: "https://auctionmandu.com" },
      { "@type": "Organization", name: "GenZ Link", url: "https://www.genzlinkapp.com" },
      { "@type": "Organization", name: "Kairos Technologies" },
      { "@type": "Organization", name: "Elytra Solutions", url: "https://elytrasolutions.com" },
      { "@type": "Organization", name: "KS Photography Station", url: "https://ksphotographystation.com" },
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Thapathali Campus, Tribhuvan University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "Nepal",
    },
    sameAs: [
      "https://github.com/VoidCU",
      "https://www.linkedin.com/in/saroj-prasad-mainali",
      "https://leetcode.com/VoidCU",
    ],
    knowsAbout: [
      "Full-Stack Development",
      "Machine Learning",
      "SaaS Architecture",
      "Next.js",
      "FastAPI",
      "TypeScript",
      "Python",
      "Docker",
      "Kubernetes",
      "Flutter",
      "React",
      "PostgreSQL",
      "TensorFlow",
      "PyTorch",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://voidcu.com/#website",
    url: "https://voidcu.com",
    name: "Saroj Prasad Mainali",
    description:
      "Portfolio and blog of Saroj Prasad Mainali, full-stack engineer from Kathmandu.",
    publisher: { "@id": "https://voidcu.com/#person" },
    inLanguage: "en-US",
  },
];

/**
 * Anti-FOUC theme bootstrap (contract §4) — runs before first paint.
 * Resolves theme = localStorage 'theme' ?? system preference, sets
 * data-theme on <html>, and defines window.__voidcuToggleTheme — the
 * SINGLE source of truth for the theme flip (called by ThemeToggle and
 * ExpeditionRadio).
 */
const themeScript = `(function(){var d=document.documentElement;var t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark'){t=s}}catch(e){}d.setAttribute('data-theme',t);window.__voidcuToggleTheme=function(){var c=d.getAttribute('data-theme')==='light'?'light':'dark';var n=c==='light'?'dark':'light';d.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}};})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${clash.variable} ${general.variable} ${fraunces.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Anti-flash: resolve + apply theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* No-JS: entrance animations SSR their hidden initial state — force
            every [data-anim] element visible so content never depends on
            hydration (stylesheet !important beats inline styles). */}
        <noscript>
          <style>{`[data-anim]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-bg text-ink font-sans antialiased">
        <MotionRoot>
          <SmoothScroll>{children}</SmoothScroll>
        <Grain />
        <SignalPortal />
        </MotionRoot>
      </body>
    </html>
  );
}
