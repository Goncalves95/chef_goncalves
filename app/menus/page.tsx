import type { Metadata } from "next";
import Link from "next/link";
import { getMenus } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Menus de festas",
  description: "Menus completos de três pratos para Natal, Passagem de Ano e Dia dos Namorados.",
};

export default async function MenusPage() {
  const menus = await getMenus();
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Menus</p>
        <h1>Menus de festas</h1>
        <p className="lead">Três pratos pensados para funcionarem juntos, com o plano para cozinhares sem stress.</p>
      </div>
      <div className="menus" style={{ margin: "26px 0 56px" }}>
        {menus.map((m) => (
          <Link key={m._id} href={`/menus/${m.slug}`} className="menu-card">
            <div>
              <h3>{m.title}</h3>
              {m.summary && <p>{m.summary}</p>}
              <ol>
                {m.recipes.map((r) => (
                  <li key={r._id}>{r.title}</li>
                ))}
              </ol>
            </div>
            <span className="go">Ver menu →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
