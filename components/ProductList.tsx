"use client";
import { useEffect, useState } from "react";

export type ProductLink = { country: string; store: string; url: string };
export type ProductItem = {
  _id: string; title: string; category?: string | null; why: string; tested?: boolean | null;
  image?: string | null; imageAlt?: string | null; links?: ProductLink[] | null;
};

const COUNTRIES = [
  { code: "BR", label: "Brasil", flag: "🇧🇷" },
  { code: "PT", label: "Portugal", flag: "🇵🇹" },
  { code: "CH", label: "Suíça", flag: "🇨🇭" },
];

function guess(): string {
  try {
    const saved = localStorage.getItem("recs-country");
    if (saved && COUNTRIES.some((c) => c.code === saved)) return saved;
  } catch {}
  const langs = (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase());
  for (const l of langs) {
    if (l === "pt-br") return "BR";
    if (l === "pt-pt" || l === "pt") return "PT";
    if (l.endsWith("-ch")) return "CH";
  }
  return "PT";
}

export default function ProductList({ products }: { products: ProductItem[] }) {
  const [country, setCountry] = useState("PT");
  useEffect(() => setCountry(guess()), []);
  const pick = (c: string) => {
    setCountry(c);
    try { localStorage.setItem("recs-country", c); } catch {}
  };

  const linkFor = (p: ProductItem) =>
    p.links?.find((l) => l.country === country) ?? p.links?.find((l) => l.country === "OUTRO");
  const shown = products.map((p) => ({ p, link: linkFor(p) }));
  const hasAmazon = shown.some(({ link }) => link && /amazon/i.test(link.store));
  const cats = Array.from(new Set(products.map((p) => p.category || "Outros")));

  return (
    <div>
      <div className="country-pick" role="group" aria-label="País da loja">
        <span>Comprar em:</span>
        {COUNTRIES.map((c) => (
          <button key={c.code} type="button" aria-pressed={country === c.code} className={country === c.code ? "on" : ""} onClick={() => pick(c.code)}>
            <span aria-hidden>{c.flag}</span> {c.label}
          </button>
        ))}
      </div>

      <p className="affiliate-note">
        Os botões abaixo são <b>links de afiliado</b>: se comprares através deles, posso ganhar uma pequena comissão, sem custo extra para ti.
        {hasAmazon ? " Como Associado da Amazon, ganho com compras qualificadas." : ""} Só recomendo o que uso ou testei.
      </p>

      {cats.map((cat) => (
        <section key={cat} className="rec-cat">
          <h2>{cat}</h2>
          <div className="rec-grid">
            {shown.filter(({ p }) => (p.category || "Outros") === cat).map(({ p, link }) => (
              <article key={p._id} className="rec-card">
                {p.image && <img src={`${p.image}?w=600&h=450&fit=crop&auto=format`} alt={p.imageAlt || p.title} loading="lazy" />}
                <div className="rec-body">
                  <h3>{p.title}</h3>
                  {p.tested !== false && <span className="pin testado">Testado por mim</span>}
                  <p>{p.why}</p>
                  {link ? (
                    <a className="btn small" href={link.url} target="_blank" rel="sponsored nofollow noopener noreferrer">
                      Ver na {link.store}
                    </a>
                  ) : (
                    <span className="rec-none">Ainda sem link para este país.</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
