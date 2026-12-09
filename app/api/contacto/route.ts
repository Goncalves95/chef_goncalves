import { NextRequest, NextResponse } from "next/server";

// Envia a mensagem do formulário para o teu email através do Resend (resend.com).
// Variáveis (Vercel, tipo Secret): RESEND_API_KEY, CONTACT_TO_EMAIL; opcional: CONTACT_FROM.

const hits = new Map<string, number[]>(); // limite simples por IP (por instância)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

const clean = (s: unknown, max: number) =>
  String(s ?? "").replace(/[\r\u0000]/g, "").trim().slice(0, max);

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "");
  const to = process.env.CONTACT_TO_EMAIL?.trim().replace(/^["']|["']$/g, "");
  if (!apiKey || !to) {
    return NextResponse.json({ ok: false, error: "O formulário ainda não está configurado." }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    return NextResponse.json({ ok: false, error: "Demasiadas mensagens. Tenta daqui a pouco." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Pedido inválido." }, { status: 400 });
  }

  // anti-spam: campo escondido preenchido ou envio rápido demais = robô (responde "ok" sem enviar)
  const sentAfter = now - Number(body.t || 0);
  if (clean(body.website, 100) || !(sentAfter > 3000)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const message = clean(body.message, 4000).replace(/\u0000/g, "");
  if (!name || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Confirma o nome, o email e a mensagem (mínimo 10 caracteres)." }, { status: 400 });
  }

  recent.push(now);
  hits.set(ip, recent);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM?.trim() || "Chef Goncalves <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Contacto do site: ${name}`,
      text: `Nome: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    // motivo real do Resend: fica nos logs da Vercel e na consola do navegador (não é segredo)
    console.error("Resend recusou o envio:", res.status, detail);
    return NextResponse.json(
      { ok: false, error: "Não foi possível enviar agora. Tenta mais tarde.", detail: `${res.status} ${detail}`.slice(0, 400) },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
