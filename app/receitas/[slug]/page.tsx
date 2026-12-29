import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import Ingredients from "@/components/Ingredients";
import PrintButton from "@/components/PrintButton";
import RecipeCard from "@/components/RecipeCard";
import VideoEmbed from "@/components/VideoEmbed";
import RatingBox from "@/components/RatingBox";
import { ServingsLabel, ServingsProvider } from "@/components/ServingsContext";
import { getApprovedComments, getMenus, getRecipe, getRecipes } from "@/lib/data";
import { hasRedis } from "@/lib/redis";
import { getRating, MIN_VOTES } from "@/lib/ratings";
import type { Recipe } from "@/lib/types";
import { jsonLdString, recipeAuthor, videoJsonLd } from "@/lib/seo";
import { formatDate, ingredientText, isoDuration, siteUrl, youTubeId } from "@/lib/format";

export const revalidate = 60;

// Título curto do passo (primeira frase) para os dados estruturados da Google.
function stepName(text: string): string {
  const first = text.split(/(?<=[.!?])\s/)[0].trim();
  return first.length <= 80 ? first : first.slice(0, 77).trimEnd() + "…";
}
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const recipes = await getRecipes();
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipe(slug);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.seoDescription || recipe.summary || undefined,
    openGraph: {
      title: recipe.title,
      description: recipe.seoDescription || recipe.summary || undefined,
      type: "article",
      images: [recipe.image ? { url: recipe.image } : { url: "/og.png", width: 2560, height: 1440 }],
    },
  };
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const [recipe, all, menus, rating, comments] = await Promise.all([
    getRecipe(slug),
    getRecipes(),
    getMenus(),
    getRating(slug),
    getApprovedComments(slug),
  ]);
  if (!recipe) notFound();

  const occasion = recipe.categories.find((c) => c.kind === "ocasiao");
  const course = recipe.categories.find((c) => c.kind === "prato");
  const menu = menus.find((m) => m.recipes.some((r) => r.slug === recipe.slug));
  const bySlug = new Map(all.map((r) => [r.slug, r]));
  const bases = (recipe.relatedSlugs ?? []).map((s) => bySlug.get(s)).filter((r): r is Recipe => Boolean(r));
  const usedIn = all.filter((r) => r.slug !== recipe.slug && (r.relatedSlugs ?? []).includes(recipe.slug));
  const related = occasion
    ? all.filter((r) => r.slug !== recipe.slug && r.categories.some((c) => c.slug === occasion.slug)).slice(0, 3)
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.summary ?? undefined,
    image: [recipe.image, ...(recipe.gallery ?? []).map((g) => g.url)].filter(Boolean).length
      ? [recipe.image, ...(recipe.gallery ?? []).map((g) => g.url)].filter(Boolean)
      : [`${siteUrl}/og.png`],
    author: recipeAuthor(),
    video: videoJsonLd(recipe),
    datePublished: recipe.publishedAt,
    recipeYield: `${recipe.servings} porções`,
    prepTime: isoDuration(recipe.activeTime),
    cookTime: isoDuration(recipe.cookTime),
    recipeCuisine: recipe.cuisine || undefined,
    aggregateRating:
      rating && rating.count >= MIN_VOTES
        ? { "@type": "AggregateRating", ratingValue: Number(rating.average.toFixed(1)), ratingCount: rating.count, bestRating: 5, worstRating: 1 }
        : undefined,
    recipeCategory: course?.title,
    keywords: recipe.categories.map((c) => c.title).join(", "),
    recipeIngredient: recipe.ingredientGroups.flatMap((g) => g.items.map((it) => ingredientText(it))),
    recipeInstructions: recipe.steps.map((text, i) => ({
      "@type": "HowToStep",
      name: stepName(text),
      text,
      url: `${siteUrl}/receitas/${recipe.slug}#passo-${i + 1}`,
    })),
  };

  return (
    <div className="container">
      <ServingsProvider base={recipe.servings}>
      <article>
        <header className="page-head">
          <nav className="crumbs no-print" aria-label="Caminho">
            <Link href="/">Início</Link> / <Link href="/receitas">Receitas</Link>
            {occasion && (
              <>
                {" "}
                / <Link href={`/categoria/${occasion.slug}`}>{occasion.title}</Link>
              </>
            )}
          </nav>
          <p className="kicker">{recipe.categories.map((c) => c.title).join(" · ")}</p>
          <h1>{recipe.title}</h1>
          {recipe.summary && <p className="lead">{recipe.summary}</p>}
          <div className="meta-row">
            <ServingsLabel />
            {recipe.activeTime ? (
              <span>
                <b>{recipe.activeTime} min</b> de trabalho
              </span>
            ) : null}
            <span>Publicada a {formatDate(recipe.publishedAt)}</span>
          </div>
          {menu && (
            <p className="in-menu no-print">
              Faz parte do <Link href={`/menus/${menu.slug}`}>{menu.title}</Link>.
            </p>
          )}
          <div className="actions">
            <PrintButton />
            {youTubeId(recipe.videoUrl) && (
              <a className="btn light small" href={recipe.videoUrl!} target="_blank" rel="noopener noreferrer">
                Abrir no YouTube
              </a>
            )}
          </div>
        </header>

        {youTubeId(recipe.videoUrl) || !recipe.image ? (
          <VideoEmbed url={recipe.videoUrl} title={recipe.title} />
        ) : (
          <figure className="dish-photo" style={{ ["--ph" as string]: `url(${recipe.image}?w=200&auto=format)` }}>
            <img
              src={`${recipe.image}?w=1400&auto=format`}
              alt={recipe.imageAlt || `${recipe.title}, receita do Chef Fernando Gonçalves`}
              loading="lazy"
            />
          </figure>
        )}

        <div className="recipe-grid">
          <aside className="panel">
            <h2>Ingredientes</h2>
            <Ingredients groups={recipe.ingredientGroups} baseServings={recipe.servings} />
          </aside>

          <section className="steps-wrap">
            <h2>Modo de confeção</h2>
            <ol className="steps">
              {recipe.steps.map((step, i) => (
                <li key={i} id={`passo-${i + 1}`}>{step}</li>
              ))}
            </ol>
            {recipe.plating && (
              <div className="plating">
                <b>Empratamento</b>
                {recipe.plating}
              </div>
            )}
            {recipe.tip && (
              <div className="tipbox">
                <b>Dica do chef</b>
                {recipe.tip}
              </div>
            )}
          </section>
        </div>
        {recipe.gallery && recipe.gallery.length > 0 && (
          <section className="gallery no-print">
            <h2>Passo a passo em fotos</h2>
            <div className="gallery-grid">
              {recipe.gallery.map((g, i) => (
                <figure key={i}>
                  <img src={`${g.url}?w=800&auto=format`} alt={g.alt || `${recipe.title}, foto ${i + 1}`} loading="lazy" />
                  {g.caption && <figcaption>{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {(hasRedis || comments.length > 0) && (
          <section className="reviews no-print" id="avaliacoes">
            <h2>Avaliações</h2>
            {hasRedis && <RatingBox slug={recipe.slug} initial={rating} />}
            {comments.length > 0 && (
              <ul className="comments">
                {comments.map((c, i) => (
                  <li key={i}>
                    <b>{c.name}</b>
                    {c.stars ? <span className="c-stars" aria-label={`${c.stars} estrelas`}>{"★".repeat(c.stars)}</span> : null}
                    <time dateTime={c.createdAt}>{formatDate(c.createdAt)}</time>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </article>
      </ServingsProvider>

      {bases.length > 0 && (
        <section className="no-print" style={{ marginBottom: 40 }}>
          <h2 className="h2">Bases e receitas relacionadas</h2>
          <p className="sub">Preparações usadas neste prato, cada uma com o seu passo a passo.</p>
          <div className="grid">
            {bases.map((r) => (
              <RecipeCard key={r._id} recipe={r} />
            ))}
          </div>
        </section>
      )}

      {usedIn.length > 0 && (
        <section className="no-print" style={{ marginBottom: 40 }}>
          <h2 className="h2">Usada em</h2>
          <p className="sub">Pratos que levam esta receita.</p>
          <div className="grid">
            {usedIn.map((r) => (
              <RecipeCard key={r._id} recipe={r} />
            ))}
          </div>
        </section>
      )}

      <AdSlot />

      {related.length > 0 && (
        <section className="no-print" style={{ marginBottom: 56 }}>
          <h2 className="h2">Mais receitas de {occasion!.title}</h2>
          <p className="sub">Para completares o menu.</p>
          <div className="grid">
            {related.map((r) => (
              <RecipeCard key={r._id} recipe={r} />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
    </div>
  );
}
