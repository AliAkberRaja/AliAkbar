import React, { useEffect, useRef, useState } from "react";
import { BarChart3, FileSpreadsheet, Database, Workflow } from "lucide-react";
import {
  SiPython,
  SiLaravel,
  SiFlutter,
  SiReact,
  SiNodedotjs,
  SiDotnet,
  SiMysql,
  SiFirebase,
  SiJira,
  SiGooglecloud,
  SiAppian,
} from "react-icons/si";

const DEEP = "#011d1c";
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const TOOLS = [
  { label: "Power BI", Icon: BarChart3 },
  { label: "Excel", Icon: FileSpreadsheet },
  { label: "SQL", Icon: Database },
  { label: "Power Query", Icon: Workflow },
  { label: "Python", Icon: SiPython },
  { label: "Laravel", Icon: SiLaravel },
  { label: "Flutter", Icon: SiFlutter },
  { label: "React", Icon: SiReact },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: ".NET", Icon: SiDotnet },
  { label: "MySQL", Icon: SiMysql },
  { label: "Firebase", Icon: SiFirebase },
  { label: "Oracle", Icon: Database },
  { label: "Jira", Icon: SiJira },
  { label: "Appian", Icon: SiAppian },
  { label: "Google Cloud", Icon: SiGooglecloud },
];

export default function TechStack() {
  const [headRef, headIn] = useInView();

  return (
    <section id="stack" className="w-full py-24 md:py-32" style={{ background: DEEP, color: PLATINUM }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div ref={headRef} className={`fade-up ${headIn ? "in" : ""} max-w-2xl mb-14 md:mb-16`}>
          <div className="label-caps text-[12px] mb-5 flex items-center gap-2" style={{ color: SILVER }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
            Toolbox
          </div>
          <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
            Technologies I build{" "}
            <span style={{ color: MIST }}>with, day to day</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {TOOLS.map((tool, i) => (
            <ToolCard key={tool.label} tool={tool} delay={`${0.03 * i}s`} inView={headIn} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolCard({ tool, delay, inView }) {
  const { label, Icon } = tool;
  return (
    <div
      className={`card-surface tool-card fade-up ${inView ? "in" : ""} flex flex-col items-center justify-center gap-3 py-7 px-3 text-center`}
      style={{ transitionDelay: delay }}
    >
      <Icon size={28} className="tool-icon" style={{ color: MIST }} />
      <span className="label-caps text-[10px]" style={{ color: SILVER }}>
        {label}
      </span>
    </div>
  );
}
