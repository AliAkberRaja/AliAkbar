import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, DEEP, MIST, AQUA } from "./ui";

const STEPS = [
  {
    title: "Discovery call",
    text: "A free 30-minute conversation about the problem, who it affects and what a good outcome looks like. No technical preparation needed on your side.",
  },
  {
    title: "Proposal & plan",
    text: "A written scope with deliverables, timeline and price, so you know exactly what you are getting before any work starts.",
  },
  {
    title: "Build, with regular demos",
    text: "I build in short iterations and show you working software or dashboards along the way, so feedback arrives while it is still cheap to act on.",
  },
  {
    title: "Handover & support",
    text: "Deployment, documentation and a walkthrough for your team, followed by support while the solution settles into daily use.",
  },
];

const PROCESS_HEADING = [{ t: "A simple process," }, { t: "with no surprises.", c: MIST }];

export function Process() {
  return (
    <section id="process" className="w-full py-24 md:py-36" style={{ background: DEEP }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="04" eyebrow="How I Work" parts={PROCESS_HEADING} className="mb-12 md:mb-16" />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} className="process-step" delay={i * 110}>
              <div className="stat-value" style={{ fontSize: "2.75rem" }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="h-card text-[1.3rem] mt-6">{step.title}</h3>
              <p className="body-md mt-3">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "What kinds of projects do you take on?",
    a: "Custom web applications, data pipelines, Power BI dashboards and reporting, mobile apps, and workflow automation. Many projects combine several of these, for example an application together with the reporting on top of it.",
  },
  {
    q: "How do you price a project?",
    a: "Clearly scoped projects get a fixed quote; open-ended or ongoing work is billed monthly. Either way you receive a written proposal before anything starts.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused dashboard or automation can be ready in a few weeks, while a full application usually takes a few months. You get a timeline with milestones in the proposal.",
  },
  {
    q: "Do you work remotely or on-site?",
    a: "Both. I'm based in Dubai and can meet on-site in the UAE, and I work remotely with clients elsewhere.",
  },
  {
    q: "Our data is confidential. How do you handle that?",
    a: "I'm used to enterprise environments with sensitive data and am happy to sign an NDA. Work can be done inside your own systems and accounts, and nothing is shown in my portfolio without your permission.",
  },
  {
    q: "What happens after delivery?",
    a: "You get the source code, documentation and a handover session. I stay available for fixes and questions afterwards, and can continue with enhancements if you need them.",
  },
];

const FAQ_HEADING = [{ t: "Questions clients" }, { t: "usually ask first.", c: MIST }];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="w-full py-24 md:py-36" style={{ background: DEEP }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading index="08" eyebrow="FAQ" parts={FAQ_HEADING} />
        </div>

        <div className="lg:col-span-7">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `faq-${i}`;
            return (
              <Reveal key={item.q} delay={Math.min(i, 4) * 60} style={{ borderTop: "1px solid var(--hairline)" }}>
                <h3>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className={`arrow-btn toggle-icon ${isOpen ? "open" : ""}`}>
                      <Plus size={16} strokeWidth={2.25} />
                    </span>
                  </button>
                </h3>
                <div id={panelId} className={`collapse-panel ${isOpen ? "open" : ""}`}>
                  <div className="collapse-inner">
                    <p className="collapse-fade body-md pb-7 pr-12 max-w-2xl">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <div style={{ borderTop: "1px solid var(--hairline)", color: AQUA }} />
        </div>
      </div>
    </section>
  );
}
