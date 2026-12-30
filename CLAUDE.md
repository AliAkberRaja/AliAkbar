# Ali Akbar — portfolio website

Single-page portfolio for Ali Akbar, a software and data engineer in Dubai. Its job is to win **freelance clients**; recruiters are a secondary audience. The positioning is "I solve business problems with software and data" across full-stack applications, data engineering, BI and mobile. It is deliberately not a dashboard-only portfolio.

## Keep this file current

The owner wants this file to carry the project's history so that a fresh clone gives Claude full context. **At the end of every working session, update "Current status", "Open items" and add an entry to "Session log".** Record decisions and their reasons, not a list of files touched (git has that).

## Stack and commands

- React 18 + Vite 4 + Tailwind 3, plain JavaScript (JSX). No router, no state library.
- `npm install`, then `npm start` (dev server on port 3000) or `npm run build` (outputs `dist/`).
- Icons: `lucide-react` (pinned 0.263) and `react-icons/si` (5.7). Brand icons for Microsoft and Amazon products are not in this `react-icons` version; use a generic lucide icon for Azure, AWS and Fabric.
- Hosting: Vercel, auto-deploying from `main` of `github.com/AliAkberRaja/AliAkbar`. Database: Supabase.
- **Do not add npm packages casually.** The Supabase client is a small `fetch` wrapper on purpose.

## Structure

Page order is set in `src/App.jsx`: Hero, Marquee, Problems, Services, Work, Testimonials, Process, About, Experience, Toolbox, FAQ, Contact, Footer, floating WhatsApp button, chat assistant.

| File | Holds |
|---|---|
| `src/site.js` | Every contact detail and external link. Change links here only. |
| `src/motion.jsx` | Shared animation primitives: `Reveal`, `RevealText`, `CountUp`, `useInView`, `useScrollFrame`, `useSpotlight`. |
| `src/ui.jsx` | Colour constants (each one a `var(--…)` reference) and `SectionHeading` (eyebrow, numbered index, word-reveal title). |
| `src/theme.jsx` | Theme list, `setTheme`, `useTheme`, and the `ThemeToggle` button in the nav. |
| `src/index.css` | All custom styling, grouped by section, with design tokens in `:root`. |
| `src/navbar_hero.jsx` | `Navbar`, `Hero`, `Marquee`, and `NAV_LINKS`. |
| `src/particle-sphere.jsx` | Hero canvas: a particle orb that morphs into a column chart and back. |
| `src/problems.jsx` | "Problems I Solve" cards; also renders the kinetic banner. |
| `src/services.jsx` | Four service cards. |
| `src/selected_work.jsx` | Project data, category filters, case-study accordions, live Power BI demo. |
| `src/testimonials.jsx` | Loaded from Supabase; hidden when there are none. |
| `src/process.jsx` | "How I Work" steps and the FAQ. |
| `src/about.jsx` | Portrait, bio, stats; exports `KineticBanner`. |
| `src/experience.jsx` | Scroll-filled timeline, education, certifications. |
| `src/tech-stack.jsx` | Toolbox grouped by area. |
| `src/contact.jsx` | Contact form, direct links, `Footer`, `WhatsAppButton`. |
| `src/chatbot.jsx` | Chat widget. Hidden unless `GET /api/chat` reports a key is configured. |
| `api/chat.js` | Vercel serverless function that calls the model. CommonJS, no dependencies. |
| `api/_knowledge.js` | The assistant's system prompt: its rules and everything it knows about Ali. |
| `src/supabase.js` | REST calls: `saveEnquiry`, `getTestimonials`, `hasDatabase`. |
| `supabase/schema.sql` | Tables and row-level security policies. |
| `inspo/DESIGN.md` | The design reference the site follows. |

## Design rules

The visual system is "Auros" in `inspo/DESIGN.md`. Read it before any visual change. The rules that matter most:

- In the dark theme, colours come only from the teal surface stack (`#011d1c`, `#012624`, `#003734`), white, silver, mist, aqua `#cbfffc`, and lavender `#fde9ff` for large numbers. No other hues.
- **Never hard-code a colour in a component or a CSS rule.** Use the variables in `index.css` (or the constants in `ui.jsx`, which point at them). For a tint at some opacity use the channel variables, e.g. `rgb(var(--ink-rgb) / 0.1)`. A literal colour will be wrong in every theme but one.
- Sections alternate between abyss and deep backgrounds. Check neighbours when adding or moving a section, and renumber the `index` props on `SectionHeading`.
- Two corner radii only: 16px for cards, 6px for small elements. No drop shadows. Headings are weight 500.
- The aurora gradient is for primary buttons and the kinetic banner only.

## Themes

- A theme is a block of variable values in `index.css` selected by `<html data-theme="…">`. Dark ("Auros") is the default and the brand look; light is the alternative. The visitor's choice is stored in `localStorage` under `theme`, and an inline script in `index.html` applies it before first paint.
- The site deliberately does **not** follow the operating system's light/dark setting: dark is the designed experience, and light is an opt-in.
- To add a theme: add a `[data-theme="<id>"]` block defining every variable the dark block defines, add it to `THEMES` in `src/theme.jsx`, and add a palette entry in `src/particle-sphere.jsx` (the canvas cannot read CSS variables cheaply, so it keeps its own).
- Variable names are historical: `--color-liquid-abyss` means "page canvas", `--color-platinum` means "heading text", `--color-aqua` means "accent". In the light theme they hold light-theme values, so read them by role, not by name.

## Motion rules

- Use the primitives in `src/motion.jsx`. Do not write new per-section observers.
- Scroll-linked motion writes styles straight to the DOM inside `useScrollFrame`; it must not go through React state on every frame.
- Put `Reveal` on a wrapper and hover transforms on a child, otherwise their `transition` properties fight.
- Everything must respect `prefers-reduced-motion` (see the block at the end of `index.css`).

## Content rules

- **Never invent facts, figures, clients or testimonials.** Ali's resume is the source for experience, projects and numbers. If a claim is not in the resume or stated by Ali, ask.
- The three Power BI case studies are anonymized on purpose. Phoenix Yacht Management and Comtrac are named because the resume names them.
- Business terms on the site (free 30-minute first call, reply within one business day, fixed quote or monthly billing, NDA, source-code handover) were drafted by Claude and are awaiting Ali's confirmation.

## Database and environment

- Two build-time variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Only the public anon or publishable key may be used; never the `service_role` key.
- Without them `hasDatabase` is false: the contact form falls back to opening WhatsApp or email, and testimonials stay hidden. Keep that fallback working.
- `enquiries`: visitors can insert, nobody can read through the public key. `testimonials`: public read where `approved = true`. Ali manages both in the Supabase dashboard.
- `vite.config.js` fills `%SITE_URL%` in `index.html` from `SITE_URL` or Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, and removes those lines when neither is set.

## Chat assistant

- **Provider: OpenRouter, free models** (2026-12-30). Ali first chose a free Google Gemini key, but its free models kept returning `503` (overloaded), so he switched to his OpenRouter key. `api/chat.js` uses the OpenAI-style chat-completions format, so another provider needs only `CHAT_BASE_URL`, `CHAT_MODEL` and a key.
- The key is server-side only (`OPENROUTER_API_KEY`, or `CHAT_API_KEY`; never `VITE_`-prefixed). `GEMINI_API_KEY` is no longer read.
- Models: `CHAT_MODEL` (default `google/gemma-4-31b-it:free`), then `CHAT_FALLBACK_MODELS` (default `z-ai/glm-5.3:free`, `nvidia/nemotron-3.5-lightning:free`, `openrouter/free`). The function moves to the next model on 404/429/5xx, on an empty reply, or when a model takes longer than 12 seconds; all attempts share a 26-second budget. These IDs came from OpenRouter's live model list on 2026-12-30; free models come and go, so on `upstream_404` check `https://openrouter.ai/api/v1/models` for current `:free` IDs. Keep at least one fallback.
- **`api/_knowledge.js` duplicates site content by hand.** When a project, service, figure or contact detail changes in `src/`, update it there too. The same content rule applies: resume facts only, nothing invented, no prices.
- **Answer length** (Ali's request): the prompt asks for one to three sentences, about 50 words, and `tidyReply` in `api/chat.js` strips markdown and cuts anything over 480 characters at a sentence end. Change both together.
- **Personal details** (Ali's request, verbatim: "donot let it share too much personal data except the email or phone"): the assistant may give only the email and the phone/WhatsApp number. Claude read this as "professional background stays, private details go", so GPA, employer cities and the LinkedIn/GitHub addresses were removed from the prompt and a rule refuses age, nationality, address, family, salary and similar. Do not add such details to `_knowledge.js`; what is not in the prompt cannot leak.
- Many models think before answering and thinking counts toward `max_tokens`. An early 1,200-token cap made every answer fail. The cap is 4,096 with low reasoning effort; do not lower it to shorten answers. If the provider rejects the tuned request with a 400, the function retries once without the optional parameters.
- When the widget shows its generic error, the bubble itself shows an "Error code" line and the response body carries the same `detail` code (`upstream_401` bad key, `upstream_402` no credit, `upstream_404` unknown model or blocked by the OpenRouter account's privacy settings, `upstream_429` quota, `timeout`, `finish_length`, ...), and the provider's message is in the Vercel function logs.
- Guardrails: same-origin check, 600-character messages, last 12 messages sent, 20 requests per 10 minutes per IP (in-memory, best effort), 20 questions per visit in the widget. Replies are non-streaming plain text.
- `/api` only exists on Vercel (or `vercel dev`). Under `npm start` the widget stays hidden.

## Current status

- Ali reports Vercel is set up (2026-12-30). Claude has not seen a build log or the live site.
- The light theme was written without being viewed. It needs a visual pass: contrast of cards on the canvas, the hero orb, the portrait wash, and the aurora buttons are the likeliest spots.
- The redesign, repositioning, Supabase wiring, sharing metadata and themes are written but **have never been built or viewed locally**: the development machine used so far has no Node.js. The first Vercel deploy is the first real build. Expect small fixes.
- Vercel project: `ali-akbar` under `rajaali11250-5749s-projects`. The `*-projects.vercel.app` addresses are behind Vercel Authentication, so Claude cannot call them; Ali must supply the public production address for any live test. The repository's "homepage" field points to a dead address (`ali-akbar-two.vercel.app`).
- GitHub Pages also publishes this repo at `aliakberraja.github.io/AliAkbar/`. `/api` does not exist there, so the chat widget is hidden on that copy and database features depend on what was built in.
- `dist/` in git is a stale build from before the redesign and is ignored going forward.

## Open items

Waiting on Ali:
- `OPENROUTER_API_KEY` added in Vercel (or the old Gemini value in `CHAT_API_KEY` replaced with the OpenRouter key) and a redeploy. A Gemini key left in place gives `upstream_401`.
- Whether LinkedIn and GitHub links should be shareable by the assistant (currently not, per the email-and-phone-only instruction).
- Supabase project, `supabase/schema.sql` run, and the two environment variables added in Vercel.
- A public Power BI "Publish to web" link. The current `POWER_BI_EMBED_URL` is an organisation embed that asks outside visitors to sign in.
- CV PDF placed in `public/` and its name set in `CV_FILE` in `src/site.js` (the download button is hidden until then).
- Real testimonials (quote, name, role, company) added as rows in Supabase.
- Verification links for the certifications other than Power BI. The Power BI link ends in `?sharingId` with no value and may be truncated.
- Confirmation or edits of the drafted business terms.

Possible next steps:
- Chat assistant follow-ups: streaming replies; a durable rate limit (for example a Supabase counter) in place of the in-memory one; saving conversations, which would need a privacy note.
- Email notification when a new enquiry arrives (needs an email service or a Supabase webhook).
- Projects editable from the Supabase dashboard instead of the array in `selected_work.jsx`.
- `sitemap.xml` once the final domain is known.

## Session log

- **2026-12-30 — Redesign.** Replaced the copy-pasted fade animations with a shared motion system, rebuilt the nav (scroll state, active section, progress line), replaced the off-palette hero chart with the particle orb, added the scroll-filled experience timeline, grouped toolbox, and alternating section backgrounds.
- **2026-12-30 — Repositioning.** Ali asked to move from "Power BI specialist" to solving problems across software and data, aimed at freelance clients. Added Problems, four equal Services, seven projects with filters, live Power BI demo, Process, FAQ, portrait and social links, contact form, and floating WhatsApp button. Centralised links in `src/site.js`.
- **2026-12-30 — Supabase and Vercel.** Added the fetch-based Supabase layer, schema with row-level security, database-backed enquiries and testimonials, and `.env.example`.
- **2026-12-30 — Sharing and search.** Added the link-preview image (`public/og-image.png`), Open Graph and Twitter tags, canonical link, Person structured data, `robots.txt`, and the `%SITE_URL%` build step. Created this file.
- **2026-12-30 — Themes.** Ali asked for a dark/light toggle or multiple themes. Moved every colour to CSS variables, added a light theme and a nav toggle (`src/theme.jsx`), and made the hero orb theme-aware. Chose a two-theme toggle built so that more themes can be added as data, and kept dark as the default regardless of system setting.
- **2026-12-30 — Chat assistant.** Built the assistant on a Vercel function with a provider-neutral chat-completions call defaulting to Gemini, a fixed knowledge prompt, guardrails against abuse and off-topic use, and a widget that hides itself when no key is set. No conversations are stored.
- **2026-12-30 — Chat fix.** Ali reported the live widget answering every question with its generic error. Cause not confirmed from logs; most likely the output cap being consumed by Gemini's mandatory thinking. Raised the cap, set low reasoning effort, added a plain retry on 400, a 30-second function limit (`vercel.json`), and diagnostic codes.
- **2026-12-30 — Chat still failing.** After the cap fix was deployed (commit 0150b54, Vercel build succeeded) Ali still got the generic error. Claude could not reach the protected deployment to read the failure, so the widget now prints the error code, the key is trimmed of stray quotes and spaces, and array-shaped replies are accepted. Cause still unknown pending the code from Ali.
- **2026-12-30 — Chat cause found.** The widget reported `upstream_503`: Gemini's free `gemini-3.8-flash` was overloaded. Key and configuration were fine. Added the model fallback chain.
- **2026-12-30 — OpenRouter, shorter answers, privacy.** Ali dropped Gemini for his OpenRouter key and asked for concise answers and no personal data beyond email and phone. Switched the defaults to OpenRouter free models with per-model timeouts and empty-reply fallback, added the server-side length cut, and removed personal details from the knowledge prompt. Ali then confirmed it live: short answers, contact limited to email and phone. One question failed with `upstream_502` and worked when asked again, so the widget now retries once quietly on 502/504 before showing an error.
