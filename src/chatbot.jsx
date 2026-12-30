import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "./site";

const ENDPOINT = "/api/chat";
const MAX_INPUT = 600; // matches the server's limit
const MAX_QUESTIONS = 20; // per visit

const GREETING = "Hi, I'm Ali's assistant. Ask me about his services, projects, or how to start working with him.";

const SUGGESTIONS = [
  "What services does Ali offer?",
  "Has he built data pipelines?",
  "How do I start a project?",
];

const ERROR_TEXT = {
  rate_limited: "I'm a bit overloaded right now. Please try again in a minute, or message Ali directly.",
  default: "Sorry, I couldn't answer that just now. Please try again, or message Ali directly.",
};

// Floating assistant. It asks the server whether a model key is configured
// and renders nothing when it is not, so the site works the same without it.
export default function Chatbot() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { role: "user" | "assistant", content, error? }
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch(ENDPOINT)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && data.enabled === true) setEnabled(true);
      })
      .catch(() => {
        // No endpoint (local dev server) or offline: keep the widget hidden.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Let the WhatsApp button make room for the launcher, and step aside while the panel is open.
  useEffect(() => {
    document.body.classList.toggle("has-chat", enabled);
    document.body.classList.toggle("chat-open", enabled && open);
    return () => document.body.classList.remove("has-chat", "chat-open");
  }, [enabled, open]);

  useEffect(() => {
    if (!open) return undefined;
    if (inputRef.current) inputRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, busy, open]);

  if (!enabled) return null;

  const questionsAsked = messages.filter((m) => m.role === "user").length;
  const limitReached = questionsAsked >= MAX_QUESTIONS;

  async function ask(text) {
    const question = text.trim().slice(0, MAX_INPUT);
    if (!question || busy || limitReached) return;

    const history = [...messages.filter((m) => !m.error), { role: "user", content: question }];
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setBusy(true);

    try {
      const ask = async () => {
        const response = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        });
        return { res: response, data: await response.json().catch(() => null) };
      };
      let { res, data } = await ask();
      // Free models fail now and then for a moment (502/504). Ask once more
      // quietly before showing an error; the typing dots stay up meanwhile.
      if (res.status === 502 || res.status === 504) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        ({ res, data } = await ask());
      }
      if (res.ok && data && typeof data.reply === "string") {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        const code = data && data.error;
        // A short technical code (never the provider's message) so the site
        // owner can tell what failed without opening the server logs.
        const detail = (data && data.detail) || `http_${res.status}`;
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: ERROR_TEXT[code] || ERROR_TEXT.default, error: true, detail },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: ERROR_TEXT.default, error: true, detail: "no_response" }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div
        className={`chat-panel ${open ? "is-open" : ""}`}
        role="dialog"
        aria-label="Chat with Ali's assistant"
        aria-hidden={open ? undefined : "true"}
      >
        <div className="chat-header">
          <div>
            <div className="h-card text-[1.05rem]">Ask about Ali</div>
            <div className="label-caps text-[10px] mt-1">AI assistant · answers may be imperfect</div>
          </div>
          <button type="button" className="theme-toggle" onClick={() => setOpen(false)} aria-label="Close chat">
            <X size={17} strokeWidth={2} />
          </button>
        </div>

        <div ref={listRef} className="chat-messages" aria-live="polite">
          <div className="chat-bubble is-assistant">{GREETING}</div>

          {messages.length === 0 && (
            <div className="flex flex-col items-start gap-2 mt-1">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="chat-suggestion" onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role === "user" ? "is-user" : "is-assistant"}`}>
              {m.content}
              {m.detail && <span className="chat-detail">Error code: {m.detail}</span>}
            </div>
          ))}

          {busy && (
            <div className="chat-bubble is-assistant" aria-label="Assistant is typing">
              <span className="chat-typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}

          {limitReached && (
            <div className="chat-bubble is-assistant">
              That's the limit for one visit. For anything else, message Ali directly and he'll reply himself.
            </div>
          )}
        </div>

        <div className="chat-footer">
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              placeholder={limitReached ? "Message Ali directly below" : "Type your question"}
              aria-label="Your question"
              value={input}
              maxLength={MAX_INPUT}
              disabled={limitReached}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="chat-send"
              disabled={busy || limitReached || !input.trim()}
              aria-label="Send question"
            >
              <Send size={16} strokeWidth={2.25} />
            </button>
          </form>

          <div className="flex items-center justify-between gap-3 mt-3 label-caps text-[10px]">
            <span>Please don't share confidential details here.</span>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="link-row shrink-0"
              style={{ color: "var(--color-aqua)" }}
            >
              <SiWhatsapp size={12} />
              Message Ali
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat with Ali's assistant"}
        aria-expanded={open}
      >
        {open ? <X size={22} strokeWidth={2} /> : <MessageCircle size={22} strokeWidth={2} />}
      </button>
    </>
  );
}
