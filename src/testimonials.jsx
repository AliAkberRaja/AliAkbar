import React, { useEffect, useState } from "react";
import { Reveal } from "./motion";
import { SectionHeading, ABYSS, MIST } from "./ui";
import { hasDatabase, getTestimonials } from "./supabase";

const HEADING = [{ t: "What it's like" }, { t: "to work with me.", c: MIST }];

// Loaded from the database, so new testimonials appear without a redeploy.
// Renders nothing until at least one approved testimonial exists.
export default function Testimonials() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!hasDatabase) return undefined;
    let cancelled = false;
    getTestimonials()
      .then((rows) => {
        if (!cancelled && Array.isArray(rows)) setItems(rows);
      })
      .catch(() => {
        // The section simply stays hidden if the database cannot be reached.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="w-full pb-24 md:pb-36" style={{ background: ABYSS }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Testimonials" parts={HEADING} className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {items.map((item, i) => (
            <Reveal key={item.id} className="flex" delay={(i % 3) * 100}>
              <figure className="card spot w-full p-8 md:p-10 flex flex-col justify-between gap-8">
                <blockquote className="body-lg" style={{ color: MIST }}>
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-6" style={{ borderTop: "1px solid var(--hairline)" }}>
                  <div className="h-card text-[1.05rem]">{item.name}</div>
                  {(item.role || item.company) && (
                    <div className="label-caps text-[10.5px] mt-2">
                      {[item.role, item.company].filter(Boolean).join(" · ")}
                    </div>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
