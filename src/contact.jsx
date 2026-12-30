import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Copy, Mail, MapPin } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading, DEEP, SILVER, MIST } from "./ui";
import { NAV_LINKS } from "./navbar_hero";

const EMAIL = "aliakberraja@gmail.com";

const HEADING = [{ t: "Have a data or software problem?" }, { t: "Let's talk.", c: MIST }];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      // Clipboard unavailable (older browser or insecure origin) — the mailto link still works.
    }
  }

  return (
    <section id="contact" className="relative w-full overflow-hidden pt-24 md:pt-36 pb-20 md:pb-28" style={{ background: DEEP }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 50% 60% at 50% 110%, rgba(0,130,124,0.28), transparent 70%)" }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10">
        <SectionHeading index="06" eyebrow="Contact" parts={HEADING} center>
          Open to freelance projects and full-time opportunities in BI,
          web, and mobile development. Based in Dubai, UAE — happy to work
          remotely or on-site.
        </SectionHeading>

        <Reveal className="mt-12 md:mt-16 flex flex-col items-center text-center" delay={300}>
          <a href={`mailto:${EMAIL}`} className="email-link">
            {EMAIL}
          </a>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              <Mail size={15} strokeWidth={2.25} />
              Email Me
            </a>
            <button type="button" onClick={copyEmail} className="btn-ghost">
              {copied ? <Check size={15} strokeWidth={2.25} /> : <Copy size={15} strokeWidth={2.25} />}
              <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
            </button>
          </div>

          <div className="mt-10 inline-flex items-center gap-2 label-caps text-[11.5px]">
            <MapPin size={14} strokeWidth={2.25} />
            Dubai, United Arab Emirates
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full" style={{ background: DEEP, borderTop: "1px solid var(--hairline)" }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="label-caps text-[11px]">© {new Date().getFullYear()} Ali Akbar. All rights reserved.</div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link.to} href={link.to} className="nav-link" style={{ fontSize: 11 }}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#top" className="link-row label-caps text-[11px]" style={{ color: SILVER }}>
          Back to top
          <ArrowUp size={13} strokeWidth={2.25} />
        </a>
      </div>
    </footer>
  );
}
