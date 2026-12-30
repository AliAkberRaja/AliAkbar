import React from "react";
import { Reveal, RevealText } from "./motion";

// Theme-aware colours: each one points at a CSS variable defined in index.css,
// so inline styles follow the active theme.
export const ABYSS = "var(--color-liquid-abyss)";
export const DEEP = "var(--color-liquid-deep)";
export const KELP = "var(--color-liquid-kelp)";
export const PLATINUM = "var(--color-platinum)";
export const SILVER = "var(--color-silver-mist)";
export const MIST = "var(--color-liquid-mist)";
export const AQUA = "var(--color-aqua)";
export const LAVENDER = "var(--color-lavender-phosphor)";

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
