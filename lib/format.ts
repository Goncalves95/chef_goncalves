import type { Ingredient } from "./types";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const siteUrl = SITE_URL;

export const INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/chefgoncalves.oficial/";
export const TIKTOK = process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/@chefgoncalves.oficial";
export const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_URL || "";
export const RAIGON_URL = process.env.NEXT_PUBLIC_RAIGON_URL || "https://www.raigonlab.com/";

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@chefgoncalves.oficial";

const FRACTIONS: Array<[number, string]> = [
  [0.25, "1/4"],
  [1 / 3, "1/3"],
  [0.5, "1/2"],
  [2 / 3, "2/3"],
  [0.75, "3/4"],
];

export function formatAmount(n: number): string {
  if (n >= 10) return String(Math.round(n));
  const whole = Math.floor(n);
  const frac = n - whole;
  if (frac < 0.05) return String(whole);
  if (frac > 0.95) return String(whole + 1);
  for (const [value, label] of FRACTIONS) {
    if (Math.abs(frac - value) < 0.04) return whole ? `${whole} ${label}` : label;
  }
  return n.toFixed(1).replace(".", ",").replace(/,0$/, "");
}

/** "2 c. de sopa de óleo", "12 vieiras", "Sal e pimenta" */
export function ingredientText(item: Ingredient, factor = 1): string {
  const hasAmount = item.amount !== null && item.amount !== undefined;
  if (!hasAmount) return item.name;
  const amount = formatAmount(item.amount! * factor);
  return item.unit ? `${amount} ${item.unit} de ${item.name}` : `${amount} ${item.name}`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

export function isNew(iso: string, days = 14): boolean {
  return Date.now() - new Date(iso).getTime() < days * 24 * 60 * 60 * 1000;
}

export function youTubeId(url?: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]+)/);
      if (m) return m[2];
    }
  } catch {
    return null;
  }
  return null;
}

export function isoDuration(minutes?: number | null): string | undefined {
  if (!minutes) return undefined;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}`;
}
