import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import MenuFeature from "@/components/MenuFeature";
import RecipeCard from "@/components/RecipeCard";
import { getCategories, getMenus, getRecipes, getThemes, recipesInCategory } from "@/lib/data";
import { pickActive } from "@/lib/themes";
import { KIND_LABEL, type Menu } from "@/lib/types";
import { YOUTUBE_CHANNEL } from "@/lib/format";
import { jsonLdString, websiteJsonLd } from "@/lib/seo";

export const revalidate = 60;

// Tema ativo (calendário ou Studio) -> ocasião das receitas.
const THEME_TO_OCCASION: Record<string, string> = {
  natal: "natal",
  "ano-novo": "ano-novo",
  namorados: "dia-dos-namorados",
  "namorados-br": "dia-dos-namorados",
};
const FEATURED_HEADING: Record<string, string> = {
  natal: "Para a tua mesa de Natal",
  "ano-novo": "Para brindar à passagem de ano",
  "dia-dos-namorados": "Para um jantar a dois",
};
const occasionOf = (m: Menu) => m.recipes.flatMap((r) => r.categories).find((c) => c.kind === "ocasiao")?.slug;

export default async function Home() {
  const [recipes, menus, categories, themes] = await Promise.all([
    getRecipes(),
    getMenus(),
    getCategories(),
    getThemes(),
  ]);
  const latest = recipes.slice(0, 6);
  const active = pickActive(themes);
  const wanted = active ? THEME_TO_OCCASION[active.theme] : undefined;
  const featured = menus.find((m) => occasionOf(m) === wanted) ?? menus[0];
  const others = menus.filter((m) => m._id !== featured?._id);
  const occasionCats = categories.filter((c) => c.kind === "ocasiao");
  const occasions = [
    ...occasionCats.filter((c) => c.slug === wanted),
    ...occasionCats.filter((c) => c.slug !== wanted),
    // TESTE-VISUAL (remover depois)
    ...(process.env.NODE_ENV === "development"
      ? ([{ _id: "teste-1", slug: "pascoa", title: "Páscoa (teste)", kind: "ocasiao" }, { _id: "teste-2", slug: "halloween", title: "Halloween (teste)", kind: "ocasiao" }] as typeof occasionCats)
      : []),
  ];
  const courses = categories.filter((c) => c.kind === "prato");
  const mains = categories.filter((c) => c.kind === "principal");
  const featuredHeading = (featured && FEATURED_HEADING[occasionOf(featured) ?? ""]) || "Menus de festas";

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

      {featured && (
        <section className="section">
          <div className="container">
            <h2 className="h2">{featuredHeading}</h2>
            <p className="sub">Um menu completo de três pratos, com o plano para cozinhares sem stress.</p>
            <MenuFeature menu={featured} />
            <p className="menu-more">
              {others.length > 0 && <span>Também: </span>}
              {others.map((m) => (
                <Link key={m._id} href={`/menus/${m.slug}`}>
                  {m.title}
                </Link>
              ))}
              <Link href="/menus" className="all">
                Ver todos os menus →
              </Link>
            </p>
          </div>
        </section>
      )}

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

      <section className="section">
        <div className="container">
          <h2 className="h2">O que te apetece cozinhar?</h2>
          <p className="sub">Escolhe pela ocasião, pelo tipo de prato ou pelo ingrediente principal.</p>

          {occasions.length > 0 && (
            <div className="occ-tiles">
              {occasions.map((c) => {
                const list = recipesInCategory(recipes, c.slug);
                const photo = list.find((r) => r.image);
                return (
                  <Link key={c._id} href={`/categoria/${c.slug}`} className="occ-tile">
                    {photo?.image ? (
                      <img src={`${photo.image}?w=900&h=560&fit=crop&auto=format`} alt="" loading="lazy" />
                    ) : (
                      <span className="occ-ph">
                        <img src="/logo.png" alt="" />
                      </span>
                    )}
                    <span className="occ-text">
                      <b>{c.title}</b>
                      {list.length > 1 && <small>{list.length} receitas</small>}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {courses.length > 0 && (
            <>
              <h3 className="cat-label">{KIND_LABEL.prato}</h3>
              <div className="course-line">
                {courses.map((c) => (
                  <Link key={c._id} href={`/categoria/${c.slug}`}>
                    {c.title}
                  </Link>
                ))}
              </div>
            </>
          )}

          {mains.length > 0 && (
            <>
              <h3 className="cat-label">{KIND_LABEL.principal}</h3>
              <div className="chips">
                {mains.map((c) => {
                  const n = recipesInCategory(recipes, c.slug).length;
                  return (
                    <Link key={c._id} href={`/categoria/${c.slug}`} className="chip">
                      {c.title} {n > 1 && <small>{n}</small>}
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(websiteJsonLd()) }} />
    </>
  );
}
