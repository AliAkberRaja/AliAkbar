// Chat endpoint for the site's assistant. Runs on Vercel as a serverless
// function, so the model API key stays on the server and never reaches the
// browser.
//
//   GET  /api/chat  -> { enabled: boolean }   (lets the site hide the widget)
//   POST /api/chat  -> { reply: string }      body: { messages: [{ role, content }] }
//
// It speaks the OpenAI-style "chat completions" format, which Google Gemini
// and most other hosted models accept, so the provider can be changed with
// environment variables alone:
//
//   CHAT_API_KEY   (or GEMINI_API_KEY)  required; the widget stays hidden without it
//   CHAT_MODEL     default "gemini-3.8-flash"
//   CHAT_BASE_URL  default Gemini's OpenAI-compatible endpoint

const { SYSTEM_PROMPT } = require("./_knowledge");

const API_KEY = process.env.CHAT_API_KEY || process.env.GEMINI_API_KEY || "";
const MODEL = process.env.CHAT_MODEL || "gemini-3.8-flash";
const BASE_URL = (
  process.env.CHAT_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai"
).replace(/\/+$/, "");

// Limits that keep one visitor (or a script) from draining the API quota.
const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY = 12; // most recent messages sent to the model
const MAX_OUTPUT_TOKENS = 1200; // leaves room for models that "think" before answering
const UPSTREAM_TIMEOUT_MS = 20000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;

// Best-effort limiter: counts live in this function instance's memory, so a
// cold start or a second instance resets them. It stops casual abuse; the
// provider's own quota is the hard ceiling.
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "");
  return forwarded.split(",")[0].trim() || (req.socket && req.socket.remoteAddress) || "unknown";
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin GETs and some clients omit it
  try {
    return new URL(origin).host === req.headers.host;
  } catch (err) {
    return false;
  }
}

function readMessages(body) {
  let data = body;
  if (typeof data === "string") {
    try {
      data = JSON.parse(data);
    } catch (err) {
      return null;
    }
  }
  if (!data || !Array.isArray(data.messages)) return null;

  const cleaned = [];
  for (const m of data.messages) {
    if (!m || typeof m.content !== "string") return null;
    if (m.role !== "user" && m.role !== "assistant") return null;
    const content = m.content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (content) cleaned.push({ role: m.role, content });
  }

  const recent = cleaned.slice(-MAX_HISTORY);
  while (recent.length && recent[0].role !== "user") recent.shift();
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    return res.status(200).json({ enabled: Boolean(API_KEY) });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  if (!API_KEY) {
    return res.status(503).json({ error: "not_configured" });
  }
  if (!isSameOrigin(req)) {
    return res.status(403).json({ error: "forbidden" });
  }
  if (isRateLimited(clientIp(req))) {
    return res.status(429).json({ error: "rate_limited" });
  }

  const messages = readMessages(req.body);
  if (!messages) {
    return res.status(400).json({ error: "invalid_request" });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.3,
      }),
      signal: controller.signal,
    });

    if (!upstream.ok) {
      // Log the provider's status for the Vercel function logs; never send
      // provider error text to the visitor.
      console.error("chat upstream error", upstream.status);
      const status = upstream.status === 429 ? 429 : 502;
      return res.status(status).json({ error: status === 429 ? "rate_limited" : "upstream_error" });
    }

    const data = await upstream.json();
    const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
    const reply = choice && choice.message && typeof choice.message.content === "string" ? choice.message.content.trim() : "";

    if (!reply) {
      console.error("chat upstream returned no text");
      return res.status(502).json({ error: "empty_reply" });
    }
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("chat request failed", err && err.name);
    return res.status(504).json({ error: "timeout" });
  } finally {
    clearTimeout(timeout);
  }
};
