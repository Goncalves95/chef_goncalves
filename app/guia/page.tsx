import type { Metadata } from "next";
import Link from "next/link";
import Pin from "@/components/Pin";
import { getGuides } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Guia de ingredientes",
  description:
    "Equivalências de ingredientes entre Portugal, Brasil, Suíça e outros países, com medidas e dicas testadas pelo Chef Gonçalves.",
};

export default async function GuidesPage() {
  const guides = await getGuides();
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Guia</p>
        <h1>Guia de ingredientes</h1>
        <p className="lead">
          O que usar quando não encontras o ingrediente da receita. Cada dica tem um selo: <Pin status="testado" /> já
          experimentei, <Pin status="teorico" /> equivalência por pesquisa, ainda por testar.
        </p>
      </div>
      <div className="guide-cards">
        {guides.map((g) => {
          const count = g.tips.length + g.conversions.length;
          return (
            <Link key={g._id} href={`/guia/${g.slug}`} className="guide-card">
              <div className={g.image ? "gc-thumb" : "gc-thumb ph"}>
                {g.image ? (
                  <img src={`${g.image}?w=900&h=506&fit=crop&auto=format`} alt={g.imageAlt || g.title} loading="lazy" />
                ) : (
                  <img src="/logo.png" alt="" className="gc-logo" />
                )}
              </div>
              <div className="gc-body">
                <p className="gc-kicker">Guia{count ? ` · ${count} ${count === 1 ? "dica" : "dicas e medidas"}` : ""}</p>
                <h3>{g.title}</h3>
                {g.summary && <p className="gc-summary">{g.summary}</p>}
                <span className="gc-go">Ler o guia →</span>
              </div>
            </Link>
          );
        })}
        {!guides.length && <div className="empty">Os primeiros guias chegam em breve.</div>}
      </div>
    </div>
  );
}
