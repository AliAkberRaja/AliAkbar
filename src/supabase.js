// Minimal Supabase client. It talks to the project's REST API with fetch, so
// no extra package is needed. The site works without it: when the two
// environment variables below are missing, `hasDatabase` is false and every
// feature that needs the database falls back or hides itself.
//
// VITE_SUPABASE_URL       e.g. https://abcdefgh.supabase.co
// VITE_SUPABASE_ANON_KEY  the project's public "anon" / "publishable" key
//
// That key is meant to be public. What visitors can and cannot do is decided
// by the row-level security policies in supabase/schema.sql, never by hiding the key.

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const hasDatabase = Boolean(SUPABASE_URL && SUPABASE_KEY);

async function request(path, options = {}) {
  if (!hasDatabase) throw new Error("Database is not configured");

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Database request failed (${response.status})`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// Stores one contact-form submission. Visitors may insert but never read.
export function saveEnquiry({ name, company, contact, need, details }) {
  return request("enquiries", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      name: name.trim(),
      company: company.trim() || null,
      contact: contact.trim(),
      need,
      details: details.trim(),
    }),
  });
}

// Returns the testimonials marked as approved, in display order.
export function getTestimonials() {
  return request("testimonials?select=id,quote,name,role,company&approved=eq.true&order=sort_order.asc,created_at.asc");
}
