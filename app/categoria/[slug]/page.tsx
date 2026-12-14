import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeGrid from "@/components/RecipeGrid";
import { BASES_SLUG, getCategories, getRecipes, isBaseRecipe, recipesInCategory, toCard } from "@/lib/data";
import { KIND_LABEL } from "@/lib/types";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = (await getCategories()).find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.title,
    description: `Receitas de ${category.title} do Chef Gonçalves, com vídeo e modo de confeção.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [categories, recipes] = await Promise.all([getCategories(), getRecipes()]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const isBases = category.slug === BASES_SLUG;
  const inBasesGroup = isBases || category.kind === "base";
  const list = isBases ? recipes.filter(isBaseRecipe) : recipesInCategory(recipes, slug);

  // Nas bases, os atalhos são as subcategorias (Molhos, Massas...); nas outras, as do mesmo tipo.
  const siblings = inBasesGroup
    ? categories.filter(
        (c) => c.slug === BASES_SLUG || (c.kind === "base" && (c.slug === slug || recipesInCategory(recipes, c.slug).length > 0)),
      ).sort((x, y) => Number(y.slug === BASES_SLUG) - Number(x.slug === BASES_SLUG))
    : categories.filter((c) => c.kind === category.kind);
  const countOf = (s: string) => (s === BASES_SLUG ? recipes.filter(isBaseRecipe).length : recipesInCategory(recipes, s).length);
  const parent = category.kind === "base" ? categories.find((c) => c.slug === BASES_SLUG) : null;

  return (
    <div className="container">
      <div className="page-head">
        <nav className="crumbs" aria-label="Caminho">
          <Link href="/">Início</Link> / <Link href="/receitas">Receitas</Link>
          {parent && (
            <>
              {" "}
              / <Link href={`/categoria/${parent.slug}`}>{parent.title}</Link>
            </>
          )}
        </nav>
        <p className="kicker">{inBasesGroup ? KIND_LABEL.base : KIND_LABEL[category.kind]}</p>
        <h1>{category.title}</h1>
        <p className="lead">
          {list.length} {list.length === 1 ? "receita" : "receitas"}
        </p>
      </div>

      <div className="chips" style={{ margin: "18px 0 30px" }}>
        {siblings.map((c) => (
          <Link key={c._id} href={`/categoria/${c.slug}`} className={`chip${c.slug === slug ? " on" : ""}`}>
            {c.slug === BASES_SLUG ? "Todas as bases" : c.title} <small>{countOf(c.slug)}</small>
          </Link>
        ))}
      </div>

      {list.length ? (
        <div style={{ marginBottom: 56 }}>
          <RecipeGrid recipes={list.map(toCard)} />
        </div>
      ) : (
        <div className="empty" style={{ marginBottom: 56 }}>
          Ainda não há receitas nesta categoria.
        </div>
      )}
    </div>
  );
}
