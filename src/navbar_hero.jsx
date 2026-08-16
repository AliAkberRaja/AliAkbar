import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ParticleField from "./particle-field";

const ABYSS = "#012624";
const PLATINUM = "#ffffff";
const SILVER = "#bbc7c6";

const NAV_LINKS = [
  { label: "About", to: "#about" },
  { label: "Experience", to: "#experience" },
  { label: "Services", to: "#services" },
  { label: "Stack", to: "#stack" },
  { label: "Work", to: "#work" },
  { label: "Contact", to: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-30"
      style={{
        background: "rgba(1,38,36,0.82)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(237,255,254,0.08)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#top" className="font-label text-[13px]" style={{ color: PLATINUM }}>
          ALI&nbsp;AKBAR
          <span style={{ color: SILVER }}> / A1</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a key={link.to} href={link.to} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#contact" className="btn-primary">
            Start a Project
            <ArrowUpRight size={14} strokeWidth={2.25} />
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{ color: PLATINUM }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ borderTop: "1px solid rgba(237,255,254,0.08)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.to}
              href={link.to}
              onClick={() => setMenuOpen(false)}
              className="font-label text-[12.5px] pt-4"
              style={{ color: SILVER }}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary justify-center mt-1">
            Start a Project
            <ArrowUpRight size={15} strokeWidth={2.25} />
          </a>
        </div>
      )}
    </header>
  );
}

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="top"
      className="w-full relative overflow-hidden"
      style={{ background: ABYSS, color: PLATINUM }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 75% 20%, rgba(0,130,124,0.28), transparent 60%), radial-gradient(ellipse 40% 40% at 15% 80%, rgba(253,233,255,0.06), transparent 60%)",
        }}
      />

      <ParticleField className="pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-24 md:pb-32 grid md:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <div>
          <div
            className={`fade-up ${mounted ? "in" : ""} label-caps text-[12px] mb-6 flex items-center gap-2`}
            style={{ color: SILVER }}
          >
            <span
              style={{
                display: "inline-block",
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#00827c",
                boxShadow: "0 0 12px 2px rgba(0,130,124,0.8)",
              }}
            />
            Software Engineer · Data & BI Specialist
          </div>

          <h1
            className={`fade-up ${mounted ? "in" : ""} font-display text-[2.6rem] leading-[1.02] sm:text-[3.4rem] sm:leading-[1.0] md:text-[3.8rem] md:leading-[1.0] font-medium`}
            style={{ letterSpacing: "-0.03em" }}
          >
            Turning business data
            <br />
            into dashboards,
            <br />
            <span
              style={{
                backgroundImage: "var(--gradient-bioluminescent)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              software, and decisions.
            </span>
          </h1>

          <p
            className={`fade-up ${mounted ? "in" : ""} font-body mt-7 text-[1.05rem] leading-relaxed max-w-md`}
            style={{ color: SILVER, transitionDelay: "0.16s" }}
          >
            I build Power BI dashboards, automated reporting systems, web
            applications, and mobile apps for businesses that need clearer
            visibility and better tools — not another generic developer
            portfolio.
          </p>

          <div
            className={`fade-up ${mounted ? "in" : ""} mt-9 flex flex-wrap items-center gap-4`}
            style={{ transitionDelay: "0.24s" }}
          >
            <a href="#contact" className="btn-primary">
              Start a Project
              <ArrowUpRight size={15} strokeWidth={2.25} />
            </a>
            <a href="#work" className="btn-ghost">
              View My Work
            </a>
          </div>

          <div
            className={`fade-up ${mounted ? "in" : ""} mt-14 flex items-center gap-8 font-label text-[11px]`}
            style={{ color: SILVER, transitionDelay: "0.3s" }}
          >
            <span>Based in UAE</span>
            <span style={{ width: 1, height: 14, background: "rgba(237,255,254,0.15)" }} />
            <span>Power BI · SQL · Laravel · React · Flutter</span>
          </div>
        </div>

        <div
          className={`fade-up ${mounted ? "in" : ""} relative w-full aspect-[4/5] md:aspect-square`}
          style={{ transitionDelay: "0.2s" }}
        >
          <LedgerToChart mounted={mounted} />
        </div>
      </div>
    </section>
  );
}

const BAR_COUNT = 9;
const CATEGORY_LABELS = ["Revenue", "Users", "Signups", "Latency", "Errors", "Uptime", "Growth", "Quality", "Reach"];
const Y_AXIS_TICKS = [0, 20, 40, 60, 80, 100];

// Chart plot area — X and Y axes meet at (CHART_LEFT, BASELINE_Y), like a real column chart.
const CHART_LEFT = 66;
const CHART_RIGHT = 446;
const CHART_TOP = 64;
const BASELINE_Y = 372;
const PLOT_WIDTH = CHART_RIGHT - CHART_LEFT;
const SLOT = PLOT_WIDTH / BAR_COUNT;
const BAR_WIDTH = 22;
const MAX_BAR_HEIGHT = BASELINE_Y - CHART_TOP - 40;
const LINE_MAX_HEIGHT = MAX_BAR_HEIGHT * 0.8; // trend line peaks 20% lower than the bars

const COLOR_IDLE = "#bbc7c6";
const COLOR_UP = "#5be3b0";
const COLOR_DOWN = "#ff8a8a";
const COLOR_TREND = "#ffd166";

function barCenterX(i) {
  return CHART_LEFT + SLOT * (i + 0.5);
}

function randomFraction() {
  return 0.15 + Math.random() * 0.8;
}

// Small step from the current value rather than a full reroll, so category
// movement reads as a gradual drift instead of a jarring jump each tick.
function driftFraction(current) {
  const next = current + (Math.random() - 0.5) * 0.26;
  return Math.min(0.92, Math.max(0.12, next));
}

// Catmull-Rom -> cubic Bezier, so the trend line reads as a smooth wave
// instead of a jagged connect-the-dots polyline.
function wavePath(points) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function LedgerToChart({ mounted }) {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const markerRefs = useRef([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const [bars, setBars] = useState(() =>
    Array.from({ length: BAR_COUNT }, () => ({ frac: randomFraction(), pct: null, dir: "flat" }))
  );
  const [tick, setTick] = useState(0);
  const barsRef = useRef(bars);
  barsRef.current = bars;

  function onMouseMove(e) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 12, ry: (px - 0.5) * 14 });
    setGlow({ x: px * 100, y: py * 100, active: true });
  }

  function onMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
    setGlow((g) => ({ ...g, active: false }));
  }

  // Live ticker: categories keep nudging up/down for as long as the hero is mounted.
  useEffect(() => {
    if (!mounted) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setBars((prev) =>
        prev.map((b) => {
          const nextFrac = driftFraction(b.frac);
          const pct = ((nextFrac - b.frac) / b.frac) * 100;
          const dir = pct > 1 ? "up" : pct < -1 ? "down" : "flat";
          return { frac: nextFrac, pct, dir };
        })
      );
      setTick((t) => t + 1);
    }, 3800);

    return () => clearInterval(interval);
  }, [mounted]);

  // Trend line: runs its own animation loop so it eases toward the latest
  // values AND keeps a gentle continuous ripple, instead of snapping on each tick.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = Array.from({ length: BAR_COUNT }, () => BASELINE_Y);
    let raf;
    let t = 0;

    function frame() {
      t += reduceMotion ? 0 : 0.013;
      const points = [];
      for (let i = 0; i < BAR_COUNT; i++) {
        const targetY = BASELINE_Y - barsRef.current[i].frac * LINE_MAX_HEIGHT;
        current[i] += (targetY - current[i]) * 0.035;
        const wave = reduceMotion ? 0 : Math.sin(t * 1.6 + i * 0.7) * 3;
        const y = current[i] - 14 + wave;
        if (markerRefs.current[i]) markerRefs.current[i].setAttribute("cy", y.toFixed(1));
        points.push({ x: barCenterX(i), y });
      }
      if (pathRef.current) pathRef.current.setAttribute("d", wavePath(points));
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative w-full h-full"
      style={{ perspective: "1000px" }}
    >
      {/* idle floating accent dots around the card */}
      <span className="float-dot" style={{ top: "-10px", left: "10%", background: "#cbfffc" }} />
      <span className="float-dot" style={{ top: "14%", right: "-8px", background: "#fde9ff", animationDelay: "1.1s" }} />
      <span className="float-dot" style={{ bottom: "8%", left: "-10px", background: "#00827c", animationDelay: "2.2s" }} />
      <span className="float-dot" style={{ bottom: "-8px", right: "18%", background: "#cbfffc", animationDelay: "0.6s" }} />

      <div
        className="relative w-full h-full rounded-[18px] overflow-hidden"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
          transformStyle: "preserve-3d",
        }}
      >
        <svg
          viewBox="0 0 480 480"
          className="w-full h-full block"
          role="img"
          aria-label="Illustration of a live dashboard: category values ticking up and down with a trend line"
        >
          <rect x="0" y="0" width="480" height="480" fill="#003734" rx="18" />

          <text
            x={CHART_LEFT}
            y="34"
            fontFamily="Inter, sans-serif"
            fontSize="10"
            fontWeight="500"
            letterSpacing="1.4"
            fill="#bbc7c6"
          >
            LIVE PERFORMANCE
          </text>

          {/* reference gridlines, aligned to the 0–100 y-axis ticks */}
          {Y_AXIS_TICKS.filter((v) => v > 0).map((v) => (
            <line
              key={v}
              x1={CHART_LEFT}
              y1={BASELINE_Y - MAX_BAR_HEIGHT * (v / 100)}
              x2={CHART_RIGHT}
              y2={BASELINE_Y - MAX_BAR_HEIGHT * (v / 100)}
              stroke="rgba(237,255,254,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* intersecting X/Y axes */}
          <line x1={CHART_LEFT} y1={CHART_TOP - 8} x2={CHART_LEFT} y2={BASELINE_Y} stroke="rgba(237,255,254,0.35)" strokeWidth="1.5" />
          <line x1={CHART_LEFT} y1={BASELINE_Y} x2={CHART_RIGHT + 6} y2={BASELINE_Y} stroke="rgba(237,255,254,0.35)" strokeWidth="1.5" />

          {/* y-axis scale */}
          {Y_AXIS_TICKS.map((v) => (
            <text
              key={v}
              x={CHART_LEFT - 10}
              y={BASELINE_Y - MAX_BAR_HEIGHT * (v / 100) + 3}
              textAnchor="end"
              fontFamily="Inter, sans-serif"
              fontSize="9"
              fill="#bbc7c6"
            >
              {v}
            </text>
          ))}

          {CATEGORY_LABELS.map((label, i) => (
            <text
              key={label}
              x={barCenterX(i)}
              y={BASELINE_Y + 20}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="9"
              fill="#bbc7c6"
            >
              {label}
            </text>
          ))}

          {bars.map((b, i) => {
            const fill = b.dir === "up" ? COLOR_UP : b.dir === "down" ? COLOR_DOWN : COLOR_IDLE;
            return (
              <rect
                key={i}
                x={barCenterX(i) - BAR_WIDTH / 2}
                y={BASELINE_Y - MAX_BAR_HEIGHT}
                width={BAR_WIDTH}
                height={MAX_BAR_HEIGHT}
                fill={fill}
                rx="2"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "bottom",
                  transform: mounted ? `scaleY(${b.frac})` : "scaleY(0)",
                  transition: `transform 0.7s cubic-bezier(0.22,1,0.36,1) ${mounted ? 0.3 + i * 0.06 : 0}s, fill 0.5s ease`,
                }}
              />
            );
          })}

          {/* yellow trend line, driven by its own rAF loop for a continuous wave — drawn
              before the percentage labels so it never paints over them */}
          <g filter="url(#trendGlow)">
            <path ref={pathRef} d="" fill="none" stroke={COLOR_TREND} strokeWidth="2" strokeLinecap="round" />
            {Array.from({ length: BAR_COUNT }, (_, i) => (
              <circle
                key={i}
                ref={(el) => (markerRefs.current[i] = el)}
                cx={barCenterX(i)}
                cy={BASELINE_Y}
                r="3"
                fill={COLOR_TREND}
              />
            ))}
          </g>

          {bars.map((b, i) => {
            if (b.pct === null) return null;
            const color = b.dir === "up" ? COLOR_UP : b.dir === "down" ? COLOR_DOWN : "#bbc7c6";
            const text = `${b.pct >= 0 ? "+" : "−"}${Math.abs(b.pct).toFixed(0)}%`;
            return (
              <text
                key={`pct-${i}-${tick}`}
                className="pct-pop"
                x={barCenterX(i)}
                y={BASELINE_Y - b.frac * MAX_BAR_HEIGHT - 14}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
                fill={color}
              >
                {text}
              </text>
            );
          })}

          {/* scan line sweep */}
          <rect x="0" y="0" width="480" height="480" fill="url(#scanGradient)" className="scan-line" />
          <defs>
            <linearGradient id="scanGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(203,255,252,0)" />
              <stop offset="48%" stopColor="rgba(203,255,252,0.08)" />
              <stop offset="52%" stopColor="rgba(203,255,252,0.08)" />
              <stop offset="100%" stopColor="rgba(203,255,252,0)" />
            </linearGradient>
            <filter id="trendGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* trend legend */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "rgba(1,38,36,0.55)", border: "1px solid rgba(255,209,102,0.35)" }}
        >
          <span style={{ width: 12, height: 2, borderRadius: 2, background: COLOR_TREND }} />
          <span className="label-caps" style={{ fontSize: 9, color: COLOR_TREND }}>
            Trend
          </span>
        </div>

        {/* mouse-follow spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle 220px at ${glow.x}% ${glow.y}%, rgba(203,255,252,0.16), transparent 70%)`,
            opacity: glow.active ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
      </div>
    </div>
  );
}
