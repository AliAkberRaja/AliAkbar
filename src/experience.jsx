import React, { useRef } from "react";
import { GraduationCap, Award, ArrowUpRight } from "lucide-react";
import { Reveal, useScrollFrame, prefersReducedMotion, clamp } from "./motion";
import { SectionHeading, DEEP, SILVER, MIST, AQUA } from "./ui";
import { POWER_BI_CERT_URL } from "./site";

const ROLES = [
  {
    company: "Dubai Media (Inc.)",
    title: "Data Analyst (Business Intelligence Developer)",
    period: "April 2026 — Present",
    current: true,
    bullets: [
      "Design, develop and maintain interactive Power BI dashboards and reports aligned with business requirements.",
      "Translate business needs into data models, KPIs and visualizations, handling ETL from databases, APIs, CRM, ERP and Excel sources.",
      "Build and optimize data models using DAX and Power Query, following BI modeling best practices.",
      "Automate recurring reports and streamline data workflows to reduce manual reporting effort.",
    ],
  },
  {
    company: "IDC Technologies",
    title: "Software Developer (Data Analyst)",
    period: "July 2025 — March 2026",
    current: false,
    bullets: [
      "Delivered interactive Power BI dashboards supporting executive and operational decision-making.",
      "Built BI solutions across Budgeting, Contracts, Procurement, Channels, Freelancers, Requisitions and Purchase Orders.",
      "Developed Odoo CRM dashboards consolidating data across CRM modules into unified sales and customer insights.",
      "Extracted and transformed large-scale data from Oracle ERP systems with Power Query, DAX and Python, ensuring data quality and consistency.",
      "Designed and delivered an end-to-end yacht management system for Phoenix Yacht Management, with backend microservices on .NET 8, EF Core and Azure, and data pipelines via Microsoft Fabric.",
    ],
  },
  {
    company: "Allure Digital",
    title: "Software Engineer (Full Stack / Appian Developer)",
    period: "Dec 2023 — July 2025",
    current: false,
    bullets: [
      "Architected and developed 5+ enterprise web applications using Laravel, serving 1,000+ active users at 90% uptime.",
      "Built Appian-based low-code workflow automations for leave approval, onboarding and support ticketing, cutting manual processing time by 60%.",
      "Developed HR performance dashboards in Power BI covering leave, payroll and attendance, reducing manual HR analysis by 50%.",
      "Automated data ingestion pipelines with Power Query and DAX across MySQL, Appian and Excel-based HR records.",
    ],
  },
  {
    company: "DevX IT",
    title: "Mobile Application Developer (Flutter)",
    period: "Jan 2023 — Dec 2023",
    current: false,
    bullets: [
      "Developed and deployed 8+ cross-platform mobile applications using Flutter and Dart, achieving 4.5+ star ratings.",
      "Translated 15+ Figma designs into pixel-perfect, responsive mobile interfaces.",
      "Integrated Firebase and REST APIs for data-driven mobile apps handling 10,000+ daily active users.",
    ],
  },
];

const CERTIFICATIONS = [
  { name: "Power BI Associate", issuer: "Microsoft", year: "2025", url: POWER_BI_CERT_URL },
  { name: "Appian Associate Developer", issuer: "Appian", year: "2024" },
  { name: "Google Cloud Platform Fundamentals", issuer: "Google", year: "2023" },
  { name: "Agile Project Management", issuer: "Atlassian", year: "2023" },
  { name: "Meta Social Media Marketing", issuer: "Meta", year: "2023" },
  { name: "Master Laravel", issuer: "Udemy", year: "2023" },
];

const HEADING = [{ t: "Four years, four roles," }, { t: "one throughline.", c: MIST }];

export default function Experience() {
  const listRef = useRef(null);
  const fillRef = useRef(null);

  // The timeline line fills as the list scrolls past the middle of the screen,
  // and each role's marker lights up when the line reaches it.
  useScrollFrame(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const rect = list.getBoundingClientRect();
    const trackHeight = Math.max(1, rect.height - 20);
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const progress = prefersReducedMotion() ? 1 : clamp((vh * 0.62 - (rect.top + 10)) / trackHeight);

    fill.style.transform = `scaleY(${progress})`;

    const reached = progress * trackHeight;
    const items = list.querySelectorAll(".timeline-item");
    items.forEach((item) => {
      // 41px dot offset + half its height, minus the track's 10px top inset.
      item.classList.toggle("is-active", item.offsetTop + 36 <= reached + 1);
    });
  });

  return (
    <section id="experience" className="w-full py-24 md:py-36" style={{ background: DEEP }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="06" eyebrow="Experience" parts={HEADING} className="mb-12 md:mb-16" />

        <div ref={listRef} className="timeline">
          <span className="timeline-track" aria-hidden="true" />
          <span ref={fillRef} className="timeline-fill" aria-hidden="true" />
          <ol>
          {ROLES.map((role) => (
            <li key={role.company} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <Reveal className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10">
                <div>
                  <div className="label-caps text-[11.5px] pt-1">{role.period}</div>
                  {role.current && (
                    <span
                      className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 label-caps text-[10px]"
                      style={{ background: "rgba(0,130,124,0.2)", color: AQUA, borderRadius: 6 }}
                    >
                      <span className="status-dot" style={{ width: 5, height: 5 }} />
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="h-card role-title text-[1.3rem] md:text-[1.5rem]">{role.title}</h3>
                  <div className="label-caps text-[12px] mt-2 mb-5" style={{ color: AQUA }}>
                    {role.company}
                  </div>
                  <ul className="flex flex-col gap-2.5 max-w-3xl">
                    {role.bullets.map((b) => (
                      <li key={b} className="body-md flex items-start gap-3">
                        <span aria-hidden="true" style={{ color: "rgb(var(--ink-rgb) / 0.35)" }}>
                          —
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-16 md:mt-20">
          <Reveal className="flex">
            <InfoCard icon={<GraduationCap size={20} strokeWidth={2} />} title="Education">
              <div className="h-card text-[1.15rem]">Bachelor of Science, Software Engineering</div>
              <p className="body-md mt-2">Riphah International University</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 label-caps text-[11px]">
                <span>Sep 2019 — July 2023</span>
                <span style={{ color: MIST }}>GPA 3.78 / 4.0</span>
              </div>
            </InfoCard>
          </Reveal>

          <Reveal className="flex" delay={100}>
            <InfoCard icon={<Award size={20} strokeWidth={2} />} title="Certifications">
              <ul>
                {CERTIFICATIONS.map((c, i) => (
                  <li
                    key={c.name}
                    className="flex items-baseline justify-between gap-4 py-3"
                    style={{ borderTop: i === 0 ? "none" : "1px solid var(--hairline)" }}
                  >
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-row text-[0.95rem]"
                        style={{ color: MIST }}
                        aria-label={`${c.name} — verify credential`}
                      >
                        {c.name}
                        <ArrowUpRight size={14} strokeWidth={2.25} style={{ color: AQUA }} />
                      </a>
                    ) : (
                      <span className="text-[0.95rem]" style={{ color: MIST }}>
                        {c.name}
                      </span>
                    )}
                    <span className="label-caps text-[10.5px] shrink-0 text-right" style={{ color: SILVER }}>
                      {c.issuer} · {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, children }) {
  return (
    <div className="card spot w-full p-7 md:p-9">
      <div className="flex items-center gap-3 mb-6">
        <span className="icon-tile" style={{ width: 40, height: 40 }}>
          {icon}
        </span>
        <h3 className="label-caps text-[12px]" style={{ color: MIST }}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
