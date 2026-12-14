import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VolumePlate from "@/components/fx/VolumePlate";
import { ImageLens } from "@/components/cinema/FilmMotion";
import { LineMask } from "@/components/fx/LineMask";
import { Reveal } from "@/components/fx/Reveal";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: { absolute: "Research — Saroj Mainali / VoidCU" },
  description:
    "Experiments in handwritten Devanagari recognition and separating overlapping voices. Research projects, methods and source code by Saroj Mainali.",
  alternates: { canonical: "https://voidcu.com/research" },
  openGraph: {
    title: "Research — Saroj Mainali / VoidCU",
    images: ["/assets/art/research-cover.webp"],
  },
};

const copy: Record<
  string,
  {
    id: string;
    field: string;
    art: string;
    alt: string;
    lead: string;
    question: string;
    approach: string;
    build: string;
    notes?: { href: string; label: string };
  }
> = {
  "Devanagari OCR": {
    id: "devanagari",
    field: "COMPUTER VISION",
    art: "research-devanagari",
    alt: "Handwritten Devanagari characters on grid paper beside a phone showing a drawn character",
    lead: "Recognising handwritten Devanagari characters.",
    question:
      "How can a model recognise a character when every person draws it a little differently?",
    approach:
      "A convolutional neural network for character recognition, paired with an Android application for drawing and prediction.",
    build:
      "Python and TensorFlow model work connected to a draw-and-predict mobile interface.",
    notes: { href: "/blog/building-devanagari-ocr", label: "Read the build notes" },
  },
  Perceparator: {
    id: "perceparator",
    field: "AUDIO & SEQUENCE MODELLING",
    art: "research-voices",
    alt: "Two microphones facing each other on a desk with headphones and an audio interface",
    lead: "Finding individual voices in a shared signal.",
    question:
      "How can a model separate two speakers when their voices overlap in one recording?",
    approach:
      "A transformer-based model trained on LibriMix, using sequence modelling to isolate audio sources.",
    build: "Dual-speaker audio separation implemented with Python and PyTorch.",
  },
};

const projects = profile.featuredProjects
  .filter((p) => p.status === "RESEARCH" && copy[p.name])
  .map((p) => ({ ...p, ...copy[p.name] }));

export default function ResearchPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-bg">
        <VolumePlate volume="VOL.12" title="RESEARCH" altitude="">
          <LineMask as="p" delay={0.2} className="font-voice text-epigraph text-dim">
            Teaching machines the things people do naturally: write a character, follow a voice.
          </LineMask>
        </VolumePlate>

        <div className="mx-auto w-full max-w-7xl px-6 py-14 md:py-20">
          <nav
            aria-label="Research projects"
            className="flex flex-wrap items-center gap-x-10 gap-y-3 border-y border-line-2 py-5"
          >
            <span className="label numeric">{String(projects.length).padStart(2, "0")} EXPERIMENTS</span>
            {projects.map((p, i) => (
              <a key={p.id} href={`#${p.id}`} className="label text-dim transition-colors hover:text-ink">
                0{i + 1} / {p.name} ↓
              </a>
            ))}
          </nav>

          {projects.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              className="grid scroll-mt-28 grid-cols-1 items-center gap-10 border-b border-line-2 py-16 md:py-24 lg:grid-cols-2 lg:gap-20"
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden border border-line-2">
                    <ImageLens
                      src={`/assets/art/${p.art}.webp`}
                      alt={p.alt}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                  <figcaption className="label numeric mt-3">
                    FIG. 0{i + 1} / {p.field}
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="label numeric mb-5">
                  EXPERIMENT 0{i + 1} / {p.field}
                </p>
                <h2 className="font-display text-4xl leading-[1.02] text-ink md:text-6xl">{p.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-dim md:text-xl">{p.lead}</p>
                <dl className="mt-8 divide-y divide-line-2 border-y border-line-2">
                  {[
                    ["The question", p.question],
                    ["The approach", p.approach],
                    ["The project", p.build],
                  ].map(([k, v]) => (
                    <div key={k} className="py-4">
                      <dt className="label mb-1.5">{k}</dt>
                      <dd className="text-sm leading-[1.7] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
                  {p.tech.map((t) => (
                    <li key={t} className="label border border-line-2 px-2.5 py-1.5">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-accent px-5 py-3 font-medium text-on-accent transition-opacity hover:opacity-85"
                    >
                      Explore source code ↗
                    </a>
                  )}
                  {p.notes && (
                    <Link href={p.notes.href} className="border-b border-line-2 py-2 text-ink hover:border-accent">
                      {p.notes.label} →
                    </Link>
                  )}
                </div>
              </Reveal>
            </article>
          ))}

          <Reveal>
            <section className="max-w-3xl pt-16 md:pt-24">
              <p className="label mb-5">THE WORK CONTINUES</p>
              <h2 className="font-display text-4xl leading-[1.02] text-ink md:text-6xl">
                A question is a good place to start.
              </h2>
              <p className="mt-5 text-dim">
                Interested in the research, an implementation detail, or working together?
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href={`mailto:${profile.contacts.email}`}
                  className="bg-accent px-5 py-3 font-medium text-on-accent transition-opacity hover:opacity-85"
                >
                  Get in touch ↗
                </a>
                <Link href="/projects" className="border-b border-line-2 py-2 text-ink hover:border-accent">
                  All projects →
                </Link>
                <Link href="/inside" className="border-b border-line-2 py-2 text-ink hover:border-accent">
                  The motion story →
                </Link>
              </div>
            </section>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
