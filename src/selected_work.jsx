import React, { useState } from "react";
import { Plus, ShieldCheck } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, MIST, AQUA } from "./ui";

const PROJECTS = [
  {
    slug: "procurement-po-analytics",
    title: "Procurement & Purchase Order Analytics",
    summary:
      "Enterprise procurement analytics providing visibility into purchase orders, approval stages, departmental activity and procurement lifecycle performance.",
    tags: ["Power BI", "DAX", "SQL", "Oracle", "Data Modeling"],
    problem:
      "Finance and Procurement teams lacked a centralized way to monitor requisitions and purchase orders throughout the procurement lifecycle — including where requests were delayed, why approvals were slow, which departments owned pending requests, and the current stage of individual orders.",
    solution:
      "A comprehensive Power BI procurement analytics solution connected directly to Oracle GRP, giving visibility into procurement volume, financial values, departmental activity, approval progress and the full purchase-order lifecycle, with drill-down into individual orders and categories.",
    dataSource: "Oracle GRP / Oracle Database — daily automated refresh",
    features: [
      "Purchase order volume and value analysis",
      "Purchase-order lifecycle analysis",
      "Department-level procurement analysis",
      "Approval-stage monitoring & process delay identification",
      "Purchase order drill-down",
      "Category-level and financial value analysis",
      "Executive KPI reporting",
    ],
    value:
      "Centralized visibility into the procurement lifecycle for Finance, Procurement and executives — helping identify bottlenecks, monitor approval progress and understand procurement activity across departments.",
    users: "Finance & Procurement teams, department managers, executives",
  },
  {
    slug: "it-ops-jira-analytics",
    title: "IT Operations & Jira Service Desk Analytics",
    summary:
      "End-to-end service desk analytics covering ticket performance, SLA compliance, agent productivity and team-level operational trends.",
    tags: ["Power BI", "DAX", "SQL", "Jira Integration", "Data Modeling"],
    problem:
      "IT management lacked a centralized view of service desk performance — unable to easily monitor ticket volumes, SLA compliance, agent performance and resolution rates, or see where SLA breaches were occurring across teams.",
    solution:
      "A comprehensive Power BI IT Operations solution connected directly to Jira data, providing an end-to-end view of service desk operations: ticket performance, SLA compliance, agent productivity, team comparisons, resolution metrics and operational trends.",
    dataSource: "Jira / Jira Service Desk — direct data connection",
    features: [
      "Open, closed and in-progress ticket analysis",
      "SLA compliance & breach analysis",
      "Agent performance and team comparison",
      "Resolution rate & average response/resolution time",
      "Issue-type and affected-service analysis",
      "Monthly performance trends",
      "Agent-level drill-down and executive KPI reporting",
    ],
    value:
      "A centralized operational view of IT service performance that helps identify SLA issues, compare teams and agents, and monitor service desk efficiency.",
    users: "Team managers, heads of department, stakeholders, executives",
  },
  {
    slug: "information-security-analytics",
    title: "Information Security Analytics",
    summary:
      "Unified security reporting layer consolidating incidents, detections, attack origins and blocked activity from multiple independent sources.",
    tags: ["Power BI", "DAX", "Power Query", "SQL", "Multi-Source Integration"],
    problem:
      "Security teams received information from multiple independent sources — security platforms, firewall reports and manually maintained Excel reports — making it difficult to obtain a unified view of incidents, detections, attack origins and defensive actions.",
    solution:
      "A centralized Information Security analytics dashboard consolidating data from multiple sources into a unified reporting layer, enabling stakeholders to analyze incidents, detections, attack origins, blocked activity and resolution status from one Power BI environment.",
    dataSource:
      "Microsoft Defender, EDR, SIEM, firewall reports, Excel-based reports — mix of live and periodic sources",
    features: [
      "Unified security incident monitoring",
      "Detection analysis: malware, phishing, spam",
      "Attack-origin analysis",
      "Firewall-blocked activity tracking",
      "Incident resolution analysis",
      "Security source comparison & trend analysis",
      "Executive security KPIs with drill-down",
    ],
    value:
      "A consolidated view of security activity across multiple data sources, helping stakeholders identify trends, investigate incidents and monitor security responses centrally.",
    users: "Information security executives, specialists, analysts, testing/audit teams",
  },
];

const HEADING = [{ t: "Dashboards built for" }, { t: "real business questions.", c: MIST }];

export default function SelectedWork() {
  const [openSlug, setOpenSlug] = useState(null);

  return (
    <section id="work" className="w-full py-24 md:py-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="05" eyebrow="Selected Work" parts={HEADING} className="mb-12 md:mb-16">
          Professional projects delivered in enterprise environments,
          anonymized to remove company names and confidential data.
        </SectionHeading>

        <div className="flex flex-col gap-5 md:gap-6">
          {PROJECTS.map((p, i) => {
            const isOpen = openSlug === p.slug;
            return (
              <Reveal key={p.slug} delay={i * 80}>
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

        <Reveal
          className="mt-6 p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-3 md:gap-8"
          style={{ border: "1px dashed rgba(237,255,254,0.18)", borderRadius: 16 }}
        >
          <span className="label-caps text-[11px] shrink-0" style={{ color: AQUA }}>
            Coming soon
          </span>
          <p className="body-md">Web application and mobile app case studies will be added here.</p>
        </Reveal>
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
          <span className="flex items-center gap-2 mb-4 label-caps text-[11px]">
            <ShieldCheck size={14} strokeWidth={2.25} style={{ color: AQUA }} />
            Professional Project — Anonymized
          </span>
          <span className="block h-card text-[1.5rem] md:text-[2rem]">{project.title}</span>
          <span className="block body-md mt-4 max-w-2xl">{project.summary}</span>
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
            <div className="flex flex-col gap-7">
              <Detail label="Business Problem">{project.problem}</Detail>
              <Detail label="Solution">{project.solution}</Detail>
              <Detail label="Data Source">{project.dataSource}</Detail>
            </div>

            <div className="flex flex-col gap-7">
              <div>
                <div className="label-caps text-[11px] mb-3" style={{ color: MIST }}>
                  Key Features
                </div>
                <ul className="flex flex-col gap-2">
                  {project.features.map((f) => (
                    <li key={f} className="body-md flex items-start gap-3">
                      <span aria-hidden="true" style={{ color: AQUA }}>
                        —
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Detail label="Business Value">{project.value}</Detail>
              <Detail label="Users">{project.users}</Detail>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Detail({ label, children }) {
  return (
    <div>
      <div className="label-caps text-[11px] mb-3" style={{ color: MIST }}>
        {label}
      </div>
      <p className="body-md">{children}</p>
    </div>
  );
}
