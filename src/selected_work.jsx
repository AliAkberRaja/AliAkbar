import React, { useState } from "react";
import { Play, Plus } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, MIST, AQUA } from "./ui";
import { POWER_BI_EMBED_URL } from "./site";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "apps", label: "Applications" },
  { key: "data", label: "Data & BI" },
  { key: "mobile", label: "Mobile & AI" },
];

const CATEGORY_LABEL = {
  apps: "Application",
  data: "Data & BI",
  mobile: "Mobile & AI",
};

// Each project: summary card + optional headline metric + detail sections.
// A section has either `text` or a `list`.
const PROJECTS = [
  {
    slug: "yacht-management-platform",
    category: "apps",
    title: "Phoenix Yacht Management Platform",
    summary:
      "A complete end-to-end yacht management platform: backend services, web front end and the data pipelines behind its analytics.",
    tags: [".NET 8", "React", "PostgreSQL", "Azure", "Microsoft Fabric"],
    metric: { value: "End-to-end", label: "Backend, front end, cloud and data" },
    sections: [
      {
        label: "What I Built",
        list: [
          "Scalable backend microservices on .NET 8 and Entity Framework Core",
          "Optimized queries and a DTO-based service architecture",
          "React front end on a PostgreSQL database, hosted on Azure",
        ],
      },
      {
        label: "Data Layer",
        text: "Data ingestion, storage and transformation pipelines in Microsoft Fabric, enabling centralized data cleaning, modeling and analytics on top of the operational system.",
      },
    ],
  },
  {
    slug: "enterprise-hrm-system",
    category: "apps",
    title: "Enterprise HRM System",
    summary:
      "An HR platform that streamlined leave, payroll and onboarding, with workflow automation and live performance dashboards built in.",
    tags: ["Laravel", "MySQL", "AWS", "Appian", "Power BI"],
    metric: { value: "70%", label: "Reduction in HR workload" },
    sections: [
      {
        label: "What I Built",
        list: [
          "Leave, payroll and onboarding operations on Laravel and MySQL",
          "Appian BPM workflows for leave approval, onboarding and support tickets",
          "Integrated Power BI dashboards for real-time HR performance monitoring",
        ],
      },
      {
        label: "Result",
        text: "HR workload cut by 70%, manual processing time reduced by 60% through workflow automation, and manual HR analysis reduced by 50% by centralizing KPIs into interactive dashboards.",
      },
    ],
  },
  {
    slug: "comtrac-mailbox",
    category: "apps",
    title: "Comtrac Mailbox Solution",
    summary:
      "An enterprise shared-mailbox manager for hedge funds that routes incoming email to the right team automatically.",
    tags: ["Appian", "Gmail API", "Outlook API", "Workflow Automation"],
    metric: { value: "10K+", label: "Emails processed per day" },
    sections: [
      {
        label: "What I Built",
        text: "A shared mailbox manager on Appian, integrated with the Gmail and Outlook APIs, that processes more than 10,000 emails a day with smart routing.",
      },
    ],
  },
  {
    slug: "procurement-po-analytics",
    category: "data",
    title: "Procurement & Purchase Order Analytics",
    summary:
      "Enterprise procurement analytics providing visibility into purchase orders, approval stages, departmental activity and procurement lifecycle performance.",
    tags: ["Power BI", "DAX", "SQL", "Oracle", "Data Modeling"],
    anonymized: true,
    sections: [
      {
        label: "Business Problem",
        text: "Finance and Procurement teams lacked a centralized way to monitor requisitions and purchase orders throughout the procurement lifecycle — including where requests were delayed, why approvals were slow, which departments owned pending requests, and the current stage of individual orders.",
      },
      {
        label: "Solution",
        text: "A comprehensive Power BI procurement analytics solution connected directly to Oracle GRP, giving visibility into procurement volume, financial values, departmental activity, approval progress and the full purchase-order lifecycle, with drill-down into individual orders and categories.",
      },
      { label: "Data Source", text: "Oracle GRP / Oracle Database — daily automated refresh" },
      {
        label: "Key Features",
        list: [
          "Purchase order volume and value analysis",
          "Purchase-order lifecycle analysis",
          "Department-level procurement analysis",
          "Approval-stage monitoring & process delay identification",
          "Purchase order drill-down",
          "Category-level and financial value analysis",
          "Executive KPI reporting",
        ],
      },
      {
        label: "Business Value",
        text: "Centralized visibility into the procurement lifecycle for Finance, Procurement and executives — helping identify bottlenecks, monitor approval progress and understand procurement activity across departments.",
      },
      { label: "Users", text: "Finance & Procurement teams, department managers, executives" },
    ],
  },
  {
    slug: "it-ops-jira-analytics",
    category: "data",
    title: "IT Operations & Jira Service Desk Analytics",
    summary:
      "End-to-end service desk analytics covering ticket performance, SLA compliance, agent productivity and team-level operational trends.",
    tags: ["Power BI", "DAX", "SQL", "Jira Integration", "Data Modeling"],
    anonymized: true,
    sections: [
      {
        label: "Business Problem",
        text: "IT management lacked a centralized view of service desk performance — unable to easily monitor ticket volumes, SLA compliance, agent performance and resolution rates, or see where SLA breaches were occurring across teams.",
      },
      {
        label: "Solution",
        text: "A comprehensive Power BI IT Operations solution connected directly to Jira data, providing an end-to-end view of service desk operations: ticket performance, SLA compliance, agent productivity, team comparisons, resolution metrics and operational trends.",
      },
      { label: "Data Source", text: "Jira / Jira Service Desk — direct data connection" },
      {
        label: "Key Features",
        list: [
          "Open, closed and in-progress ticket analysis",
          "SLA compliance & breach analysis",
          "Agent performance and team comparison",
          "Resolution rate & average response/resolution time",
          "Issue-type and affected-service analysis",
          "Monthly performance trends",
          "Agent-level drill-down and executive KPI reporting",
        ],
      },
      {
        label: "Business Value",
        text: "A centralized operational view of IT service performance that helps identify SLA issues, compare teams and agents, and monitor service desk efficiency.",
      },
      { label: "Users", text: "Team managers, heads of department, stakeholders, executives" },
    ],
  },
  {
    slug: "information-security-analytics",
    category: "data",
    title: "Information Security Analytics",
    summary:
      "Unified security reporting layer consolidating incidents, detections, attack origins and blocked activity from multiple independent sources.",
    tags: ["Power BI", "DAX", "Power Query", "SQL", "Multi-Source Integration"],
    anonymized: true,
    sections: [
      {
        label: "Business Problem",
        text: "Security teams received information from multiple independent sources — security platforms, firewall reports and manually maintained Excel reports — making it difficult to obtain a unified view of incidents, detections, attack origins and defensive actions.",
      },
      {
        label: "Solution",
        text: "A centralized Information Security analytics dashboard consolidating data from multiple sources into a unified reporting layer, enabling stakeholders to analyze incidents, detections, attack origins, blocked activity and resolution status from one Power BI environment.",
      },
      {
        label: "Data Source",
        text: "Microsoft Defender, EDR, SIEM, firewall reports, Excel-based reports — mix of live and periodic sources",
      },
      {
        label: "Key Features",
        list: [
          "Unified security incident monitoring",
          "Detection analysis: malware, phishing, spam",
          "Attack-origin analysis",
          "Firewall-blocked activity tracking",
          "Incident resolution analysis",
          "Security source comparison & trend analysis",
          "Executive security KPIs with drill-down",
        ],
      },
      {
        label: "Business Value",
        text: "A consolidated view of security activity across multiple data sources, helping stakeholders identify trends, investigate incidents and monitor security responses centrally.",
      },
      { label: "Users", text: "Information security executives, specialists, analysts, testing/audit teams" },
    ],
  },
  {
    slug: "dermavision",
    category: "mobile",
    title: "DermaVision",
    summary:
      "An AI-powered mobile app for skin condition diagnosis, combining a Flutter front end with a computer-vision model.",
    tags: ["Flutter", "TensorFlow", "Python", "OpenCV", "AI/ML"],
    metric: { value: "92%", label: "Diagnosis accuracy · 1,000+ active users" },
    sections: [
      {
        label: "What I Built",
        text: "A Flutter mobile app backed by a computer-vision model built with TensorFlow, Python and OpenCV for skin condition diagnosis, reaching 92% accuracy and more than 1,000 active users.",
      },
    ],
  },
];

const HEADING = [{ t: "Real systems, built for" }, { t: "real business problems.", c: MIST }];

export default function SelectedWork() {
  const [filter, setFilter] = useState("all");
  const [openSlug, setOpenSlug] = useState(null);

  const visible = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="work" className="w-full py-24 md:py-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="03" eyebrow="Selected Work" parts={HEADING} className="mb-10 md:mb-12">
          Applications, data platforms and dashboards delivered in
          enterprise environments. Some are anonymized to protect company
          names and confidential data.
        </SectionHeading>

        <Reveal className="flex flex-wrap gap-2 mb-8 md:mb-10" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key);
                setOpenSlug(null);
              }}
              className={`filter-btn ${filter === f.key ? "is-active" : ""}`}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="flex flex-col gap-5 md:gap-6">
          {visible.map((p, i) => {
            const isOpen = openSlug === p.slug;
            return (
              <Reveal key={p.slug} delay={Math.min(i, 3) * 70}>
                <ProjectCard
                  project={p}
                  number={String(i + 1).padStart(2, "0")}
                  isOpen={isOpen}
                  onToggle={() => setOpenSlug(isOpen ? null : p.slug)}
                />
              </Reveal>
            );
          })}
        </div>

        <LiveDemo />
      </div>
    </section>
  );
}

function ProjectCard({ project, number, isOpen, onToggle }) {
  const panelId = `case-${project.slug}`;

  return (
    <article className="card is-interactive spot overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-7 md:p-10 grid grid-cols-1 md:grid-cols-[64px_1fr_auto] gap-5 md:gap-8 items-start"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="label-caps text-[13px] md:pt-2" style={{ color: AQUA }}>
          {number}
        </span>

        <span className="block">
          <span className="block mb-4 label-caps text-[11px]">
            {CATEGORY_LABEL[project.category]}
            {project.anonymized ? " · Anonymized" : ""}
          </span>
          <span className="block h-card text-[1.5rem] md:text-[2rem]">{project.title}</span>
          <span className="block body-md mt-4 max-w-2xl">{project.summary}</span>

          {project.metric && (
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mt-6">
              <span className="stat-value" style={{ fontSize: "2rem" }}>
                {project.metric.value}
              </span>
              <span className="label-caps text-[10.5px]" style={{ color: MIST }}>
                {project.metric.label}
              </span>
            </span>
          )}

          <span className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </span>
        </span>

        <span className="flex items-center gap-3 shrink-0 label-caps text-[11.5px]" style={{ color: MIST }}>
          {isOpen ? "Hide details" : "View case study"}
          <span className={`arrow-btn toggle-icon ${isOpen ? "open" : ""}`}>
            <Plus size={16} strokeWidth={2.25} />
          </span>
        </span>
      </button>

      <div id={panelId} className={`collapse-panel ${isOpen ? "open" : ""}`}>
        <div className="collapse-inner">
          <div
            className="collapse-fade mx-7 md:mx-10 py-8 md:py-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
            style={{ borderTop: "1px solid var(--hairline)" }}
          >
            {project.sections.map((section) => (
              <div key={section.label}>
                <div className="label-caps text-[11px] mb-3" style={{ color: MIST }}>
                  {section.label}
                </div>
                {section.list ? (
                  <ul className="flex flex-col gap-2">
                    {section.list.map((item) => (
                      <li key={item} className="body-md flex items-start gap-3">
                        <span aria-hidden="true" style={{ color: AQUA }}>
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="body-md">{section.text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

// The report is only loaded after a click, so the page stays fast and
// Microsoft's embed script never runs for visitors who don't ask for it.
function LiveDemo() {
  const [loaded, setLoaded] = useState(false);
  if (!POWER_BI_EMBED_URL) return null;

  return (
    <Reveal className="mt-16 md:mt-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <div className="eyebrow">
            <span className="status-dot" />
            Live Demo
          </div>
          <h3 className="h-card text-[1.5rem] md:text-[2rem] mt-4">Try a dashboard yourself.</h3>
        </div>
        <p className="body-md max-w-md">
          An interactive Power BI report. Click the charts and filters to
          explore it the way a client would.
        </p>
      </div>

      <div className="demo-frame">
        {loaded ? (
          <iframe title="Interactive Power BI demo report" src={POWER_BI_EMBED_URL} allowFullScreen loading="lazy" />
        ) : (
          <button type="button" className="demo-cover" onClick={() => setLoaded(true)}>
            <span className="demo-play">
              <Play size={22} strokeWidth={2} />
            </span>
            <span className="label-caps text-[12px]" style={{ color: MIST }}>
              Load interactive report
            </span>
          </button>
        )}
      </div>
    </Reveal>
  );
}
