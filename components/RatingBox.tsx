"use client";
import { useEffect, useRef, useState } from "react";

type Summary = { count: number; average: number };
const MIN_VOTES = 3;
const SITEKEY = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY;

function Stars({ value, size = 22 }: { value: number; size?: number }) {
  return (
    <span className="stars" aria-hidden style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={value >= i - 0.25 ? "on" : value >= i - 0.75 ? "half" : ""}>★</span>
      ))}
    </span>
  );
}

export default function RatingBox({ slug, initial }: { slug: string; initial: Summary | null }) {
  const [summary, setSummary] = useState<Summary>(initial ?? { count: 0, average: 0 });
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "already" | "error">("idle");
  const [message, setMessage] = useState("");
  const t0 = useRef(0);

  useEffect(() => {
    t0.current = Date.now();
    try {
      if (localStorage.getItem(`voted:${slug}`)) setState("already");
    } catch {}
    if (SITEKEY && !document.getElementById("cf-turnstile-js")) {
      const s = document.createElement("script");
      s.id = "cf-turnstile-js"; s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js"; s.async = true;
      document.head.appendChild(s);
    }
  }, [slug]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!stars) { setMessage("Escolhe de 1 a 5 estrelas."); setState("error"); return; }
    const f = new FormData(e.currentTarget);
    const typed = String(f.get("comment") ?? "").trim();
    if (typed && typed.length < 5) { setMessage("O comentário é muito curto (mínimo 5 caracteres). Escreve um pouco mais ou deixa-o vazio."); setState("error"); return; }
    setState("sending"); setMessage("");
    try {
      const res = await fetch("/api/avaliacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug, stars, t: t0.current, website: f.get("website"), name: f.get("name"), comment: f.get("comment"),
          turnstile: f.get("cf-turnstile-response"),
        }),
      });
      const j = await res.json();
      if (j.ok) {
        try { localStorage.setItem(`voted:${slug}`, "1"); } catch {}
        if (j.summary) setSummary(j.summary);
        setMessage(
          j.commentFailed
            ? "A tua nota ficou guardada, obrigado! Mas não conseguimos guardar o comentário agora."
            : j.pending
              ? "Obrigado! A avaliação já conta e o comentário aparece depois de aprovado."
              : "Obrigado pela tua avaliação!",
        );
        setState("done");
      } else if (j.already) {
        try { localStorage.setItem(`voted:${slug}`, "1"); } catch {}
        setMessage(j.error); setState("already");
      } else { setMessage(j.error || "Não foi possível enviar."); setState("error"); }
    } catch { setMessage("Não foi possível enviar. Tenta mais tarde."); setState("error"); }
  }

  const enough = summary.count >= MIN_VOTES;
  const shown = hover || stars;
  return (
    <div className="rating-box">
      <div className="rating-sum">
        {enough ? (
          <>
            <Stars value={summary.average} />
            <b>{summary.average.toFixed(1).replace(".", ",")}</b>
            <span>({summary.count} avaliações)</span>
          </>
        ) : (
          <span>{summary.count ? `${summary.count} ${summary.count === 1 ? "avaliação" : "avaliações"}` : "Ainda sem avaliações. Sê o primeiro!"}</span>
        )}
      </div>

      {state === "done" || state === "already" ? (
        <p className="rating-msg">{message || "Já avaliaste esta receita. Obrigado!"}</p>
      ) : (
        <form onSubmit={onSubmit} className="rating-form">
          <p className="rating-q">Fizeste esta receita? Dá-lhe uma nota:</p>
          <div className="rating-pick" role="radiogroup" aria-label="Nota de 1 a 5 estrelas" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={stars === i} aria-label={`${i} ${i === 1 ? "estrela" : "estrelas"}`}
                className={shown >= i ? "on" : ""} onMouseEnter={() => setHover(i)} onClick={() => setStars(i)}>★</button>
            ))}
          </div>
          <input name="name" placeholder="O teu nome (opcional)" maxLength={60} autoComplete="given-name" />
          <textarea name="comment" placeholder="Queres deixar um comentário? Aparece depois de eu aprovar." maxLength={1200} rows={3} />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
          {SITEKEY && <div className="cf-turnstile" data-sitekey={SITEKEY} data-language="pt" />}
          <button className="btn small" disabled={state === "sending"}>{state === "sending" ? "A enviar…" : "Enviar avaliação"}</button>
          {state === "error" && <p className="rating-err" role="alert">{message}</p>}
        </form>
      )}
    </div>
  );
}
