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

// Trim spaces and stray quotes: a key pasted as "abc" (with the quotes) or
// with a trailing space is rejected by the provider.
const API_KEY = (process.env.CHAT_API_KEY || process.env.GEMINI_API_KEY || "").trim().replace(/^["']+|["']+$/g, "");
const MODEL = process.env.CHAT_MODEL || "gemini-3.8-flash";
const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";
const BASE_URL = (process.env.CHAT_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");

// Models tried in order when the one before is overloaded or unavailable.
// Free-tier models are shared capacity and regularly answer "503 overloaded"
// at busy times, so one model alone is not dependable.
// Override with CHAT_FALLBACK_MODELS (comma-separated; empty string for none).
const FALLBACK_MODELS = (
  process.env.CHAT_FALLBACK_MODELS !== undefined
    ? process.env.CHAT_FALLBACK_MODELS
    : BASE_URL === DEFAULT_BASE_URL
      ? "gemini-3.5-flash-lite,gemini-3.1-flash-lite"
      : ""
)
  .split(",")
  .map((m) => m.trim())
  .filter((m) => m && m !== MODEL);
const MODELS = [MODEL, ...FALLBACK_MODELS];

// Statuses that mean "this model can't serve right now", so the next is worth trying.
const TRY_NEXT_STATUSES = new Set([404, 429, 500, 502, 503, 504]);

// Limits that keep one visitor (or a script) from draining the API quota.
const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY = 12; // most recent messages sent to the model
// Gemini 3 models always "think" before answering, and that thinking counts
// toward the output cap. A cap that is too low is spent entirely on thinking
// and the reply comes back empty, so keep this generous; the system prompt is
// what keeps the visible answer short.
const MAX_OUTPUT_TOKENS = 4096;
const REASONING_EFFORT = process.env.CHAT_REASONING_EFFORT || "low"; // less thinking: faster replies
const UPSTREAM_TIMEOUT_MS = 25000; // keep below maxDuration in vercel.json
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
    const originHost = new URL(origin).host;
    return originHost === req.headers.host || originHost === req.headers["x-forwarded-host"];
  } catch (err) {
    return false;
  }
}

function callModel(model, messages, signal, tuned) {
  const body = {
    model,
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
  };
  // Optional tuning. Dropped on a retry if the provider rejects the request,
  // since providers differ in which of these they accept.
  if (tuned) {
    body.max_tokens = MAX_OUTPUT_TOKENS;
    body.reasoning_effort = REASONING_EFFORT;
  }
  return fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(body),
    signal,
  });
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
    return res.status(403).json({ error: "forbidden", detail: "origin" });
  }
  if (isRateLimited(clientIp(req))) {
    return res.status(429).json({ error: "rate_limited" });
  }

  const messages = readMessages(req.body);
  if (!messages) {
    return res.status(400).json({ error: "invalid_request", detail: "request" });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    let upstream = null;
    for (const model of MODELS) {
      upstream = await callModel(model, messages, controller.signal, true);
      if (upstream.status === 400) {
        const text = await upstream.text().catch(() => "");
        console.error("chat: tuned request rejected, retrying plain:", model, text.slice(0, 300));
        upstream = await callModel(model, messages, controller.signal, false);
      }
      if (upstream.ok || !TRY_NEXT_STATUSES.has(upstream.status)) break;

      // The provider's message goes to the Vercel function logs only.
      const text = await upstream.clone().text().catch(() => "");
      console.error("chat: model unavailable, trying next:", model, upstream.status, text.slice(0, 300));
    }

    if (!upstream.ok) {
      // The visitor gets a short code saying which kind of failure it was:
      // 400/401/403 bad key, 404 unknown model, 429 quota, 503 overloaded.
      const text = await upstream.text().catch(() => "");
      console.error("chat: all models failed", upstream.status, text.slice(0, 500));
      const busy = upstream.status === 429 || upstream.status === 503;
      return res.status(busy ? 429 : 502).json({
        error: busy ? "rate_limited" : "upstream_error",
        detail: `upstream_${upstream.status}`,
      });
    }

    const data = await upstream.json();
    const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
    const content = choice && choice.message ? choice.message.content : "";
    // Usually a string; some providers return a list of text parts instead.
    const reply = (
      Array.isArray(content)
        ? content.map((part) => (part && typeof part.text === "string" ? part.text : "")).join("")
        : typeof content === "string"
          ? content
          : ""
    ).trim();

    if (!reply) {
      const reason = (choice && choice.finish_reason) || "none";
      console.error("chat upstream returned no text, finish_reason:", reason);
      return res.status(502).json({ error: "empty_reply", detail: `finish_${reason}` });
    }
    return res.status(200).json({ reply });
  } catch (err) {
    const timedOut = err && err.name === "AbortError";
    console.error("chat request failed", err && err.name, err && err.message);
    return res.status(504).json({ error: timedOut ? "timeout" : "network_error", detail: timedOut ? "timeout" : "network" });
  } finally {
    clearTimeout(timeout);
  }
};
