"use client";

import { useState } from "react";
import RecipeCard from "@/components/RecipeCard";
import type { RecipeCardData } from "@/lib/types";

// Mostra as receitas de 12 em 12. Todas ficam no HTML (para o Google), as restantes só escondidas.
export default function RecipeGrid({ recipes, pageSize = 12 }: { recipes: RecipeCardData[]; pageSize?: number }) {
  const [visible, setVisible] = useState(pageSize);
  const remaining = recipes.length - visible;
  return (
    <>
      <div className="grid">
        {recipes.map((r, i) => (
          <div key={r._id} className="gi" hidden={i >= visible}>
            <RecipeCard recipe={r} />
          </div>
        ))}
      </div>
      {remaining > 0 && (
        <div className="more">
          <button type="button" className="btn light" onClick={() => setVisible((v) => v + pageSize)}>
            Mostrar mais ({remaining})
          </button>
        </div>
      )}
    </>
  );
}
