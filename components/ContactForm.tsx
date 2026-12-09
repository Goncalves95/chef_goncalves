"use client";

import { useRef, useState } from "react";

export default function ContactForm() {
  const started = useRef(Date.now());
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
          website: form.get("website"),
          t: started.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState("done");
      } else {
        if (data.detail) console.error("Contacto:", data.detail);
        setError(data.error || "Algo correu mal. Tenta outra vez.");
        setState("error");
      }
    } catch {
      setError("Sem ligação. Tenta outra vez.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="plating">
        <b>Mensagem enviada</b>
        Obrigado! Respondo assim que puder.
      </div>
    );
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>
        Nome
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={120} autoComplete="email" />
      </label>
      <label>
        Mensagem
        <textarea name="message" required minLength={10} maxLength={4000} rows={6} />
      </label>
      {/* campo-armadilha para robôs: invisível para pessoas */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label>
          Não preencher
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "A enviar…" : "Enviar mensagem"}
      </button>
    </form>
  );
}
