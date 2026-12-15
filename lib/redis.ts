// Cliente mínimo do Upstash Redis (API REST), sem dependências.
// Variáveis (Vercel): UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (ou KV_REST_API_URL + KV_REST_API_TOKEN,
// que é como a integração da Vercel as cria).
const strip = (v?: string) => v?.trim().replace(/^["']|["']$/g, "");
const URL_ = strip(process.env.UPSTASH_REDIS_REST_URL) || strip(process.env.KV_REST_API_URL);
const TOKEN = strip(process.env.UPSTASH_REDIS_REST_TOKEN) || strip(process.env.KV_REST_API_TOKEN);

export const hasRedis = Boolean(URL_ && TOKEN);

type Cmd = (string | number)[];
type Opts = { revalidate?: number };

function init(body: unknown, opts?: Opts): RequestInit & { next?: { revalidate: number } } {
  const base = { method: "POST", headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(body) };
  return opts?.revalidate ? { ...base, next: { revalidate: opts.revalidate } } : { ...base, cache: "no-store" };
}

export async function redis<T = unknown>(cmd: Cmd, opts?: Opts): Promise<T> {
  if (!hasRedis) throw new Error("Redis não configurado");
  const res = await fetch(URL_!, init(cmd, opts));
  const j = (await res.json()) as { result?: T; error?: string };
  if (!res.ok || j.error) throw new Error(j.error || `Redis ${res.status}`);
  return j.result as T;
}

export async function redisPipeline(cmds: Cmd[]): Promise<unknown[]> {
  if (!hasRedis) throw new Error("Redis não configurado");
  const res = await fetch(`${URL_}/pipeline`, init(cmds));
  const j = (await res.json()) as { result?: unknown; error?: string }[];
  if (!res.ok || !Array.isArray(j)) throw new Error(`Redis ${res.status}`);
  return j.map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}
