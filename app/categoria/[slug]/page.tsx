import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeCard from "@/components/RecipeCard";
import { getCategories, getRecipes, recipesInCategory } from "@/lib/data";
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

  const list = recipesInCategory(recipes, slug);
  const siblings = categories.filter((c) => c.kind === category.kind);

  return (
    <div className="container">
      <div className="page-head">
        <nav className="crumbs" aria-label="Caminho">
          <Link href="/">Início</Link> / <Link href="/receitas">Receitas</Link>
        </nav>
        <p className="kicker">{KIND_LABEL[category.kind]}</p>
        <h1>{category.title}</h1>
        <p className="lead">
          {list.length} {list.length === 1 ? "receita" : "receitas"}
        </p>
      </div>

      <div className="chips" style={{ margin: "18px 0 30px" }}>
        {siblings.map((c) => (
          <Link key={c._id} href={`/categoria/${c.slug}`} className={`chip${c.slug === slug ? " on" : ""}`}>
            {c.title} <small>{recipesInCategory(recipes, c.slug).length}</small>
          </Link>
        ))}
      </div>

      {list.length ? (
        <div className="grid" style={{ marginBottom: 56 }}>
          {list.map((r) => (
            <RecipeCard key={r._id} recipe={r} />
          ))}
        </div>
      ) : (
        <div className="empty" style={{ marginBottom: 56 }}>
          Ainda não há receitas nesta categoria.
        </div>
      )}
    </div>
  );
}
