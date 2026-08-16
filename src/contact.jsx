import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const DEEP = "#011d1c";
const PLATINUM = "#ffffff";
const SILVER = "#bbc7c6";
const MIST = "#edfffe";

const EMAIL = "aliakberraja@gmail.com";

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
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" className="w-full py-24 md:py-[120px]" style={{ background: DEEP, color: PLATINUM }}>
      <div ref={ref} className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className={`fade-up ${inView ? "in" : ""} max-w-2xl mx-auto text-center`}>
          <div className="label-caps text-[12px] mb-5 flex items-center justify-center gap-2" style={{ color: SILVER }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00827c" }} />
            Contact
          </div>
          <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem] font-medium" style={{ letterSpacing: "-0.02em" }}>
            Have a data or software problem?{" "}
            <span style={{ color: MIST }}>Let's talk</span>.
          </h2>
          <p className="font-body mt-5 text-[1.02rem] leading-relaxed max-w-lg mx-auto" style={{ color: SILVER }}>
            Open to freelance projects and full-time opportunities in BI,
            web, and mobile development. Based in Dubai, UAE — happy to work
            remotely or on-site.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              <Mail size={15} strokeWidth={2.25} />
              Email Me
            </a>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4">
            <a href={`mailto:${EMAIL}`} className="link-row inline-flex items-center gap-2 font-label text-[13px] w-fit" style={{ color: PLATINUM }}>
              <Mail size={15} strokeWidth={2.25} style={{ color: SILVER }} />
              {EMAIL}
              <ArrowUpRight size={13} strokeWidth={2.25} />
            </a>
            <div className="inline-flex items-center gap-2 font-label text-[13px] w-fit" style={{ color: PLATINUM }}>
              <MapPin size={15} strokeWidth={2.25} style={{ color: SILVER }} />
              Dubai, United Arab Emirates
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
