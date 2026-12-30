import React from "react";
import { BarChart3, Cloud, FileSpreadsheet, Database, Layers, Workflow } from "lucide-react";
import {
  SiPython,
  SiLaravel,
  SiFlutter,
  SiReact,
  SiNodedotjs,
  SiDotnet,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiRabbitmq,
  SiFirebase,
  SiTensorflow,
  SiOpencv,
  SiDocker,
  SiJira,
  SiGooglecloud,
  SiAppian,
} from "react-icons/si";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, MIST } from "./ui";

const GROUPS = [
  {
    label: "Data Engineering & BI",
    tools: [
      { label: "Power BI", Icon: BarChart3 },
      { label: "Microsoft Fabric", Icon: Layers },
      { label: "Power Query", Icon: Workflow },
      { label: "SQL", Icon: Database },
      { label: "Python", Icon: SiPython },
      { label: "Oracle", Icon: Database },
      { label: "Excel", Icon: FileSpreadsheet },
    ],
  },
  {
    label: "Web & Backend",
    tools: [
      { label: ".NET", Icon: SiDotnet },
      { label: "Laravel", Icon: SiLaravel },
      { label: "React", Icon: SiReact },
      { label: "Node.js", Icon: SiNodedotjs },
      { label: "PostgreSQL", Icon: SiPostgresql },
      { label: "MySQL", Icon: SiMysql },
      { label: "MongoDB", Icon: SiMongodb },
      { label: "Redis", Icon: SiRedis },
      { label: "RabbitMQ", Icon: SiRabbitmq },
    ],
  },
  {
    label: "Mobile & AI",
    tools: [
      { label: "Flutter", Icon: SiFlutter },
      { label: "Firebase", Icon: SiFirebase },
      { label: "TensorFlow", Icon: SiTensorflow },
      { label: "OpenCV", Icon: SiOpencv },
    ],
  },
  {
    label: "Cloud, DevOps & Workflow",
    tools: [
      { label: "Azure", Icon: Cloud },
      { label: "AWS", Icon: Cloud },
      { label: "Google Cloud", Icon: SiGooglecloud },
      { label: "Docker", Icon: SiDocker },
      { label: "Appian", Icon: SiAppian },
      { label: "Jira", Icon: SiJira },
    ],
  },
];

const HEADING = [{ t: "The tools I reach for," }, { t: "chosen to fit the problem.", c: MIST }];

export default function TechStack() {
  return (
    <section id="stack" className="w-full py-24 md:py-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="07" eyebrow="Toolbox" parts={HEADING} className="mb-12 md:mb-16" />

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

              <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-4">
                {group.tools.map(({ label, Icon }, i) => (
                  <Reveal as="li" key={label} delay={Math.min(i, 5) * 60}>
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
