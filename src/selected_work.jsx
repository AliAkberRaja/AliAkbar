import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ShieldCheck } from "lucide-react";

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
    users:
      "Information security executives, specialists, analysts, testing/audit teams",
  },
];

export default function SelectedWork() {
  const [headRef, headIn] = useInView();
  const [openSlug, setOpenSlug] = useState(null);

  return (
    <section id="work" className="w-full py-24 md:py-32" style={{ background: DEEP, color: PLATINUM }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div ref={headRef} className={`fade-up ${headIn ? "in" : ""} max-w-2xl mb-14 md:mb-16`}>
          <div className="label-caps text-[12px] mb-5 flex items-center gap-2" style={{ color: SILVER }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
            Selected Work
          </div>
          <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
            Dashboards built for{" "}
            <span style={{ color: MIST }}>real business questions</span>.
          </h2>
          <p className="font-body mt-5 text-[1.02rem] leading-relaxed" style={{ color: SILVER }}>
            Professional projects delivered in enterprise environments,
            anonymized to remove company names and confidential data.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:gap-6">
          {PROJECTS.map((p, i) => {
            const isOpen = openSlug === p.slug;
            return (
              <ProjectCard
                key={p.slug}
                project={p}
                isOpen={isOpen}
                delay={`${0.05 + i * 0.08}s`}
                onToggle={() => setOpenSlug(isOpen ? null : p.slug)}
              />
            );
          })}
        </div>

        <div
          className={`fade-up ${headIn ? "in" : ""} mt-10 rounded-2xl p-7 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4`}
          style={{ border: "1px dashed rgba(237,255,254,0.18)", transitionDelay: "0.3s" }}
        >
          <div>
            <span className="label-caps text-[11px]" style={{ color: SILVER }}>
              Coming soon
            </span>
            <p className="font-body text-[0.95rem] mt-2" style={{ color: SILVER }}>
              Web application and mobile app case studies will be added here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, isOpen, delay, onToggle }) {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`card-surface fade-up ${inView ? "in" : ""} overflow-hidden`} style={{ transitionDelay: delay }}>
      <button
        onClick={onToggle}
        className="w-full text-left p-7 md:p-8 flex flex-col md:flex-row md:items-start gap-6 md:gap-10"
        aria-expanded={isOpen}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck size={14} strokeWidth={2.25} style={{ color: "#cbfffc" }} />
            <span className="label-caps text-[11px]" style={{ color: "#cbfffc" }}>
              Professional Project — Anonymized
            </span>
          </div>

          <h3 className="font-display text-[1.35rem] md:text-[1.5rem] font-medium mb-3">
            {project.title}
          </h3>
          <p className="font-body text-[0.98rem] leading-relaxed mb-5 max-w-2xl" style={{ color: SILVER }}>
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="tag-pill px-3 py-1.5 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 font-label text-[12px] font-medium" style={{ color: PLATINUM }}>
          {isOpen ? "Hide details" : "View case study"}
          <ChevronDown size={16} strokeWidth={2.25} className={`chevron ${isOpen ? "open" : ""}`} />
        </div>
      </button>

      <div className={`detail-panel ${isOpen ? "open" : ""}`}>
        <div className="detail-inner">
          <div
            className="px-7 md:px-8 pb-8 pt-2 grid grid-cols-1 md:grid-cols-2 gap-8"
            style={{ borderTop: "1px solid rgba(237,255,254,0.08)" }}
          >
            <div>
              <DetailLabel>Business Problem</DetailLabel>
              <p className="font-body text-[0.95rem] leading-relaxed mb-6" style={{ color: SILVER }}>
                {project.problem}
              </p>

              <DetailLabel>Solution</DetailLabel>
              <p className="font-body text-[0.95rem] leading-relaxed mb-6" style={{ color: SILVER }}>
                {project.solution}
              </p>

              <DetailLabel>Data Source</DetailLabel>
              <p className="font-body text-[0.95rem] leading-relaxed" style={{ color: SILVER }}>
                {project.dataSource}
              </p>
            </div>

            <div>
              <DetailLabel>Key Features</DetailLabel>
              <ul className="mb-6">
                {project.features.map((f) => (
                  <li key={f} className="font-body text-[0.95rem] leading-relaxed flex items-start gap-2 mb-1.5" style={{ color: SILVER }}>
                    <span style={{ color: "#cbfffc", marginTop: "2px" }}>—</span>
                    {f}
                  </li>
                ))}
              </ul>

              <DetailLabel>Business Value</DetailLabel>
              <p className="font-body text-[0.95rem] leading-relaxed mb-6" style={{ color: SILVER }}>
                {project.value}
              </p>

              <DetailLabel>Users</DetailLabel>
              <p className="font-body text-[0.95rem] leading-relaxed" style={{ color: SILVER }}>
                {project.users}
              </p>
            </div>
          </div>

          <div className="px-7 md:px-8 pb-7 flex items-center gap-2 font-label text-[11px]" style={{ color: SILVER }}>
            <ArrowUpRight size={13} strokeWidth={2.25} />
            Dashboard screenshots to be added
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailLabel({ children }) {
  return (
    <div className="label-caps text-[11px] mb-2" style={{ color: SILVER }}>
      {children}
    </div>
  );
}
