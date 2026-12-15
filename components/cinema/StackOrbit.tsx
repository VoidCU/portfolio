"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { layers, orbitProducts } from "@/data/expertise";

/* Stack orbit — five rings of tools around one core (the voidcu orbit mark).
   Choosing a real product lights the exact tools it was built with and draws
   its path from the core through the stack. Auto-advances until the reader
   takes over; never moves under prefers-reduced-motion. */

const SIZE = 820;
const C = SIZE / 2;
const RADII = [118, 178, 238, 298, 358];
const CYCLE_MS = 4200;

type Node = { tool: string; layer: number; x: number; y: number; angle: number };

function buildNodes(): Node[] {
  return layers.flatMap((layer, li) =>
    layer.tools.map((tool, ti) => {
      const angle = -90 + li * 12 + ti * (360 / layer.tools.length);
      const rad = (angle * Math.PI) / 180;
      return {
        tool,
        layer: li,
        angle,
        x: +(C + RADII[li] * Math.cos(rad)).toFixed(2),
        y: +(C + RADII[li] * Math.sin(rad)).toFixed(2),
      };
    }),
  );
}

export default function StackOrbit({ paused = false }: { paused?: boolean }) {
  const nodes = useMemo(buildNodes, []);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const product = orbitProducts[active];
  const lit = useMemo(() => new Set(product.tools), [product]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || held || !inView) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % orbitProducts.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(id);
  }, [paused, held, inView]);

  const grouped = layers
    .map((l) => ({ label: l.label, tools: l.tools.filter((t) => lit.has(t)) }))
    .filter((g) => g.tools.length);

  return (
    <div ref={ref} className="stack-orbit">
      <div className="so-topline">
        <span>VOIDCU / STACK ORBIT</span>
        <span>EVERY PRODUCT, TRACED THROUGH THE STACK</span>
        <span>
          {String(active + 1).padStart(2, "0")}–
          {String(orbitProducts.length).padStart(2, "0")}
        </span>
      </div>
      <div className="so-layout">
        <figure className="so-figure">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={`${product.name} uses ${product.tools.join(", ")}`}
          >
            {RADII.map((r, i) => (
              <circle
                key={r}
                cx={C}
                cy={C}
                r={r}
                className={`so-ring ${grouped.some((g) => g.label === layers[i].label) ? "on" : ""}`}
              />
            ))}
            {nodes
              .filter((n) => lit.has(n.tool))
              .map((n) => (
                <line
                  key={`${product.name}-${n.tool}`}
                  x1={C}
                  y1={C}
                  x2={n.x}
                  y2={n.y}
                  className="so-spoke"
                />
              ))}
            <defs>
              {RADII.map((r, i) => {
                // mid-gap between this ring's nodes, nearest the upper left
                const base = -60 + i * 12;
                const a = base + 60 * Math.round((-135 - base) / 60);
                const p = (deg: number) => {
                  const t = (deg * Math.PI) / 180;
                  return `${(C + r * Math.cos(t)).toFixed(2)} ${(C + r * Math.sin(t)).toFixed(2)}`;
                };
                return (
                  <path key={r} id={`so-arc-${i}`} d={`M ${p(a - 28)} A ${r} ${r} 0 0 1 ${p(a + 28)}`} />
                );
              })}
            </defs>
            {layers.map((l, i) => (
              <text key={l.id} className="so-ring-label" dy={3.5}>
                <textPath href={`#so-arc-${i}`} startOffset="50%" textAnchor="middle">
                  {String(i + 1).padStart(2, "0")} {l.label.toUpperCase()}
                </textPath>
              </text>
            ))}
            {nodes.map((n) => {
              const on = lit.has(n.tool);
              const left = Math.cos((n.angle * Math.PI) / 180) < -0.2;
              const right = Math.cos((n.angle * Math.PI) / 180) > 0.2;
              const dx = left ? -12 : right ? 12 : 0;
              const dy = left || right ? 4 : Math.sin((n.angle * Math.PI) / 180) > 0 ? 22 : -14;
              return (
                <g key={n.tool} className={`so-node ${on ? "on" : ""}`}>
                  <circle cx={n.x} cy={n.y} r={on ? 6.5 : 4} />
                  <text
                    x={n.x + dx}
                    y={n.y + dy}
                    textAnchor={left ? "end" : right ? "start" : "middle"}
                  >
                    {n.tool}
                  </text>
                </g>
              );
            })}
            <g className="so-core" aria-hidden="true">
              <circle cx={C} cy={C} r={34} />
              <ellipse cx={C} cy={C} rx={52} ry={17} transform={`rotate(-35 ${C} ${C})`} />
              <circle cx={C + 42} cy={C - 30} r={5} className="so-moon" />
            </g>
          </svg>
          <figcaption className="so-legend">
            <span>
              <i className="dot on" /> USED IN {product.name.toUpperCase()}
            </span>
            <span>
              <i className="dot" /> IN THE TOOLKIT
            </span>
          </figcaption>
        </figure>
        <div
          className="so-side"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <div
            className="so-products"
            role="tablist"
            aria-label="Products"
            onKeyDown={(e) => {
              const n = orbitProducts.length;
              const next =
                e.key === "ArrowRight" || e.key === "ArrowDown"
                  ? (active + 1) % n
                  : e.key === "ArrowLeft" || e.key === "ArrowUp"
                    ? (active - 1 + n) % n
                    : e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? n - 1
                        : -1;
              if (next < 0) return;
              e.preventDefault();
              setActive(next);
              tabs.current[next]?.focus();
            }}
          >
            {orbitProducts.map((p, i) => (
              <button
                key={p.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`so-tab-${i}`}
                aria-selected={i === active}
                aria-controls="so-panel"
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "active" : ""}
                onClick={() => setActive(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {p.name}
              </button>
            ))}
          </div>
          <div className="so-detail" role="tabpanel" id="so-panel" aria-labelledby={`so-tab-${active}`} aria-live="polite">
            <span className="so-meta">{product.meta}</span>
            <h3>{product.name}</h3>
            <p>{product.desc}</p>
            <dl>
              {grouped.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>
                    {g.tools.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            {product.url ? (
              <a href={product.url} target="_blank" rel="noreferrer" className="cinema-text-link">
                Visit {product.name} ↗
              </a>
            ) : (
              <span className="so-private">PRIVATE SYSTEM / DEMO ON REQUEST</span>
            )}
          </div>
        </div>
      </div>
      <div className="so-footer">
        <span>5 LAYERS · 30 TOOLS · ONE BUILDER</span>
        <span>{held || paused ? "HELD — CHOOSE A PRODUCT" : "CYCLING THROUGH REAL WORK"}</span>
      </div>
    </div>
  );
}
