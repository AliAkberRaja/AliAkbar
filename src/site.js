// One place for every contact detail and external link used across the site.

export const EMAIL = "aliakberraja@gmail.com";

// WhatsApp number in international format, digits only.
export const WHATSAPP_NUMBER = "971524174163";
export const WHATSAPP_DISPLAY = "+971 52 417 4163";

export const LINKEDIN_URL = "https://www.linkedin.com/in/ali-akbar-raja/";
export const GITHUB_URL = "https://github.com/AliAkberRaja";

export const POWER_BI_CERT_URL =
  "https://learn.microsoft.com/api/credentials/share/en-us/AliAkbar-3831/1D7E44580436561C?sharingId";

// Live Power BI report shown in the Work section.
// NOTE: this is an organisation embed link (autoAuth), so visitors outside the
// tenant are asked to sign in. Replace it with a "Publish to web" link
// (https://app.powerbi.com/view?r=...) to make the report public.
export const POWER_BI_EMBED_URL =
  "https://app.fabric.microsoft.com/reportEmbed?reportId=e7a1a029-5f03-4fdd-ba90-1a5dd6eb8979&autoAuth=true&ctid=aca1b4c9-ae7b-4105-8706-5104a1c9716d";

// To offer a CV download: put the PDF in the /public folder and set its file
// name here, e.g. "Ali_Akbar_Resume.pdf". Leave empty to hide the button.
export const CV_FILE = "";

export function cvUrl() {
  return CV_FILE ? `${import.meta.env.BASE_URL}${CV_FILE}` : "";
}

export function whatsappUrl(message = "Hi Ali, I found your portfolio and would like to discuss a project.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject = "", body = "") {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${EMAIL}${params.length ? `?${params.join("&")}` : ""}`;
}
