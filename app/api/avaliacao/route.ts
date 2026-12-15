import { createHash } from "node:crypto";
import { createClient } from "@sanity/client";
import { NextRequest, NextResponse } from "next/server";
import { getRecipe } from "@/lib/data";
import { hasRedis, redis, redisPipeline } from "@/lib/redis";
import { summarize } from "@/lib/ratings";
import { dataset, projectId } from "@/lib/sanity";

// Recebe uma avaliação (1 a 5 estrelas) e, opcionalmente, um comentário que fica pendente no Sanity até o aprovares.
// Variáveis (Vercel): UPSTASH_REDIS_REST_URL/TOKEN (ou KV_REST_API_*), SANITY_WRITE_TOKEN (comentários),
// RATING_SALT (frase secreta para cifrar a rede), opcional TURNSTILE_SECRET_KEY, RESEND_API_KEY + CONTACT_TO_EMAIL (aviso).

const clean = (s: unknown, max: number) =>
  String(s ?? "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
const strip = (v?: string) => v?.trim().replace(/^["']|["']$/g, "");
const json = (body: object, status = 200) => NextResponse.json(body, { status });

async function turnstileOk(token: string, ip: string): Promise<boolean> {
  const secret = strip(process.env.TURNSTILE_SECRET_KEY);
  if (!secret) return true; // proteção opcional
  if (!token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    return Boolean(((await r.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!hasRedis) return json({ ok: false, error: "As avaliações ainda não estão ativas." }, 503);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Pedido inválido." }, 400);
  }

  // robô: campo escondido preenchido ou envio rápido demais (responde "ok" sem contar)
  if (clean(body.website, 100) || !(Date.now() - Number(body.t || 0) > 2500)) return json({ ok: true, ignored: true });

  const slug = clean(body.slug, 100);
  const stars = Math.round(Number(body.stars));
  if (!/^[a-z0-9-]+$/.test(slug) || !(stars >= 1 && stars <= 5)) return json({ ok: false, error: "Avaliação inválida." }, 400);
  const recipe = await getRecipe(slug);
  if (!recipe) return json({ ok: false, error: "Receita não encontrada." }, 404);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "?";
  if (!(await turnstileOk(clean(body.turnstile, 2048), ip))) return json({ ok: false, error: "Não conseguimos confirmar que és uma pessoa. Tenta outra vez." }, 400);

  // a rede nunca é guardada em claro: só uma versão cifrada, que expira
  const salt = strip(process.env.RATING_SALT) || strip(process.env.REVALIDATE_SECRET) || "chef-goncalves";
  const who = createHash("sha256").update(`${salt}|${ip}`).digest("hex").slice(0, 32);

  try {
    const [hits] = (await redisPipeline([["INCR", `rl:${who}`], ["EXPIRE", `rl:${who}`, 3600, "NX"]])) as [number];
    if (hits > 12) return json({ ok: false, error: "Demasiadas tentativas. Tenta daqui a pouco." }, 429);

    // um voto por rede e por receita, durante 30 dias
    const fresh = await redis<string | null>(["SET", `vote:${slug}:${who}`, 1, "NX", "EX", 60 * 60 * 24 * 30]);
    if (!fresh) return json({ ok: false, already: true, error: "Já avaliaste esta receita. Obrigado!" }, 409);

    const [, , r] = (await redisPipeline([
      ["HINCRBY", `rating:${slug}`, "sum", stars],
      ["HINCRBY", `rating:${slug}`, "count", 1],
      ["HMGET", `rating:${slug}`, "sum", "count"],
    ])) as [unknown, unknown, (string | null)[]];
    const summary = summarize(r?.[0], r?.[1]);

    // comentário opcional: fica por aprovar no Sanity
    const text = clean(body.comment, 1200);
    let pending = false;
    let commentFailed = false;
    const token = strip(process.env.SANITY_WRITE_TOKEN);
    if (text.length >= 5 && !(token && projectId)) {
      commentFailed = true;
      console.error("Comentário não guardado: falta SANITY_WRITE_TOKEN ou NEXT_PUBLIC_SANITY_PROJECT_ID neste deploy.", { token: Boolean(token), projectId: Boolean(projectId) });
    }
    if (text.length >= 5 && token && projectId) {
      const name = clean(body.name, 60) || "Visitante";
      try {
        const writer = createClient({ projectId, dataset, apiVersion: "2025-01-01", token, useCdn: false });
        await writer.create({ _type: "comment", recipeSlug: slug, recipeTitle: recipe.title, name, text, stars, approved: false, createdAt: new Date().toISOString() });
        pending = true;
        const apiKey = strip(process.env.RESEND_API_KEY);
        const to = strip(process.env.CONTACT_TO_EMAIL);
        if (apiKey && to) {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
              from: strip(process.env.CONTACT_FROM) || "Chef Goncalves <onboarding@resend.dev>",
              to: [to],
              subject: `Comentário novo para aprovar: ${recipe.title}`,
              text: `${name} (${stars} estrelas) em "${recipe.title}":\n\n${text}\n\nAprova no Studio, em Comentários, marcando "Aprovado".`,
            }),
          }).catch(() => undefined);
        }
      } catch (e) {
        commentFailed = true;
        console.error("Falha a guardar o comentário:", e instanceof Error ? e.message : e);
      }
    }
    return json({ ok: true, summary, pending, commentFailed });
  } catch (e) {
    console.error("Falha na avaliação:", e);
    return json({ ok: false, error: "Não foi possível guardar agora. Tenta mais tarde." }, 502);
  }
}
