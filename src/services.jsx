import React from "react";
import { ArrowUpRight, ArrowRight, BarChart3, Check, Globe, Smartphone, Workflow } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, DEEP, MIST, AQUA, LAVENDER } from "./ui";

const PIPELINE = ["Sources", "Ingest", "Clean", "Model"];

const SERVICES = [
  {
    icon: Globe,
    title: "Full-Stack Applications",
    description:
      "Web platforms, internal tools and admin systems built to run your operations: backend, APIs, database and a front end people actually enjoy using.",
    points: [
      "Custom business platforms: HRM, CRM, operations",
      "REST APIs and microservices",
      "Cloud deployment on Azure and AWS",
    ],
    tags: [".NET", "Laravel", "React", "Node.js", "PostgreSQL"],
  },
  {
    icon: Workflow,
    title: "Data Engineering & Pipelines",
    description:
      "Pipelines that pull data out of ERPs, CRMs, APIs and spreadsheets, then clean and model it so every report draws on the same trusted numbers.",
    points: [
      "Ingestion from ERP, CRM, APIs and Excel",
      "Cleaning, transformation and data modeling",
      "Scheduled refreshes that replace manual exports",
    ],
    tags: ["Microsoft Fabric", "Python", "SQL", "Power Query", "ETL"],
    pipeline: true,
  },
  {
    icon: BarChart3,
    title: "BI & Reporting",
    description:
      "Dashboards and automated reports that leadership checks every morning, with the KPIs defined together with the people who use them.",
    points: [
      "Executive and operational Power BI dashboards",
      "KPI definition with stakeholders",
      "Drill-down from summary to individual records",
    ],
    tags: ["Power BI", "DAX", "Data Modeling", "Oracle", "Jira"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps & Automation",
    description:
      "Cross-platform mobile apps connected to real backends, and low-code workflow automation for approvals, onboarding and support.",
    points: [
      "Flutter apps for iOS and Android",
      "Firebase and REST API integration",
      "Appian workflow automation",
    ],
    tags: ["Flutter", "Firebase", "Appian", "REST APIs"],
  },
];

const HEADING = [{ t: "Four ways I can" }, { t: "take work off your plate.", c: MIST }];

export default function Services() {
  return (
    <section id="services" className="w-full py-24 md:py-36" style={{ background: DEEP }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="02" eyebrow="Services" parts={HEADING} className="mb-12 md:mb-16">
          Hire me for one piece or for the whole chain, from the
          application that captures the data to the dashboard that
          explains it.
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} className="flex" delay={(i % 2) * 110}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const { icon: Icon, title, description, points, tags, pipeline } = service;

  return (
    <div className="card is-interactive spot w-full p-8 md:p-10 flex flex-col justify-between gap-10">
      <div>
        <div className="flex items-start justify-between mb-8">
          <span className="icon-tile" style={{ width: 48, height: 48 }}>
            <Icon size={22} strokeWidth={2} />
          </span>
          <a href="#work" className="arrow-btn follow-card" aria-label={`See ${title} projects`}>
            <ArrowUpRight size={16} strokeWidth={2.25} />
          </a>
        </div>

        <h3 className="h-card text-[1.5rem] md:text-[1.75rem]">{title}</h3>
        <p className="body-md mt-4 max-w-xl">{description}</p>

        {pipeline && (
          <div className="label-caps text-[11px] flex items-center gap-x-3 gap-y-2 flex-wrap mt-6">
            {PIPELINE.map((step, i) => (
              <React.Fragment key={step}>
                <span className="pipe-step" style={{ "--i": i }}>
                  {step}
                </span>
                <ArrowRight aria-hidden="true" size={12} style={{ color: "rgb(var(--ink-rgb) / 0.3)" }} />
              </React.Fragment>
            ))}
            <span style={{ color: LAVENDER }}>Decisions</span>
          </div>
        )}

        <ul className="flex flex-col gap-2.5 mt-7">
          {points.map((point) => (
            <li key={point} className="body-md flex items-start gap-3" style={{ color: MIST }}>
              <Check aria-hidden="true" size={15} strokeWidth={2.25} className="shrink-0 mt-1" style={{ color: AQUA }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
