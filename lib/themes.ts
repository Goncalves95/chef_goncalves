// Temas sazonais: tipos, calendário automático e escolha do tema ativo.
// Código puro (sem acesso a dados), usado no servidor e no navegador.

export const THEME_KEYS = ["natal", "ano-novo", "namorados", "namorados-br", "pascoa", "halloween"] as const;
export type ThemeKey = (typeof THEME_KEYS)[number];

export type SeasonalThemeDoc = {
  _id: string;
  title: string;
  theme: ThemeKey;
  startsAt: string; // ISO, instante absoluto
  endsAt: string; // ISO, exclusivo
  enabled?: boolean | null;
  bannerText?: string | null;
  bannerLink?: string | null;
};

export function isThemeKey(v: unknown): v is ThemeKey {
  return typeof v === "string" && (THEME_KEYS as readonly string[]).includes(v);
}

/** Tema ativo agora: dentro do intervalo, ativado, e o que começou mais recentemente. */
export function pickActive(list: SeasonalThemeDoc[], now: Date = new Date()): SeasonalThemeDoc | null {
  const t = now.getTime();
  let best: SeasonalThemeDoc | null = null;
  let bestStart = -Infinity;
  for (const th of list) {
    if (th.enabled === false) continue;
    const s = Date.parse(th.startsAt);
    const e = Date.parse(th.endsAt);
    if (!Number.isFinite(s) || !Number.isFinite(e)) continue;
    if (t >= s && t < e && s > bestStart) {
      best = th;
      bestStart = s;
    }
  }
  return best;
}

// ---------- calendário automático (hora da Suíça)

function zurichOffsetMin(at: Date): number {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Zurich",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const p: Record<string, string> = {};
  for (const part of f.formatToParts(at)) p[part.type] = part.value;
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((asUtc - at.getTime()) / 60000);
}

/** Meia-noite (hora da Suíça) do dia indicado; mês de 1 a 12. */
function zurichMidnight(y: number, m: number, d: number): Date {
  const guess = Date.UTC(y, m - 1, d, 0, 0, 0);
  return new Date(guess - zurichOffsetMin(new Date(guess)) * 60000);
}

/** Domingo de Páscoa (calendário gregoriano). */
function easter(y: number): { m: number; d: number } {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { m: month, d: day };
}

function defaultsForYear(y: number): SeasonalThemeDoc[] {
  const mk = (
    theme: ThemeKey,
    title: string,
    start: Date,
    end: Date,
    bannerText: string,
    bannerLink: string,
  ): SeasonalThemeDoc => ({
    _id: `auto-${theme}-${y}`,
    title,
    theme,
    startsAt: start.toISOString(),
    endsAt: end.toISOString(),
    enabled: true,
    bannerText,
    bannerLink,
  });
  const e = easter(y);
  return [
    mk("natal", "Natal", zurichMidnight(y, 12, 1), zurichMidnight(y, 12, 26), "Feliz Natal! As receitas para a ceia", "/categoria/natal"),
    mk("ano-novo", "Ano Novo", zurichMidnight(y, 12, 26), zurichMidnight(y + 1, 1, 11), `Feliz Ano Novo ${y + 1}! O menu para brindar`, "/categoria/ano-novo"),
    mk("namorados", "Dia dos Namorados", zurichMidnight(y, 2, 7), zurichMidnight(y, 2, 15), "Dia dos Namorados: um jantar a dois", "/categoria/dia-dos-namorados"),
    mk("namorados-br", "Dia dos Namorados (Brasil)", zurichMidnight(y, 6, 5), zurichMidnight(y, 6, 14), "Dia dos Namorados no Brasil: um jantar a dois", "/categoria/dia-dos-namorados"),
    mk("pascoa", "Páscoa", zurichMidnight(y, e.m, e.d - 14), zurichMidnight(y, e.m, e.d + 2), "Feliz Páscoa! Receitas para a mesa de festa", "/receitas"),
    mk("halloween", "Halloween", zurichMidnight(y, 10, 24), zurichMidnight(y, 11, 1), "Halloween: sabores de arrepiar", "/receitas"),
  ];
}

/**
 * Junta os temas criados no Studio com o calendário automático.
 * Se existir um tema do Studio para uma ocasião, esse substitui o automático dessa ocasião
 * (e, se estiver desativado, a ocasião fica desligada).
 */
export function buildThemes(custom: SeasonalThemeDoc[], now: Date = new Date()): SeasonalThemeDoc[] {
  const overridden = new Set(custom.map((t) => t.theme));
  const y = now.getUTCFullYear();
  const auto = [y - 1, y, y + 1].flatMap(defaultsForYear).filter((t) => !overridden.has(t.theme));
  return [...custom, ...auto];
}
