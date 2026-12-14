import type { Metadata } from "next";
import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import { BASES_SLUG, getCategories, getRecipes, isBaseRecipe, recipesInCategory } from "@/lib/data";
import type { Category, Recipe } from "@/lib/types";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Receitas",
  description:
    "Receitas de restaurante para fazer em casa: entradas, pratos principais, sobremesas, molhos, massas e técnicas do Chef Gonçalves.",
};

function Section({ title, href, total, recipes }: { title: string; href: string; total: number; recipes: Recipe[] }) {
  if (!recipes.length) return null;
  return (
    <section className="hub-sec">
      <div className="sec-head">
        <h2 className="h2">{title}</h2>
        <Link href={href}>Ver todas ({total}) →</Link>
      </div>
      <div className="grid">
        {recipes.slice(0, 3).map((r) => (
          <RecipeCard key={r._id} recipe={r} />
        ))}
      </div>
    </section>
  );
}

function Chips({ title, list, recipes }: { title: string; list: Category[]; recipes: Recipe[] }) {
  const shown = list.filter((c) => recipesInCategory(recipes, c.slug).length > 0);
  if (!shown.length) return null;
  return (
    <div>
      <h3>{title}</h3>
      <div className="chips">
        {shown.map((c) => (
          <Link key={c._id} href={`/categoria/${c.slug}`} className="chip">
            {c.title} <small>{recipesInCategory(recipes, c.slug).length}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function Recipes() {
  const [recipes, categories] = await Promise.all([getRecipes(), getCategories()]);

  const latest = recipes.slice(0, 6);
  const pratos = categories.filter((c) => c.kind === "prato" && c.slug !== BASES_SLUG);
  const baseRecipes = recipes.filter(isBaseRecipe);

  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Receitas</p>
        <h1>Receitas</h1>
        <p className="lead">
          Escolhe o que queres cozinhar. Todas as receitas têm vídeo, ingredientes e modo de confeção.
        </p>
      </div>

      <section className="hub-sec">
        <h2 className="h2">Novas receitas</h2>
        <p className="sub">As últimas publicadas.</p>
        <div className="grid">
          {latest.map((r) => (
            <RecipeCard key={r._id} recipe={r} />
          ))}
        </div>
      </section>

      {pratos.map((c) => {
        const list = recipesInCategory(recipes, c.slug);
        return <Section key={c._id} title={c.title} href={`/categoria/${c.slug}`} total={list.length} recipes={list} />;
      })}

      {baseRecipes.length > 0 && (
        <section className="hub-sec">
          <div className="sec-head">
            <h2 className="h2">Bases e técnicas</h2>
            <Link href={`/categoria/${BASES_SLUG}`}>Ver todas ({baseRecipes.length}) →</Link>
          </div>
          <p className="sub">Molhos, massas e preparações que se usam em muitos pratos.</p>
          <div className="chips" style={{ marginBottom: 22 }}>
            {categories
              .filter((c) => c.kind === "base" && recipesInCategory(recipes, c.slug).length > 0)
              .map((c) => (
                <Link key={c._id} href={`/categoria/${c.slug}`} className="chip">
                  {c.title} <small>{recipesInCategory(recipes, c.slug).length}</small>
                </Link>
              ))}
          </div>
          <div className="grid">
            {baseRecipes.slice(0, 3).map((r) => (
              <RecipeCard key={r._id} recipe={r} />
            ))}
          </div>
        </section>
      )}

      <div className="kinds hub-kinds">
        <Chips title="Por ocasião" list={categories.filter((c) => c.kind === "ocasiao")} recipes={recipes} />
        <Chips title="Por ingrediente" list={categories.filter((c) => c.kind === "principal")} recipes={recipes} />
      </div>
    </div>
  );
}
