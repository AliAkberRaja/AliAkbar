import React, { useEffect, useRef, useState } from "react";

const ABYSS = "#012624";
const PLATINUM = "#ffffff";
const SILVER = "#bbc7c6";
const MIST = "#edfffe";
const LAVENDER = "#fde9ff";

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

const STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "4", label: "Industries Served" },
  { value: "6", label: "Certifications" },
  { value: "3", label: "Domains: Web · Mobile · BI" },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="w-full py-24 md:py-32" style={{ background: ABYSS, color: PLATINUM }}>
      <div ref={ref} className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-10 items-start">
          <div className={`fade-up ${inView ? "in" : ""} md:col-span-5`}>
            <div className="label-caps text-[12px] mb-5 flex items-center gap-2" style={{ color: SILVER }}>
              <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
              About
            </div>
            <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.5rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
              Software engineering and business intelligence,{" "}
              <span style={{ color: MIST }}>in one skill set</span>.
            </h2>
          </div>

          <div className={`fade-up ${inView ? "in" : ""} md:col-span-7`} style={{ transitionDelay: "0.1s" }}>
            <p className="font-body text-[1.05rem] leading-relaxed mb-5" style={{ color: SILVER }}>
              I'm a Software Engineer and Certified Power BI Data Analyst
              based in Dubai, with over three years of experience designing
              and deploying web applications, mobile apps, and business
              intelligence solutions for organizations across HR, fintech,
              media, and healthcare.
            </p>
            <p className="font-body text-[1.05rem] leading-relaxed mb-5" style={{ color: SILVER }}>
              My work sits at the intersection of software and data: I build
              the systems that generate business data — HRM platforms,
              CRMs, operational tools — and the Power BI dashboards that
              turn that data into decisions. That combination means I can
              take a project from raw requirements through to a reporting
              layer leadership actually uses, without handing it off between
              specialists.
            </p>
            <p className="font-body text-[1.05rem] leading-relaxed mb-10" style={{ color: SILVER }}>
              Day to day, that spans full-stack development in Laravel,
              .NET, and Flutter; low-code workflow automation in Appian; and
              BI work built on Power BI, DAX, Power Query, and SQL across
              Oracle, Jira, and enterprise ERP data sources.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="card-surface p-5">
                  <div className="font-display text-[1.9rem] font-medium" style={{ color: LAVENDER, letterSpacing: "-0.02em" }}>
                    {s.value}
                  </div>
                  <div className="label-caps text-[10.5px] mt-1.5 leading-snug" style={{ color: MIST }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
