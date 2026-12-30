import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ParticleSphere from "./particle-sphere";
import { Reveal, RevealText, useScrollFrame, clamp } from "./motion";
import { ABYSS, PLATINUM, SILVER, AQUA, MIST } from "./ui";
import { ThemeToggle } from "./theme";

export const NAV_LINKS = [
  { label: "Services", to: "#services" },
  { label: "Work", to: "#work" },
  { label: "Process", to: "#process" },
  { label: "About", to: "#about" },
  { label: "Experience", to: "#experience" },
  { label: "Contact", to: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const progressRef = useRef(null);

  // Scroll progress bar + "has scrolled" state.
  useScrollFrame(() => {
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    }
    setScrolled(y > 24);
  });

  // Highlight the link for whichever section crosses the middle of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -54% 0px", threshold: 0 }
    );
    ["top", "problems", "stack", "faq", ...NAV_LINKS.map((l) => l.to.slice(1))].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`site-nav ${scrolled || menuOpen ? "is-scrolled" : ""}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between h-[72px]">
        <a href="#top" className="label-caps text-[13px]" style={{ color: PLATINUM }}>
          Ali&nbsp;Akbar
          <span style={{ color: SILVER }}> / A1</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className={`nav-link ${active === link.to.slice(1) ? "is-active" : ""}`}
              aria-current={active === link.to.slice(1) ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn-primary btn-sm">
            Start a Project
            <ArrowUpRight className="icon-arrow" size={14} strokeWidth={2.25} />
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
        <button
          type="button"
          className="p-2 -mr-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{ color: PLATINUM }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </div>

      <div className={`collapse-panel md:hidden ${menuOpen ? "open" : ""}`}>
        <div className="collapse-inner">
          <nav className="px-6 pt-2 pb-7 flex flex-col" aria-label="Mobile">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.to}
                href={link.to}
                onClick={() => setMenuOpen(false)}
                className="collapse-fade label-caps text-[13px] py-4"
                style={{
                  color: active === link.to.slice(1) ? PLATINUM : SILVER,
                  borderTop: "1px solid var(--hairline)",
                  transitionDelay: menuOpen ? `${80 + i * 40}ms` : "0ms",
                }}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary mt-4">
              Start a Project
              <ArrowUpRight className="icon-arrow" size={15} strokeWidth={2.25} />
            </a>
          </nav>
        </div>
      </div>

      <span ref={progressRef} className="nav-progress" aria-hidden="true" />
    </header>
  );
}

const HEADLINE = [
  { t: "I build the software and data systems" },
  { t: "that run your business.", c: AQUA },
];

export function Hero() {
  const [mode, setMode] = useState("sphere");

  return (
    <section id="top" className="relative w-full overflow-hidden" style={{ background: ABYSS }}>
      <div aria-hidden="true" className="hero-glow" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 min-h-[100svh] pt-[120px] pb-24 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
        <div>
          <Reveal className="eyebrow" delay={100}>
            <span className="status-dot" />
            Software Engineer · Data Engineering · BI
          </Reveal>

          <RevealText as="h1" className="h-hero mt-7" parts={HEADLINE} delay={200} stagger={55} />

          <Reveal as="p" className="body-lg mt-8 max-w-lg" delay={650}>
            Full-stack applications, data pipelines, dashboards, and mobile
            apps — designed, built, and delivered by one engineer who
            understands both the software and the data behind it.
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center gap-4" delay={780}>
            <a href="#contact" className="btn-primary">
              Start a Project
              <ArrowUpRight className="icon-arrow" size={15} strokeWidth={2.25} />
            </a>
            <a href="#work" className="btn-ghost">
              View My Work
            </a>
          </Reveal>

          <Reveal
            className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 label-caps text-[11px]"
            delay={900}
          >
            <span>Based in Dubai, UAE</span>
            <span aria-hidden="true" style={{ width: 1, height: 12, background: "rgb(var(--ink-rgb) / 0.18)" }} />
            <span>Open to freelance &amp; full-time</span>
          </Reveal>
        </div>

        <div className="relative w-full max-w-[420px] lg:max-w-[600px] mx-auto aspect-square">
          <ParticleSphere className="pointer-events-none absolute -inset-[10%]" onModeChange={setMode} />
          <div
            key={mode}
            className="mode-caption absolute left-0 right-0 -bottom-2 flex items-center justify-center gap-2 label-caps text-[11px]"
            style={{ color: MIST }}
            aria-hidden="true"
          >
            <span className="eyebrow-dot" style={{ background: AQUA }} />
            {mode === "sphere" ? "Scattered data" : "Clear answers"}
          </div>
        </div>
      </div>

      <a
        href="#problems"
        className="hidden lg:flex absolute z-10 left-1/2 -translate-x-1/2 bottom-7 flex-col items-center gap-3 label-caps text-[10px]"
        aria-label="Scroll to next section"
      >
        Scroll
        <span className="scroll-cue-line" />
      </a>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Full-Stack Applications",
  "Data Pipelines",
  "BI & Reporting",
  "Mobile Apps",
  "Workflow Automation",
  "API Integrations",
  "Cloud Deployment",
  "Data Modeling",
];

export function Marquee() {
  // Four copies, animated by half the track width, so the loop stays seamless
  // even on very wide screens.
  const set = (hidden, key) => (
    <div key={key} className="marquee-set" aria-hidden={hidden ? "true" : undefined}>
      {MARQUEE_ITEMS.map((item) => (
        <React.Fragment key={item}>
          <span className="label-caps text-[12px]" style={{ color: MIST }}>
            {item}
          </span>
          <span aria-hidden="true" className="eyebrow-dot" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="w-full py-5"
      style={{ background: ABYSS, borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)" }}
    >
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((i) => set(i > 0, i))}
        </div>
      </div>
    </div>
  );
}
