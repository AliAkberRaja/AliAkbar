import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Reveal, useScrollFrame } from "./motion";
import { SectionHeading, ABYSS, DEEP, SILVER, MIST, AQUA } from "./ui";
import { NAV_LINKS } from "./navbar_hero";
import { EMAIL, WHATSAPP_DISPLAY, LINKEDIN_URL, GITHUB_URL, whatsappUrl, mailtoUrl } from "./site";
import { hasDatabase, saveEnquiry } from "./supabase";

const NEEDS = [
  "Web application",
  "Data pipeline / data engineering",
  "Dashboards & reporting",
  "Mobile app",
  "Workflow automation",
  "Not sure yet",
];

const HEADING = [{ t: "Have a problem worth solving?" }, { t: "Let's talk.", c: MIST }];

function buildMessage({ name, company, need, details }) {
  const lines = [`Hi Ali, I'm ${name.trim()}${company.trim() ? ` from ${company.trim()}` : ""}.`];
  lines.push(`I need help with: ${need}.`);
  if (details.trim()) lines.push("", details.trim());
  return lines.join("\n");
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", contact: "", need: NEEDS[0], details: "", website: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError("");
  };

  function validate(needsContact) {
    if (!form.name.trim()) return "Please add your name so I know who is writing.";
    if (needsContact && form.contact.trim().length < 3) return "Please add an email or phone number so I can reply.";
    if (!form.details.trim()) return "Please add a sentence or two about what you need.";
    return "";
  }

  // Saves the enquiry to the database. Used when Supabase is configured.
  async function submit() {
    if (status === "sending") return;
    const problem = validate(true);
    if (problem) {
      setError(problem);
      return;
    }
    // Hidden field that people never see; only automated spam fills it in.
    if (form.website) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await saveEnquiry(form);
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError("That didn't go through. Please try again, or use WhatsApp or email instead.");
    }
  }

  // Hands the enquiry to WhatsApp or the visitor's email app, already filled in.
  function send(channel) {
    const problem = validate(false);
    if (problem) {
      setError(problem);
      return;
    }
    const message = buildMessage(form);
    const url = channel === "whatsapp" ? whatsappUrl(message) : mailtoUrl(`Project enquiry: ${form.need}`, message);
    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
  }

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
    <section id="contact" className="relative w-full overflow-hidden py-24 md:py-36" style={{ background: ABYSS }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 50% 60% at 20% 110%, rgba(0,130,124,0.28), transparent 70%)" }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading index="09" eyebrow="Contact" parts={HEADING}>
            Tell me what is slowing your team down. I reply within one
            business day, and the first call is free.
          </SectionHeading>

          <Reveal className="mt-10 flex flex-col" delay={280}>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="contact-row">
              <SiWhatsapp size={18} style={{ color: AQUA }} />
              <span>
                <span className="label-caps text-[10.5px] block">WhatsApp</span>
                <span className="contact-value">{WHATSAPP_DISPLAY}</span>
              </span>
              <ArrowUpRight className="icon-arrow ml-auto" size={16} />
            </a>
            <a href={mailtoUrl()} className="contact-row">
              <Mail size={18} style={{ color: AQUA }} />
              <span>
                <span className="label-caps text-[10.5px] block">Email</span>
                <span className="contact-value">{EMAIL}</span>
              </span>
              <ArrowUpRight className="icon-arrow ml-auto" size={16} />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="contact-row">
              <Linkedin size={18} style={{ color: AQUA }} />
              <span>
                <span className="label-caps text-[10.5px] block">LinkedIn</span>
                <span className="contact-value">ali-akbar-raja</span>
              </span>
              <ArrowUpRight className="icon-arrow ml-auto" size={16} />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="contact-row">
              <Github size={18} style={{ color: AQUA }} />
              <span>
                <span className="label-caps text-[10.5px] block">GitHub</span>
                <span className="contact-value">AliAkberRaja</span>
              </span>
              <ArrowUpRight className="icon-arrow ml-auto" size={16} />
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 label-caps text-[11px]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} strokeWidth={2.25} />
                Dubai, United Arab Emirates
              </span>
              <button type="button" onClick={copyEmail} className="link-row label-caps text-[11px]" style={{ color: MIST }}>
                {copied ? <Check size={13} strokeWidth={2.25} /> : <Copy size={13} strokeWidth={2.25} />}
                <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={160}>
          <form
            className="card p-7 md:p-10"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (hasDatabase) submit();
              else send("whatsapp");
            }}
          >
            <h3 className="h-card text-[1.5rem]">Start a project</h3>
            <p className="body-md mt-2">
              {hasDatabase
                ? "A few quick fields. Your enquiry comes straight to me."
                : "Four quick fields. Your message opens in WhatsApp or your email app, ready to send."}
            </p>

            {status === "sent" ? (
              <div className="mt-8 py-10 flex flex-col items-start gap-4" role="status">
                <span className="icon-tile" style={{ width: 48, height: 48, background: AQUA, color: ABYSS }}>
                  <Check size={22} strokeWidth={2.25} />
                </span>
                <div className="h-card text-[1.5rem]">Thanks, {form.name.trim() || "got it"}. Your enquiry is in.</div>
                <p className="body-md max-w-md">
                  I'll get back to you at {form.contact.trim() || "the contact you gave"}. If it's urgent, WhatsApp is the
                  fastest way to reach me.
                </p>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-2">
                  <SiWhatsapp size={15} />
                  Open WhatsApp
                </a>
              </div>
            ) : (
              <>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
              <label className="field">
                <span className="field-label">Your name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  className="field-input"
                  value={form.name}
                  onChange={update("name")}
                  required
                />
              </label>
              <label className="field">
                <span className="field-label">Company (optional)</span>
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  className="field-input"
                  value={form.company}
                  onChange={update("company")}
                />
              </label>
            </div>

            {hasDatabase && (
              <label className="field mt-5">
                <span className="field-label">Email or phone</span>
                <input
                  type="text"
                  name="contact"
                  autoComplete="email"
                  className="field-input"
                  value={form.contact}
                  onChange={update("contact")}
                  required
                />
              </label>
            )}

            {/* Spam trap: hidden from people and from screen readers. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={update("website")}
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />

            <label className="field mt-5">
              <span className="field-label">What do you need?</span>
              <select name="need" className="field-input" value={form.need} onChange={update("need")}>
                {NEEDS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>

            <label className="field mt-5">
              <span className="field-label">Tell me about it</span>
              <textarea
                name="details"
                rows={5}
                className="field-input"
                placeholder="What is the problem, and what would a good result look like?"
                value={form.details}
                onChange={update("details")}
                required
              />
            </label>

            <p className="field-error" role="alert">
              {error}
            </p>

            {hasDatabase ? (
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-primary" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                  {status !== "sending" && <ArrowUpRight className="icon-arrow" size={15} strokeWidth={2.25} />}
                </button>
                <button type="button" className="btn-ghost" onClick={() => send("whatsapp")}>
                  <SiWhatsapp size={15} />
                  WhatsApp instead
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-primary">
                  <SiWhatsapp size={15} />
                  Send on WhatsApp
                </button>
                <button type="button" className="btn-ghost" onClick={() => send("email")}>
                  <Mail size={15} strokeWidth={2.25} />
                  Send by email
                </button>
              </div>
            )}
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

// Floating WhatsApp shortcut that appears once the visitor scrolls past the hero.
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useScrollFrame(() => {
    setVisible((window.scrollY || 0) > window.innerHeight * 0.6);
  });

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-fab ${visible ? "is-visible" : ""}`}
      aria-label="Chat on WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <SiWhatsapp size={24} />
    </a>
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
