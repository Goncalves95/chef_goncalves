import type { Metadata } from "next";
import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import { getCategories, getRecipes, recipesInCategory } from "@/lib/data";
import { KIND_LABEL, type CategoryKind } from "@/lib/types";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Receitas",
  description: "Todas as receitas do Chef Gonçalves: entradas, pratos principais e sobremesas de restaurante para fazer em casa.",
};

const KINDS: CategoryKind[] = ["ocasiao", "prato", "principal"];

export default async function Recipes() {
  const [recipes, categories] = await Promise.all([getRecipes(), getCategories()]);

  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Receitas</p>
        <h1>Todas as receitas</h1>
        <p className="lead">{recipes.length} receitas de restaurante para fazeres na tua cozinha, das mais recentes para as mais antigas.</p>
      </div>

      <div className="kinds" style={{ margin: "22px 0 34px" }}>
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

      <div className="grid" style={{ marginBottom: 56 }}>
        {recipes.map((r) => (
          <RecipeCard key={r._id} recipe={r} />
        ))}
      </div>
    </div>
  );
}
