// Chat endpoint for the site's assistant. Runs on Vercel as a serverless
// function, so the model API key stays on the server and never reaches the
// browser.
//
//   GET  /api/chat  -> { enabled: boolean }   (lets the site hide the widget)
//   POST /api/chat  -> { reply: string }      body: { messages: [{ role, content }] }
//
// It speaks the OpenAI-style "chat completions" format. The default provider
// is OpenRouter; any other provider with the same format can be used by
// changing environment variables alone:
//
//   OPENROUTER_API_KEY (or CHAT_API_KEY)  required; the widget stays hidden without it
//   CHAT_MODEL            default "google/gemma-4-31b-it:free"
//   CHAT_FALLBACK_MODELS  comma-separated, tried in order after CHAT_MODEL
//   CHAT_BASE_URL         default "https://openrouter.ai/api/v1"

const { SYSTEM_PROMPT } = require("./_knowledge");

// Trim spaces and stray quotes: a key pasted as "abc" (with the quotes) or
// with a trailing space is rejected by the provider.
const API_KEY = (process.env.OPENROUTER_API_KEY || process.env.CHAT_API_KEY || "").trim().replace(/^["']+|["']+$/g, "");
const MODEL = process.env.CHAT_MODEL || "google/gemma-4-31b-it:free";
const DEFAULT_BASE_URL = "https://openrouter.ai/api/v1";
const BASE_URL = (process.env.CHAT_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
const IS_OPENROUTER = BASE_URL.includes("openrouter.ai");

// Models tried in order when the one before is overloaded, unavailable or
// slow. Free models are shared capacity, so one model alone is not dependable.
// "openrouter/free" is OpenRouter's own router across whatever free models are
// up; it is last because it may pick a small model that follows rules less well.
// Override with CHAT_FALLBACK_MODELS (comma-separated; empty string for none).
const FALLBACK_MODELS = (
  process.env.CHAT_FALLBACK_MODELS !== undefined
    ? process.env.CHAT_FALLBACK_MODELS
    : IS_OPENROUTER
      ? "z-ai/glm-5.3:free,nvidia/nemotron-3.5-lightning:free,openrouter/free"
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
// Many models "think" before answering, and that thinking counts toward the
// output cap. A cap that is too low is spent entirely on thinking and the
// reply comes back empty, so keep this generous. Answer length is controlled
// by the system prompt and, as a hard stop, by MAX_REPLY_CHARS below.
const MAX_OUTPUT_TOKENS = 4096;
const MAX_REPLY_CHARS = 480; // visible answer; longer replies are cut at a sentence end
const REASONING_EFFORT = process.env.CHAT_REASONING_EFFORT || "low"; // less thinking: faster replies
const TOTAL_BUDGET_MS = 26000; // all attempts together; keep below maxDuration in vercel.json
const ATTEMPT_TIMEOUT_MS = 12000; // one slow model must not use up the whole budget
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
    if (IS_OPENROUTER) body.reasoning = { effort: REASONING_EFFORT, exclude: true };
    else body.reasoning_effort = REASONING_EFFORT;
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

// One attempt with its own time limit. Resolves to a Response, or to null
// when the model did not answer in time.
async function attempt(model, messages, tuned, deadline) {
  const ms = Math.min(ATTEMPT_TIMEOUT_MS, deadline - Date.now());
  if (ms < 1500) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const response = await callModel(model, messages, controller.signal, tuned);
    // Read the body inside the time limit; return it as a plain object.
    const text = await response.text();
    return { ok: response.ok, status: response.status, text };
  } catch (err) {
    if (err && err.name === "AbortError") return null;
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Turn the model's output into a short plain-text answer, whatever it sent.
function tidyReply(raw) {
  let text = String(raw || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "") // some models inline their reasoning
    .replace(/\*\*|__|`/g, "") // markdown emphasis and code marks
    .replace(/^\s{0,3}#{1,6}\s+/gm, "") // headings
    .replace(/^\s*[-*\u2022]\s+/gm, "") // bullets
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .trim();
  if (text.length <= MAX_REPLY_CHARS) return text;

  // Too long: keep whole sentences that fit. Phone numbers and emails contain
  // no ". " so they are not split.
  const cut = text.slice(0, MAX_REPLY_CHARS);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (end > 120) return cut.slice(0, end + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "...";
}

// Pull the answer out of a chat-completions response body.
function extractReply(bodyText) {
  let data = null;
  try {
    data = JSON.parse(bodyText);
  } catch (err) {
    return { reply: "", reason: "bad_json" };
  }
  const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
  const content = choice && choice.message ? choice.message.content : "";
  // Usually a string; some providers return a list of text parts instead.
  const reply = tidyReply(
    Array.isArray(content)
      ? content.map((part) => (part && typeof part.text === "string" ? part.text : "")).join("")
      : typeof content === "string"
        ? content
        : ""
  );
  // OpenRouter can report a provider failure inside a 200 response.
  const reason = (data && data.error && "provider_error") || (choice && choice.finish_reason) || "none";
  return { reply, reason };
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

  const deadline = Date.now() + TOTAL_BUDGET_MS;

  try {
    let upstream = null;
    let timedOut = false;
    let emptyReason = "";
    for (const model of MODELS) {
      let result = await attempt(model, messages, true, deadline);
      if (result && result.status === 400) {
        console.error("chat: tuned request rejected, retrying plain:", model, result.text.slice(0, 300));
        result = await attempt(model, messages, false, deadline);
      }
      if (!result) {
        timedOut = true;
        console.error("chat: model too slow, trying next:", model);
        continue;
      }
      upstream = result;
      if (result.ok) {
        const { reply, reason } = extractReply(result.text);
        if (reply) return res.status(200).json({ reply });
        emptyReason = reason;
        console.error("chat: empty reply, trying next:", model, reason, result.text.slice(0, 300));
        continue;
      }
      if (!TRY_NEXT_STATUSES.has(result.status)) break;

      // The provider's message goes to the Vercel function logs only.
      console.error("chat: model unavailable, trying next:", model, result.status, result.text.slice(0, 300));
    }

    // Nothing usable came back. The visitor gets a short code saying which
    // kind of failure it was: 401/403 bad key, 402 no credit, 404 unknown model
    // or blocked by the account's privacy settings, 429 quota, 503 overloaded.
    if (!upstream) {
      return res.status(504).json({ error: "timeout", detail: timedOut ? "timeout" : "no_model" });
    }
    if (upstream.ok) {
      return res.status(502).json({ error: "empty_reply", detail: `finish_${emptyReason}` });
    }
    console.error("chat: all models failed", upstream.status, upstream.text.slice(0, 500));
    const busy = upstream.status === 429 || upstream.status === 503;
    return res.status(busy ? 429 : 502).json({
      error: busy ? "rate_limited" : "upstream_error",
      detail: `upstream_${upstream.status}`,
    });
  } catch (err) {
    console.error("chat request failed", err && err.name, err && err.message);
    return res.status(504).json({ error: "network_error", detail: "network" });
  }
};
