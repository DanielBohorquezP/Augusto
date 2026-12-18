// Dominios de correo personal/gratuito. Se usan para exigir correo corporativo
// en el formulario de descarga de la guía PRIME-10.

// Marcas de correo gratuito. Se comparan contra la etiqueta de segundo nivel del
// dominio, así cubren todas sus variantes por país (hotmail.es, yahoo.com.mx,
// outlook.com.co, live.com.ar, yahoo.co.uk...).
const FREE_BRANDS = new Set([
  "gmail",
  "googlemail",
  "hotmail",
  "outlook",
  "live",
  "msn",
  "yahoo",
  "ymail",
  "rocketmail",
  "icloud",
  "me",
  "mac",
  "aol",
  "gmx",
  "mail",
  "zoho",
  "yandex",
  "proton",
  "protonmail",
  "pm",
  "tutanota",
  "tuta",
  "fastmail",
  "hey",
  "qq",
  "163",
  "126",
  "sina",
  "naver",
  "rediffmail",
  "inbox",
  "web",
  "libero",
  "orange",
  "wanadoo",
  "mailinator",
  "guerrillamail",
  "10minutemail",
  "tempmail",
  "yopmail",
  "sharklasers",
  "trashmail",
  "getnada",
  "maildrop",
]);

const SECOND_LEVEL_TLDS = new Set(["com", "co", "net", "org", "edu", "gov", "ac"]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailFormat(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isFreeEmailDomain(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1];
  if (!domain) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false;

  // dominio.tld  → etiqueta antes del TLD
  const sld = labels[labels.length - 2];
  if (FREE_BRANDS.has(sld)) return true;

  // dominio.com.co / dominio.co.uk → etiqueta anterior al sufijo compuesto
  if (labels.length >= 3 && SECOND_LEVEL_TLDS.has(sld)) {
    return FREE_BRANDS.has(labels[labels.length - 3]);
  }
  return false;
}

export const CORPORATE_EMAIL_ERROR =
  "Usa tu correo corporativo (no se admiten Gmail, Hotmail, Outlook ni similares)";
