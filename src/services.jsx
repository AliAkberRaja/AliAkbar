import React from "react";
import { ArrowUpRight, ArrowRight, BarChart3, Globe, Smartphone } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, PLATINUM, MIST, AQUA, LAVENDER } from "./ui";

const BI_TAGS = ["Power BI", "DAX", "Power Query", "SQL", "Data Modeling"];
const WEB_TAGS = ["Laravel", "React", "Node.js", "REST APIs"];
const MOBILE_TAGS = ["Flutter", "Firebase", "iOS", "Android"];
const PIPELINE = ["Raw Data", "Clean Data", "Data Model", "Dashboard"];

const HEADING = [{ t: "Three ways I help businesses" }, { t: "move faster.", c: MIST }];

export default function Services() {
  return (
    <section id="services" className="w-full py-24 md:py-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="03" eyebrow="Services" parts={HEADING} className="mb-12 md:mb-16">
          Data &amp; BI is the core of what I do — most engagements start
          with a reporting or visibility problem. Web and mobile
          development extend that into the tools businesses run on.
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          {/* Primary service */}
          <Reveal className="lg:col-span-7 flex">
            <div className="card spot w-full p-8 md:p-12 flex flex-col justify-between gap-12" style={{ minHeight: 440 }}>
              <div>
                <div className="flex items-center justify-between mb-10">
                  <span
                    className="icon-tile"
                    style={{ width: 52, height: 52, background: "var(--gradient-bioluminescent)", color: ABYSS }}
                  >
                    <BarChart3 size={24} strokeWidth={2} />
                  </span>
                  <span
                    className="label-caps px-3 py-1.5 text-[10.5px]"
                    style={{ background: "rgba(0,130,124,0.2)", color: AQUA, borderRadius: 6 }}
                  >
                    Primary Service
                  </span>
                </div>

                <h3 className="h-card text-[1.75rem] md:text-[2.25rem]">Data &amp; Business Intelligence</h3>
                <p className="body-lg mt-4 max-w-xl">
                  For businesses buried in spreadsheets and manual monthly
                  reports. I turn scattered data into clean models, automated
                  reporting, and dashboards leadership actually checks.
                </p>

                <div className="label-caps text-[11px] flex items-center gap-x-3 gap-y-2 flex-wrap mt-8">
                  {PIPELINE.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="pipe-step" style={{ "--i": i }}>
                        {step}
                      </span>
                      <ArrowRight aria-hidden="true" size={12} style={{ color: "rgba(237,255,254,0.3)" }} />
                    </React.Fragment>
                  ))}
                  <span style={{ color: LAVENDER }}>Decisions</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {BI_TAGS.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <a href="#work" className="link-row label-caps text-[12.5px]" style={{ color: PLATINUM }}>
                  See BI dashboards
                  <ArrowUpRight size={15} strokeWidth={2.25} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Supporting services */}
          <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
            <Reveal className="flex-1 flex" delay={120}>
              <FeatureCard
                icon={<Globe size={22} strokeWidth={2} />}
                title="Web Application Development"
                description="Business websites, admin dashboards, and database-backed applications built to run your operations, not just look good."
                tags={WEB_TAGS}
              />
            </Reveal>
            <Reveal className="flex-1 flex" delay={220}>
              <FeatureCard
                icon={<Smartphone size={22} strokeWidth={2} />}
                title="Mobile Application Development"
                description="Cross-platform Flutter apps for businesses that need a mobile presence connected to real backends and data."
                tags={MOBILE_TAGS}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, tags }) {
  return (
    <div className="card is-interactive spot w-full p-7 md:p-9 flex flex-col justify-between gap-8">
      <div>
        <div className="flex items-start justify-between mb-7">
          <span className="icon-tile" style={{ width: 46, height: 46 }}>
            {icon}
          </span>
          <a href="#work" className="arrow-btn follow-card" aria-label={`See ${title} projects`}>
            <ArrowUpRight size={16} strokeWidth={2.25} />
          </a>
        </div>
        <h3 className="h-card text-[1.35rem]">{title}</h3>
        <p className="body-md mt-3">{description}</p>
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
