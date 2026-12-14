import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import RecipeCard from "@/components/RecipeCard";
import { getCategories, getMenus, getRecipes, recipesInCategory } from "@/lib/data";
import { KIND_LABEL, type CategoryKind } from "@/lib/types";
import { YOUTUBE_CHANNEL } from "@/lib/format";
import { jsonLdString, websiteJsonLd } from "@/lib/seo";

export const revalidate = 60;

const KINDS: CategoryKind[] = ["ocasiao", "prato", "principal"];

export default async function Home() {
  const [recipes, menus, categories] = await Promise.all([getRecipes(), getMenus(), getCategories()]);
  const latest = recipes.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div>
            <p className="kicker">Restaurante em Casa</p>
            <h1>Pratos de restaurante na tua cozinha.</h1>
            <div className="bar" />
            <p>
              Receitas, técnicas e empratamento de um chef profissional, para surpreenderes a família e os amigos sem
              equipamento especial.
            </p>
            <Link href="/receitas" className="btn">
              Ver receitas
            </Link>
            <a className="btn ghost" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
              Ver no YouTube
            </a>
          </div>
          <div className="hero-photo">
            <img src="/chef-fernando-goncalves.jpg" alt="Chef Fernando Gonçalves, de farda preta, com uma faca de chef" width={683} height={1024} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2">Novas receitas</h2>
          <p className="sub">As últimas receitas publicadas, com vídeo, ingredientes e modo de confeção.</p>
          {latest.length ? (
            <div className="grid">
              {latest.map((r) => (
                <RecipeCard key={r._id} recipe={r} />
              ))}
            </div>
          ) : (
            <div className="empty">As primeiras receitas chegam em breve.</div>
          )}
          {recipes.length > latest.length && (
            <p style={{ marginTop: 26 }}>
              <Link href="/receitas" className="btn light small">
                Ver todas as receitas
              </Link>
            </p>
          )}
        </div>
      </section>

      <div className="container">
        <AdSlot />
      </div>

      {menus.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="h2">Menus de festas</h2>
            <p className="sub">Três pratos pensados para funcionarem juntos, com o plano para cozinhares sem stress.</p>
            <div className="menus">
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
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="h2">Explorar por categoria</h2>
          <p className="sub">Escolhe pela ocasião, pelo tipo de prato ou pelo ingrediente principal.</p>
          <div className="kinds">
            {KINDS.map((kind) => {
              const list = categories.filter((c) => c.kind === kind);
              if (!list.length) return null;
              return (
                <div key={kind}>
                  <h3>{KIND_LABEL[kind]}</h3>
                  <div className="chips">
                    {list.map((c) => (
                      <Link key={c._id} href={`/categoria/${c.slug}`} className="chip">
                        {c.title} <small>{recipesInCategory(recipes, c.slug).length}</small>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(websiteJsonLd()) }} />
    </>
  );
}
