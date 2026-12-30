import React, { useRef } from "react";
import { Reveal, CountUp, useInView, useScrollFrame, prefersReducedMotion, clamp } from "./motion";
import { SectionHeading, ABYSS, MIST } from "./ui";

// Two oversized lines that slide in from opposite sides and lock together as
// the banner scrolls into view. Driven by scroll position, so it reverses
// when scrolling back up and never leaves the text hidden.
function KineticBanner() {
  const wrapRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useScrollFrame(() => {
    const wrap = wrapRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!wrap || !top || !bottom || prefersReducedMotion()) return;

    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const progress = clamp((vh * 0.98 - rect.top) / (vh * 0.6));
    const eased = 1 - Math.pow(1 - progress, 3);
    const shift = (1 - eased) * 24;
    const opacity = clamp(progress * 1.6).toFixed(3);

    top.style.transform = `translate3d(${-shift}vw, 0, 0)`;
    bottom.style.transform = `translate3d(${shift}vw, 0, 0)`;
    top.style.opacity = opacity;
    bottom.style.opacity = opacity;
  });

  return (
    <div
      ref={wrapRef}
      className="w-full flex flex-col items-center overflow-hidden pt-20 md:pt-28 pb-16 md:pb-24"
      role="heading"
      aria-level={2}
      aria-label="Analysis before decision"
    >
      <div ref={topRef} className="kinetic-line" aria-hidden="true">
        Analysis
      </div>
      <div ref={bottomRef} className="kinetic-line" aria-hidden="true">
        Before Decision
      </div>
    </div>
  );
}

const STATS = [
  { to: 3, suffix: "+", label: "Years Experience" },
  { to: 4, suffix: "", label: "Industries Served" },
  { to: 6, suffix: "", label: "Certifications" },
  { to: 3, suffix: "", label: "Domains: Web · Mobile · BI" },
];

const HEADING = [
  { t: "Software engineering and business intelligence," },
  { t: "in one skill set.", c: MIST },
];

export default function About() {
  const [statsRef, statsIn] = useInView({ threshold: 0.3 });

  return (
    <section id="about" className="w-full pb-24 md:pb-32" style={{ background: ABYSS }}>
      <KineticBanner />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow="About" parts={HEADING} />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <Reveal as="p" className="body-lg" delay={100} style={{ color: MIST }}>
              I'm a Software Engineer and Certified Power BI Data Analyst
              based in Dubai, with over three years of experience designing
              and deploying web applications, mobile apps, and business
              intelligence solutions for organizations across HR, fintech,
              media, and healthcare.
            </Reveal>
            <Reveal as="p" className="body-lg" delay={180}>
              My work sits at the intersection of software and data: I build
              the systems that generate business data — HRM platforms,
              CRMs, operational tools — and the Power BI dashboards that
              turn that data into decisions. That combination means I can
              take a project from raw requirements through to a reporting
              layer leadership actually uses, without handing it off between
              specialists.
            </Reveal>
            <Reveal as="p" className="body-lg" delay={260}>
              Day to day, that spans full-stack development in Laravel,
              .NET, and Flutter; low-code workflow automation in Appian; and
              BI work built on Power BI, DAX, Power Query, and SQL across
              Oracle, Jira, and enterprise ERP data sources.
            </Reveal>
          </div>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-16 md:mt-24">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 90}>
              <div className="stat-value">
                <CountUp to={s.to} suffix={s.suffix} active={statsIn} />
              </div>
              <div className="label-caps text-[11px] mt-3 leading-snug" style={{ color: MIST }}>
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
