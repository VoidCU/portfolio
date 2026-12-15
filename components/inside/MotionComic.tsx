"use client";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
const art = (panel: number): CSSProperties => ({
  backgroundPosition: `${(panel % 2) * 100}% ${panel < 2 ? 0 : 100}%`,
});
function useShot() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  return { ref, p };
}
function Artwork({ panel }: { panel: number }) {
  return <div className="mc-art" style={art(panel)} aria-hidden="true" />;
}
function Caption({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="mc-caption">
      <span>{label}</span>
      {children}
    </div>
  );
}
function Rain() {
  return (
    <div className="mc-rain" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${i * 4.8}%`,
            animationDelay: `${-i * 0.17}s`,
            animationDuration: `${0.65 + (i % 4) * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}
function WindowShot() {
  const { ref, p } = useShot();
  const [camera, setCamera] = useState({ zoom: 3.3, origin: "51% 49%" });
  useEffect(() => {
    const stage = ref.current?.querySelector(".mc-camera");
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // The aperture is measured in the illustration, not drawn over it.
      // Match the CSS image plane, then travel until its real jambs clear the viewport.
      const plane = Math.max(width, height * 0.75);
      setCamera({
        zoom:
          Math.max(width / (plane * 0.38), height / ((plane / 1.5) * 0.5)) *
          1.12,
        origin: `calc(50% + ${plane * 0.011}px) calc(50% - ${plane * 0.01}px)`,
      });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [ref]);
  const zoom = useTransform(
    p,
    [0, 0.16, 0.4, 0.73, 1],
    [1, 1, 1.45, camera.zoom, camera.zoom],
  );
  const exterior = useTransform(p, [0, 0.74, 0.87, 1], [1, 1, 0, 0]);
  const room = useTransform(p, [0, 0.73, 0.86, 1], [0, 0, 1, 1]);
  const title = useTransform(p, [0, 0.16, 0.31], [1, 1, 0]);
  const titleY = useTransform(p, [0, 0.32], [0, -100]);
  const caption = useTransform(p, [0, 0.85, 0.93, 1], [0, 0, 1, 1]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-window-shot"
      id="window"
      aria-label="The window, the beginning"
    >
      <div className="mc-camera">
        <motion.div
          className="mc-scene-layer"
          style={{
            scale: zoom,
            opacity: exterior,
            transformOrigin: camera.origin,
          }}
        >
          <div className="mc-house-atmosphere" aria-hidden="true" />
          <div
            className="mc-house-art"
            role="img"
            aria-label="An open carved wooden window in a Kathmandu house, with shutters, a masonry sill, and a laptop visible in the warm room inside"
          />
          <Rain />
        </motion.div>
        <motion.div className="mc-scene-layer" style={{ opacity: room }}>
          <Artwork panel={1} />
          <div className="mc-lamp-glow" />
        </motion.div>
        <div className="mc-vignette" />
        <motion.div
          className="mc-opening"
          style={{ opacity: title, y: titleY }}
        >
          <p className="mc-eyebrow">A SCROLL-DRIVEN STORY / SAROJ MAINALI</p>
          <h1>
            There was
            <br />a window.
            <br />
            <em>I opened it.</em>
          </h1>
          <p className="mc-intro">
            A small machine. A curious mind.
            <br />A whole world on the other side.
          </p>
          <div className="mc-scroll-cue">
            <i />
            SCROLL TO STEP INSIDE
          </div>
        </motion.div>
        <motion.div
          className="mc-caption-position"
          style={{ opacity: caption }}
        >
          <Caption label="01 / CLASS 5">
            <h2>
              A low-spec laptop.
              <br />
              An unlimited <em>what if.</em>
            </h2>
            <p>
              That’s where my story with computers began. In class 5, on a
              laptop that didn’t have much power. I wanted to see what it could
              do.
            </p>
          </Caption>
        </motion.div>
        <span className="mc-scene-label">KATHMANDU, NEPAL / THE BEGINNING</span>
      </div>
    </section>
  );
}
function LaptopShot() {
  const { ref, p } = useShot();
  const y = useTransform(p, [0, 1], ["0%", "-17%"]);
  const close = useTransform(p, [0, 0.35, 0.8, 1], [0, 0, 1, 1]);
  const scale = useTransform(p, [0, 1], [1, 1.5]);
  const screenScale = useTransform(p, [0, 0.35, 0.75, 1], [0.65, 1, 1.08, 2.1]);
  const screenY = useTransform(
    p,
    [0, 0.35, 0.75, 1],
    ["80%", "0%", "0%", "-80%"],
  );
  const screenOpacity = useTransform(
    p,
    [0, 0.15, 0.27, 0.82, 1],
    [0, 0, 1, 1, 0],
  );
  const captionOpacity = useTransform(
    p,
    [0, 0.13, 0.5, 0.7, 1],
    [1, 1, 1, 0, 0],
  );
  const handsY = useTransform(p, [0.4, 1], ["25%", "0%"]);
  const line1 = useTransform(p, [0.27, 0.35], [0, 1]);
  const line2 = useTransform(p, [0.36, 0.46], [0, 1]);
  const line3 = useTransform(p, [0.48, 0.58], [0, 1]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-laptop-shot"
      id="spark"
      aria-label="Inside the machine"
    >
      <div className="mc-camera">
        <motion.div className="mc-scene-layer" style={{ y, scale }}>
          <Artwork panel={1} />
        </motion.div>
        <motion.div
          className="mc-scene-layer"
          style={{ opacity: close, y: handsY }}
        >
          <Artwork panel={2} />
        </motion.div>
        <div className="mc-vignette" />
        <motion.div
          className="mc-small-caption"
          style={{ opacity: captionOpacity }}
        >
          <Caption label="02 / CURIOSITY BOOTS UP">
            <h2>
              The machine was slow.
              <br />
              <em>My mind wasn’t.</em>
            </h2>
            <p>
              Opening things. Trying things. Learning what happened when I
              changed something.
            </p>
          </Caption>
        </motion.div>
        <motion.div
          className="mc-terminal-window"
          style={{ scale: screenScale, y: screenY, opacity: screenOpacity }}
          aria-label="Animated illustrative computer window"
        >
          <div className="mc-window-bar">
            <span>● ● ●</span>
            <span>curiosity.exe</span>
            <span>↗</span>
          </div>
          <div className="mc-terminal-body">
            <span className="mc-terminal-meta">
              A SMALL MACHINE / A NEW WORLD
            </span>
            <motion.p style={{ opacity: line1 }}>
              what if I change this?
            </motion.p>
            <motion.p style={{ opacity: line2 }}>
              try. break. understand.
            </motion.p>
            <motion.p style={{ opacity: line3 }} className="mc-terminal-result">
              &gt; make something of my own<span className="mc-caret">_</span>
            </motion.p>
          </div>
        </motion.div>
        <motion.span className="mc-sound-word" style={{ opacity: close }}>
          TAP. TAP. TAP.
        </motion.span>
      </div>
    </section>
  );
}
const works = [
  {
    name: "Auctionmandu",
    tag: "01 / MARKETPLACES",
    text: "An idea becomes a place for people to trade.",
    url: "https://auctionmandu.com/",
    image: "/assets/projects/auctionmandu-web.webp",
  },
  {
    name: "Genzlink",
    tag: "02 / CONNECTIONS",
    text: "An idea becomes something you carry with you.",
    url: "https://www.genzlinkapp.com/",
    image: "/assets/projects/genzlink-app.webp",
  },
  {
    name: "Chitwan AI",
    tag: "03 / CONSERVATION",
    text: "An idea learns to recognise a tiger by its stripes.",
    url: "/projects",
    image: "/assets/art/project-chitwan.webp",
  },
  {
    name: "Nepal Football League",
    tag: "04 / THE GAME",
    text: "An idea puts a whole league in your pocket.",
    url: "https://nfl.com.np",
    image: "/assets/art/project-nfl.webp",
  },
  {
    name: "Amarnepal",
    tag: "05 / HOME",
    text: "An idea becomes a way to explore Nepal.",
    url: "https://amarnepal.com",
    image: "/assets/projects/amarnepal-web.webp",
  },
];
/* Window timing scales with the number of windows so the shot keeps its rhythm. */
const STEP = 0.8 / works.length;
const K = STEP / 0.26;
function FallingWindow({
  index,
  p,
}: {
  index: number;
  p: MotionValue<number>;
}) {
  const start = index * STEP;
  const y = useTransform(
    p,
    [start, start + 0.15 * K, start + 0.31 * K, start + 0.43 * K],
    ["120vh", "0vh", "-2vh", "-125vh"],
  );
  const rotate = useTransform(
    p,
    [start, start + 0.18 * K, start + 0.43 * K],
    [index % 2 ? 12 : -12, index % 2 ? -2 : 2, index % 2 ? -8 : 8],
  );
  const opacity = useTransform(
    p,
    [start, start + 0.08 * K, start + 0.34 * K, start + 0.43 * K],
    [0, 1, 1, 0],
  );
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    const next = v >= start + 0.08 * K && v <= start + 0.34 * K;
    setVisible((old) => (old === next ? old : next));
  });
  const w = works[index];
  return (
    <motion.article
      className={`mc-project-window project-${index}`}
      style={{ y, rotate, opacity }}
      inert={!visible}
      aria-hidden={!visible}
    >
      <div className="mc-window-bar">
        <span>● ● ●</span>
        <span>{w.tag}</span>
        <span>↗</span>
      </div>
      <div
        className="mc-project-image"
        style={{ backgroundImage: `url('${w.image}')` }}
        role="img"
        aria-label={`${w.name} product screenshot`}
      />
      <div className="mc-project-caption">
        <div>
          <h3>{w.name}</h3>
          <p>{w.text}</p>
        </div>
        <a
          href={w.url}
          target={w.url.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={`Visit ${w.name}`}
        >
          ↗
        </a>
      </div>
    </motion.article>
  );
}
function BuildShot() {
  const { ref, p } = useShot();
  const bgY = useTransform(p, [0, 1], ["0%", "-20%"]);
  const headingX = useTransform(p, [0, 1], ["0%", "-4%"]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-build-shot"
      id="build"
      aria-label="Ideas become real projects"
    >
      <div className="mc-camera">
        <motion.div className="mc-building-backdrop" style={{ y: bgY }}>
          <Artwork panel={2} />
        </motion.div>
        <div className="mc-build-shade" />
        <motion.div className="mc-build-heading" style={{ x: headingX }}>
          <p className="mc-eyebrow">03 / THE HABIT THAT STAYED</p>
          <h2>
            MAKE.
            <br />
            <em>BREAK.</em>
            <br />
            BUILD.
          </h2>
          <p>
            Eventually, experiments
            <br />
            became real things.
          </p>
        </motion.div>
        <div className="mc-falling-windows">
          {works.map((w, i) => (
            <FallingWindow key={w.name} index={i} p={p} />
          ))}
        </div>
        <span className="mc-scene-label">
          KEEP SCROLLING / IDEAS ARE COMING THROUGH
        </span>
      </div>
    </section>
  );
}
const ventures = [
  { name: "AuctionMandu", role: "CO-FOUNDER" },
  { name: "GenZ Link", role: "CO-FOUNDER" },
  { name: "Kairos Technologies", role: "CO-FOUNDER & CTO" },
  { name: "AgrimAI", role: "ENGINEERING TEAM" },
  { name: "Neuron Nest", role: "LEAD DEVELOPER" },
];
function VentureItem({
  name,
  role,
  index,
  p,
}: {
  name: string;
  role: string;
  index: number;
  p: MotionValue<number>;
}) {
  const opacity = useTransform(p, [0.3 + index * 0.07, 0.38 + index * 0.07], [0, 1]);
  const x = useTransform(p, [0.3 + index * 0.07, 0.38 + index * 0.07], [-24, 0]);
  return (
    <motion.li style={{ opacity, x }}>
      <span>{role}</span>
      {name}
    </motion.li>
  );
}
function FoundersShot() {
  const { ref, p } = useShot();
  const scale = useTransform(p, [0, 1], [1.16, 1]);
  const x = useTransform(p, [0, 1], ["3%", "-3%"]);
  const textOpacity = useTransform(p, [0.08, 0.28], [0, 1]);
  const textY = useTransform(p, [0.08, 0.32], [70, 0]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-founders-shot"
      id="founders"
      aria-label="Ideas become companies"
    >
      <div className="mc-camera">
        <motion.div className="mc-plate" style={{ scale, x }} aria-hidden="true">
          <div className="mc-plate-img" style={{ backgroundImage: "url('/assets/motion/studio.webp')" }} />
        </motion.div>
        <div className="mc-vignette" />
        <motion.div className="mc-founders-copy" style={{ opacity: textOpacity, y: textY }}>
          <p className="mc-eyebrow">04 / FROM PROJECTS TO COMPANIES</p>
          <h2>
            Some ideas
            <br />
            <em>needed a team.</em>
          </h2>
          <p>Late nights in Kathmandu turned into companies built with friends.</p>
          <ul className="mc-ventures">
            {ventures.map((v, i) => (
              <VentureItem key={v.name} index={i} p={p} {...v} />
            ))}
          </ul>
        </motion.div>
        <span className="mc-scene-label">KATHMANDU / THE STUDIO, LATE</span>
      </div>
    </section>
  );
}
function ChitwanShot() {
  const { ref, p } = useShot();
  const scale = useTransform(p, [0, 1], [1.22, 1.02]);
  const y = useTransform(p, [0, 1], ["4%", "-2%"]);
  const box = useTransform(p, [0.3, 0.42], [0, 1]);
  const boxScale = useTransform(p, [0.3, 0.42], [1.35, 1]);
  const textOpacity = useTransform(p, [0.42, 0.6], [0, 1]);
  const textY = useTransform(p, [0.42, 0.62], [60, 0]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-chitwan-shot"
      id="chitwan"
      aria-label="AI for Chitwan National Park"
    >
      <div className="mc-camera">
        <motion.div className="mc-plate" style={{ scale, y }}>
          <div
            className="mc-plate-img"
            style={{ backgroundImage: "url('/assets/motion/chitwan.webp')" }}
            role="img"
            aria-label="A tiger steps onto a moonlit forest trail in Chitwan while a camera trap on a tree watches"
          >
            <motion.div
              className="mc-detect"
              style={{ opacity: box, scale: boxScale }}
              aria-hidden="true"
            >
              <span>TIGER · STRIPE MATCH</span>
            </motion.div>
          </div>
        </motion.div>
        <div className="mc-vignette" />
        <motion.div className="mc-chitwan-copy" style={{ opacity: textOpacity, y: textY }}>
          <p className="mc-eyebrow">05 / CHITWAN NATIONAL PARK</p>
          <h2>
            Teaching cameras
            <br />
            <em>to know a tiger.</em>
          </h2>
          <p>
            At Kairos Technologies we build computer vision for the park: camera
            traps that recognise individual tigers by their stripes, and cameras
            that track vehicles and read number plates.
          </p>
        </motion.div>
        <span className="mc-scene-label">CHITWAN / KAIROS TECHNOLOGIES</span>
      </div>
    </section>
  );
}
function HorizonShot() {
  const { ref, p } = useShot();
  const y = useTransform(p, [0, 1], ["12%", "-5%"]);
  const scale = useTransform(p, [0, 1], [1.2, 1]);
  const textY = useTransform(p, [0, 0.65], [100, 0]);
  const opacity = useTransform(p, [0, 0.25, 0.7], [0.15, 1, 1]);
  return (
    <section
      ref={ref}
      className="mc-shot mc-horizon-shot"
      id="horizon"
      aria-label="The next window"
    >
      <div className="mc-camera">
        <motion.div className="mc-scene-layer" style={{ y, scale }}>
          <Artwork panel={3} />
        </motion.div>
        <div className="mc-vignette" />
        <div className="mc-birds" aria-hidden="true">
          <i>⌁</i>
          <i>⌁</i>
          <i>⌁</i>
        </div>
        <motion.div className="mc-ending" style={{ y: textY, opacity }}>
          <p className="mc-eyebrow">06 / STILL OPENING WINDOWS</p>
          <h2>
            Same curiosity.
            <br />
            <em>Bigger possibilities.</em>
          </h2>
          <p>
            I’m Saroj Prasad Mainali. Online, VoidCU.
            <br />
            From a low-spec laptop in class 5 to co-founding companies and
            building AI for Chitwan National Park. Still rooted in Nepal.
          </p>
          <a className="mc-contact" href="mailto:sarojprasadmainali@gmail.com">
            Let’s build what’s next <span>↗</span>
          </a>
          <div className="mc-end-links">
            <Link href="/projects">Explore the work ↗</Link>
            <a href="#window">Back to the beginning ↑</a>
          </div>
        </motion.div>
        <span className="mc-scene-label">THE STORY KEEPS GOING.</span>
      </div>
    </section>
  );
}
export default function MotionComic() {
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end end"],
  });
  const [progress, setProgress] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setProgress(Math.round(v * 100)),
  );
  useEffect(() => {
    const change = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset.visible = String(
          entry.isIntersecting,
        );
      }
    });
    root.current
      .querySelectorAll(".mc-shot")
      .forEach((shot) => observer.observe(shot));
    return () => observer.disconnect();
  }, []);
  return (
    <main
      ref={root}
      className={`motion-comic ${hidden ? "mc-tab-hidden" : ""}`}
      id="main-content"
    >
      <header className="mc-header">
        <Link href="/" className="mc-logo">
          VOIDCU<span> / INSIDE</span>
        </Link>
        <span className="mc-header-middle">A MOTION COMIC</span>
        <div>
          <Link href="/">Exit ↗</Link>
        </div>
      </header>
      <div className="mc-progress" aria-hidden="true">
        <motion.i style={{ scaleX: scrollYProgress }} />
      </div>
      <span className="mc-progress-label" aria-hidden="true">
        {String(progress).padStart(2, "0")}% / SCROLL
      </span>
      <WindowShot />
      <LaptopShot />
      <BuildShot />
      <FoundersShot />
      <ChitwanShot />
      <HorizonShot />
      <noscript>
        <style>{`.mc-shot{height:auto!important}.mc-camera{position:relative!important;min-height:100vh}.mc-caption-position,.mc-ending,.mc-small-caption,.mc-founders-copy,.mc-chitwan-copy{opacity:1!important;transform:none!important}.mc-window-frame,.mc-terminal-window,.mc-project-window{display:none!important}.mc-opening{opacity:1!important}.mc-caption-position{position:relative;margin-top:60vh}.mc-progress-label{display:none}`}</style>
        <p>
          My computer journey started in class 5 with a low-spec laptop.{" "}
          <a href="/projects">Explore my projects.</a>
        </p>
      </noscript>
    </main>
  );
}
