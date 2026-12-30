import React from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, MIST, AQUA } from "./ui";
import { KineticBanner } from "./about";

const PROBLEMS = [
  {
    problem: "“Our reports take days to prepare by hand.”",
    answer:
      "Automated data pipelines and Power BI dashboards that refresh on their own, so the numbers are ready before the meeting.",
    proofValue: "50%",
    proofLabel: "less manual HR analysis after centralizing KPIs",
  },
  {
    problem: "“Our data lives in systems that don't talk to each other.”",
    answer:
      "Ingestion and transformation pipelines that bring ERP, CRM, Jira and Excel data into one clean, trusted model.",
    proofValue: "4",
    proofLabel: "kinds of source connected: Oracle ERP, Odoo CRM, Jira, Excel",
  },
  {
    problem: "“We run operations on spreadsheets and email.”",
    answer:
      "Custom web applications and workflow automation for approvals, onboarding, ticketing and day-to-day operations.",
    proofValue: "60%",
    proofLabel: "less manual processing time with automated workflows",
  },
  {
    problem: "“We need a tool that nobody sells.”",
    answer:
      "End-to-end platforms and mobile apps built around your process: backend, front end, cloud and the reporting on top.",
    proofValue: "13+",
    proofLabel: "enterprise web and mobile applications delivered",
  },
];

const HEADING = [{ t: "Start with the problem," }, { t: "not the technology.", c: MIST }];

export default function Problems() {
  return (
    <section id="problems" className="w-full pb-24 md:pb-36" style={{ background: ABYSS }}>
      <KineticBanner />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="01" eyebrow="Problems I Solve" parts={HEADING} className="mb-12 md:mb-16">
          Most projects begin with a sentence like one of these. If one
          sounds familiar, that's a good place to start the conversation.
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.problem} className="flex" delay={(i % 2) * 110}>
              <a href="#contact" className="card is-interactive spot w-full p-8 md:p-10 flex flex-col justify-between gap-10">
                <div>
                  <h3 className="h-card text-[1.45rem] md:text-[1.75rem]">{p.problem}</h3>
                  <p className="body-md mt-5 flex items-start gap-3 max-w-xl">
                    <ArrowRight aria-hidden="true" size={16} className="shrink-0 mt-1" style={{ color: AQUA }} />
                    <span>{p.answer}</span>
                  </p>
                </div>

                <div className="flex items-end gap-4 pt-6" style={{ borderTop: "1px solid var(--hairline)" }}>
                  <span className="stat-value" style={{ fontSize: "2.5rem" }}>
                    {p.proofValue}
                  </span>
                  <span className="label-caps text-[10.5px] leading-snug pb-1" style={{ color: MIST }}>
                    {p.proofLabel}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
