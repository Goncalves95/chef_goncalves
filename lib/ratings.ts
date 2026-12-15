import { hasRedis, redis } from "./redis";

export type RatingSummary = { count: number; average: number };

/** Só mostramos/enviamos ao Google a nota a partir deste número de votos. */
export const MIN_VOTES = 3;

export function summarize(sum: unknown, count: unknown): RatingSummary {
  const c = Number(count) || 0;
  const s = Number(sum) || 0;
  return { count: c, average: c ? s / c : 0 };
}

export async function getRating(slug: string): Promise<RatingSummary | null> {
  if (!hasRedis) return null;
  try {
    const r = await redis<(string | null)[]>(["HMGET", `rating:${slug}`, "sum", "count"], { revalidate: 60 });
    return summarize(r?.[0], r?.[1]);
  } catch (e) {
    console.error("Falha a ler avaliações:", e);
    return null;
  }
}
