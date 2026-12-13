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
      <div className="menus" style={{ margin: "26px 0 56px" }}>
        {guides.map((g) => (
          <Link key={g._id} href={`/guia/${g.slug}`} className="menu-card">
            <div>
              <h3>{g.title}</h3>
              {g.summary && <p>{g.summary}</p>}
            </div>
            <span className="go">Ver guia →</span>
          </Link>
        ))}
        {!guides.length && <div className="empty">Os primeiros guias chegam em breve.</div>}
      </div>
    </div>
  );
}
