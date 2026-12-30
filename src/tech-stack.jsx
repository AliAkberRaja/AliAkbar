import React from "react";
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
import { Reveal } from "./motion";
import { SectionHeading, DEEP, MIST } from "./ui";

const GROUPS = [
  {
    label: "Data & BI",
    tools: [
      { label: "Power BI", Icon: BarChart3 },
      { label: "Power Query", Icon: Workflow },
      { label: "SQL", Icon: Database },
      { label: "Excel", Icon: FileSpreadsheet },
      { label: "Python", Icon: SiPython },
      { label: "Oracle", Icon: Database },
    ],
  },
  {
    label: "Web & Backend",
    tools: [
      { label: "Laravel", Icon: SiLaravel },
      { label: "React", Icon: SiReact },
      { label: "Node.js", Icon: SiNodedotjs },
      { label: ".NET", Icon: SiDotnet },
      { label: "MySQL", Icon: SiMysql },
    ],
  },
  {
    label: "Mobile, Cloud & Workflow",
    tools: [
      { label: "Flutter", Icon: SiFlutter },
      { label: "Firebase", Icon: SiFirebase },
      { label: "Google Cloud", Icon: SiGooglecloud },
      { label: "Appian", Icon: SiAppian },
      { label: "Jira", Icon: SiJira },
    ],
  },
];

const HEADING = [{ t: "Technologies I build" }, { t: "with, day to day.", c: MIST }];

export default function TechStack() {
  return (
    <section id="stack" className="w-full py-24 md:py-36" style={{ background: DEEP }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="04" eyebrow="Toolbox" parts={HEADING} className="mb-12 md:mb-16" />

        <div>
          {GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-5 md:gap-10 py-8 md:py-10"
              style={{ borderTop: "1px solid var(--hairline)" }}
            >
              <Reveal className="label-caps text-[12px] md:pt-5" style={{ color: MIST }}>
                {group.label}
              </Reveal>

              <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
                {group.tools.map(({ label, Icon }, i) => (
                  <Reveal as="li" key={label} delay={i * 60}>
                    <div className="tool-chip">
                      <Icon size={22} className="tool-icon" aria-hidden="true" />
                      <span>{label}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
