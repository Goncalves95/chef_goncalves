import Link from "next/link";
import type { RecipeCardData } from "@/lib/types";
import { isNew } from "@/lib/format";

export default function RecipeCard({ recipe }: { recipe: RecipeCardData }) {
  const course = recipe.categories.find((c) => c.kind === "prato");
  const occasion = recipe.categories.find((c) => c.kind === "ocasiao");
  const tags = [occasion?.title, course?.title].filter(Boolean).join(" · ");
  const meta = [
    recipe.activeTime ? `${recipe.activeTime} min` : null,
    `${recipe.servings} ${recipe.servings === 1 ? "porção" : "porções"}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link href={`/receitas/${recipe.slug}`} className="card">
      {recipe.image ? (
        <div className="thumb">
          <img src={`${recipe.image}?w=720&h=540&fit=crop&auto=format`} alt={recipe.imageAlt || recipe.title} loading="lazy" />
          {isNew(recipe.publishedAt) && <span className="badge">Nova</span>}
        </div>
      ) : (
        <div className="thumb ph">
          <div>
            <img src="/logo.png" alt="" />
            <span>{course?.title ?? "Receita"}</span>
          </div>
          {isNew(recipe.publishedAt) && <span className="badge">Nova</span>}
        </div>
      )}
      <div className="card-body">
        {tags && <div className="card-tags">{tags}</div>}
        <h3>{recipe.title}</h3>
        {recipe.summary && <p>{recipe.summary}</p>}
        <div className="meta">{meta}</div>
      </div>
    </Link>
  );
}
