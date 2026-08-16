import React, { useEffect, useRef, useState } from "react";
import { GraduationCap, Award } from "lucide-react";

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
      "Extracted and transformed large-scale data from Oracle ERP systems, ensuring data quality and consistency.",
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
  "Power BI Associate — Microsoft (2025)",
  "Appian Associate Developer — Appian (2024)",
  "Google Cloud Platform Fundamentals — Google (2023)",
  "Agile Project Management — Atlassian (2023)",
  "Meta Social Media Marketing — Meta (2023)",
  "Master Laravel — Udemy (2023)",
];

export default function Experience() {
  const [headRef, headIn] = useInView();

  return (
    <section id="experience" className="w-full py-24 md:py-32" style={{ background: DEEP, color: PLATINUM }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div ref={headRef} className={`fade-up ${headIn ? "in" : ""} max-w-2xl mb-14 md:mb-16`}>
          <div className="label-caps text-[12px] mb-5 flex items-center gap-2" style={{ color: SILVER }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
            Experience
          </div>
          <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
            Four years, four roles,{" "}
            <span style={{ color: MIST }}>one throughline</span>.
          </h2>
        </div>

        <div className="flex flex-col gap-5 md:gap-6">
          {ROLES.map((role, i) => (
            <RoleCard key={role.company} role={role} delay={`${0.05 + i * 0.07}s`} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14 md:mt-16">
          <InfoBlock inView={headIn} delay="0.1s" icon={<GraduationCap size={20} strokeWidth={2} />} title="Education">
            <p className="font-body text-[0.95rem] leading-relaxed" style={{ color: SILVER }}>
              Bachelor of Science, Software Engineering
              <br />
              Riphah International University — GPA 3.78/4.0
              <br />
              <span style={{ color: SILVER, opacity: 0.7 }}>Sep 2019 — July 2023</span>
            </p>
          </InfoBlock>

          <InfoBlock inView={headIn} delay="0.16s" icon={<Award size={20} strokeWidth={2} />} title="Certifications">
            <div className="flex flex-col gap-2">
              {CERTIFICATIONS.map((c) => (
                <span key={c} className="font-body text-[0.92rem]" style={{ color: SILVER }}>
                  {c}
                </span>
              ))}
            </div>
          </InfoBlock>
        </div>
      </div>
    </section>
  );
}

function RoleCard({ role, delay }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`card-surface fade-up ${inView ? "in" : ""} p-7 md:p-8 grid grid-cols-1 md:grid-cols-[168px_1fr] gap-4 md:gap-8`}
      style={{ transitionDelay: delay }}
    >
      <div className="label-caps text-[11.5px]" style={{ color: SILVER }}>
        {role.period}
        {role.current && (
          <span
            className="ml-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wide normal-case"
            style={{ background: "rgba(0,130,124,0.18)", color: "#cbfffc" }}
          >
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#00827c", display: "inline-block" }} />
            Current
          </span>
        )}
      </div>

      <div>
        <h3 className="font-display text-[1.2rem] font-medium mb-0.5">
          {role.title}
        </h3>
        <div className="label-caps text-[12px] mb-4" style={{ color: "#cbfffc" }}>
          {role.company}
        </div>
        <ul className="flex flex-col gap-2">
          {role.bullets.map((b) => (
            <li key={b} className="font-body text-[0.94rem] leading-relaxed flex items-start gap-2" style={{ color: SILVER }}>
              <span style={{ color: "rgba(237,255,254,0.35)", marginTop: "2px" }}>—</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function InfoBlock({ inView, delay, icon, title, children }) {
  return (
    <div className={`card-surface fade-up ${inView ? "in" : ""} p-7 md:p-8`} style={{ transitionDelay: delay }}>
      <div className="flex items-center gap-3 mb-4">
        <div
          className="flex items-center justify-center rounded-xl"
          style={{ width: 40, height: 40, background: "rgba(3,81,75,0.5)", color: "#ffffff" }}
        >
          {icon}
        </div>
        <h3 className="font-display text-[1.1rem] font-medium">{title}</h3>
      </div>
      {children}
    </div>
  );
}
