import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BarChart3, Globe, Smartphone } from "lucide-react";

const ABYSS = "#012624";
const PLATINUM = "#ffffff";
const SILVER = "#bbc7c6";
const MIST = "#edfffe";

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const BI_TAGS = ["Power BI", "DAX", "Power Query", "SQL", "Data Modeling"];
const WEB_TAGS = ["Laravel", "React", "Node.js", "REST APIs"];
const MOBILE_TAGS = ["Flutter", "Firebase", "iOS", "Android"];

export default function Services() {
  const [headRef, headIn] = useInView();
  const [gridRef, gridIn] = useInView();

  return (
    <section id="services" className="w-full py-24 md:py-32" style={{ background: ABYSS, color: PLATINUM }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div ref={headRef} className={`fade-up ${headIn ? "in" : ""} max-w-2xl mb-14 md:mb-20`}>
          <div className="label-caps text-[12px] mb-5 flex items-center gap-2" style={{ color: SILVER }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
            Services
          </div>
          <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
            Three ways I help businesses{" "}
            <span style={{ color: MIST }}>move faster</span>.
          </h2>
          <p className="font-body mt-5 text-[1.02rem] leading-relaxed" style={{ color: SILVER }}>
            Data &amp; BI is the core of what I do — most engagements start
            with a reporting or visibility problem. Web and mobile
            development extend that into the tools businesses run on.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {/* BI — Surface Card, primary */}
          <div
            className={`card-surface fade-up ${gridIn ? "in" : ""} md:col-span-7 p-8 md:p-10 flex flex-col justify-between`}
            style={{ minHeight: "420px", transitionDelay: "0.05s" }}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div
                  className="flex items-center justify-center rounded-xl"
                  style={{ width: 52, height: 52, background: "var(--gradient-bioluminescent)", color: "#012624" }}
                >
                  <BarChart3 size={24} strokeWidth={2} />
                </div>
                <span
                  className="label-caps px-3 py-1 rounded-full text-[10.5px]"
                  style={{ background: "rgba(0,130,124,0.16)", color: "#cbfffc" }}
                >
                  Primary Service
                </span>
              </div>

              <h3 className="font-display text-[1.65rem] md:text-[1.85rem] font-medium mb-3">
                Data &amp; Business Intelligence
              </h3>
              <p className="font-body text-[1rem] leading-relaxed mb-5" style={{ color: SILVER }}>
                For businesses buried in spreadsheets and manual monthly
                reports. I turn scattered data into clean models, automated
                reporting, and dashboards leadership actually checks.
              </p>

              <div className="font-label text-[11px] flex items-center gap-2 flex-wrap mb-6" style={{ color: SILVER }}>
                <span>Raw Data</span>
                <ArrowSep />
                <span>Clean Data</span>
                <ArrowSep />
                <span>Data Model</span>
                <ArrowSep />
                <span>Dashboard</span>
                <ArrowSep />
                <span style={{ color: "#fde9ff" }}>Decisions</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-7">
                {BI_TAGS.map((t) => (
                  <span key={t} className="tag-pill px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              <a href="#work" className="link-row inline-flex items-center gap-2 font-label text-[12.5px] font-medium" style={{ color: PLATINUM }}>
                See BI dashboards
                <ArrowUpRight size={15} strokeWidth={2.25} />
              </a>
            </div>
          </div>

          {/* Web + Mobile — Feature Row Cards */}
          <div className="md:col-span-5 flex flex-col gap-5 md:gap-6">
            <FeatureRowCard
              inView={gridIn}
              delay="0.12s"
              icon={<Globe size={22} strokeWidth={2} />}
              title="Web Application Development"
              description="Business websites, admin dashboards, and database-backed applications built to run your operations, not just look good."
              tags={WEB_TAGS}
            />
            <FeatureRowCard
              inView={gridIn}
              delay="0.18s"
              icon={<Smartphone size={22} strokeWidth={2} />}
              title="Mobile Application Development"
              description="Cross-platform Flutter apps for businesses that need a mobile presence connected to real backends and data."
              tags={MOBILE_TAGS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowSep() {
  return <span style={{ color: "rgba(237,255,254,0.3)" }}>→</span>;
}

function FeatureRowCard({ inView, delay, icon, title, description, tags }) {
  return (
    <div
      className={`card-surface fade-up ${inView ? "in" : ""} p-7 md:p-8 flex-1 flex flex-col justify-between`}
      style={{ transitionDelay: delay }}
    >
      <div>
        <div className="flex items-start justify-between mb-6">
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 46, height: 46, background: "rgba(3,81,75,0.5)", color: PLATINUM }}
          >
            {icon}
          </div>
          <a href="#work" className="arrow-btn" aria-label={`See ${title} projects`}>
            <ArrowUpRight size={16} strokeWidth={2.25} />
          </a>
        </div>
        <h3 className="font-display text-[1.3rem] font-medium mb-2.5">{title}</h3>
        <p className="font-body text-[0.95rem] leading-relaxed mb-5" style={{ color: SILVER }}>
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="tag-pill px-2.5 py-1 rounded-full">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
