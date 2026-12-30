import React, { useRef } from "react";
import { Download, Github, Linkedin } from "lucide-react";
import { Reveal, CountUp, useInView, useScrollFrame, prefersReducedMotion, clamp } from "./motion";
import { SectionHeading, ABYSS, MIST } from "./ui";
import { LINKEDIN_URL, GITHUB_URL, cvUrl } from "./site";
import photo from "./assets/ali-akbar.jpg";

// Two oversized lines that slide in from opposite sides and lock together as
// the banner scrolls into view. Driven by scroll position, so it reverses
// when scrolling back up and never leaves the text hidden.
export function KineticBanner() {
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
  { to: 5, suffix: "+", label: "Enterprise Web Apps" },
  { to: 8, suffix: "+", label: "Mobile Apps Shipped" },
  { to: 4, suffix: "", label: "Industries Served" },
];

const HEADING = [{ t: "One engineer for the software" }, { t: "and the data behind it.", c: MIST }];

export default function About() {
  const [statsRef, statsIn] = useInView({ threshold: 0.3 });
  const cv = cvUrl();

  return (
    <section id="about" className="w-full py-24 md:py-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4">
            <div className="portrait">
              <img src={photo} alt="Portrait of Ali Akbar" width="720" height="720" loading="lazy" />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                <Linkedin size={15} strokeWidth={2} />
                LinkedIn
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                <Github size={15} strokeWidth={2} />
                GitHub
              </a>
              {cv && (
                <a href={cv} download className="btn-ghost btn-sm">
                  <Download size={15} strokeWidth={2} />
                  CV
                </a>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <SectionHeading index="05" eyebrow="About" parts={HEADING} />

            <div className="flex flex-col gap-5 mt-10 max-w-3xl">
              <Reveal as="p" className="body-lg" delay={100} style={{ color: MIST }}>
                I'm Ali Akbar, a Software Engineer based in Dubai with over
                three years of experience building web applications, mobile
                apps, data pipelines, and business intelligence solutions for
                organizations across HR, fintech, media, and healthcare.
              </Reveal>
              <Reveal as="p" className="body-lg" delay={180}>
                My work sits at the intersection of software and data: I build
                the systems that generate business data — HRM platforms,
                CRMs, operational tools — the pipelines that move and clean
                it, and the dashboards that turn it into decisions. That
                means I can take a project from raw requirements through to
                a reporting layer leadership actually uses, without handing
                it off between specialists.
              </Reveal>
              <Reveal as="p" className="body-lg" delay={260}>
                Day to day, that spans full-stack development in .NET,
                Laravel, React, and Flutter; data engineering with Microsoft
                Fabric, Python, and SQL; workflow automation in Appian; and
                reporting in Power BI across Oracle, Jira, and enterprise
                ERP data sources.
              </Reveal>
            </div>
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
