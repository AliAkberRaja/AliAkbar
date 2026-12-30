import React from "react";
import { Reveal, RevealText } from "./motion";

export const ABYSS = "#012624";
export const DEEP = "#011d1c";
export const KELP = "#003734";
export const PLATINUM = "#ffffff";
export const SILVER = "#bbc7c6";
export const MIST = "#edfffe";
export const AQUA = "#cbfffc";
export const LAVENDER = "#fde9ff";

// Eyebrow + word-reveal heading + optional intro paragraph, shared by every section.
export function SectionHeading({ index, eyebrow, parts, children, center = false, className = "" }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      <Reveal className={`eyebrow ${center ? "justify-center" : ""}`}>
        <span className="eyebrow-dot" />
        {index && <span className="eyebrow-index">{index}</span>}
        {eyebrow}
      </Reveal>
      <RevealText as="h2" className="h-section mt-5" parts={parts} delay={80} />
      {children && (
        <Reveal delay={220} className={`body-lg mt-6 max-w-xl ${center ? "mx-auto" : ""}`}>
          {children}
        </Reveal>
      )}
    </div>
  );
}
