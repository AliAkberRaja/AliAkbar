import React, { useEffect, useRef, useState } from "react";

// Shared motion primitives. Every section uses these so that timing, easing
// and reduced-motion behaviour stay consistent across the page.

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function useInView({ threshold = 0.15, rootMargin = "0px 0px -8% 0px", once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}

// Fades and lifts its children into place the first time they scroll into view.
// Keep hover transforms on a child element, not on the Reveal itself.
export function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ ...style, "--d": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Heading whose words rise out of a mask one after another.
// parts: [{ t: "text", c: optionalColor }]
export function RevealText({ as: Tag = "h2", parts, className = "", style, delay = 0, stagger = 45 }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const label = parts.map((p) => p.t).join(" ");
  let index = 0;

  return (
    <Tag ref={ref} aria-label={label} className={`reveal-text ${inView ? "is-in" : ""} ${className}`} style={style}>
      {parts.map((part, pi) => (
        <span key={pi} aria-hidden="true" style={part.c ? { color: part.c } : undefined}>
          {part.t.split(" ").map((word, wi) => {
            const d = delay + index * stagger;
            index += 1;
            return (
              <React.Fragment key={wi}>
                <span className="word">
                  <span className="word-inner" style={{ transitionDelay: `${d}ms` }}>
                    {word}
                  </span>
                </span>{" "}
              </React.Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

// Counts from 0 to `to` once `active` turns true.
export function CountUp({ to, suffix = "", duration = 1400, active }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (prefersReducedMotion()) {
      setN(to);
      return undefined;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to, duration]);

  return (
    <span>
      {n}
      {suffix}
    </span>
  );
}

// Runs `fn` once on mount and then at most once per frame while the page
// scrolls or resizes. `fn` should write styles straight to the DOM so that
// scroll-linked motion never goes through a React re-render.
export function useScrollFrame(fn) {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      fnRef.current();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}

// One delegated listener that feeds the pointer position to any `.spot`
// element under the cursor; the CSS draws a soft light that follows it.
export function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      const el = target.closest(".spot");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}
