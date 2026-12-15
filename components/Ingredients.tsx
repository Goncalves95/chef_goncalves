"use client";

import { useServings } from "./ServingsContext";
import type { IngredientGroup } from "@/lib/types";
import { ingredientText } from "@/lib/format";

export default function Ingredients({
  groups,
  baseServings,
}: {
  groups: IngredientGroup[];
  baseServings: number;
}) {
  const { servings, setServings } = useServings();
  const factor = servings / baseServings;
  const changed = servings !== baseServings;

  return (
    <div>
      <div className="stepper" aria-label="Porções">
        <span>Porções</span>
        <button type="button" onClick={() => setServings((s) => Math.max(1, s - 1))} disabled={servings <= 1} aria-label="Menos uma porção">
          −
        </button>
        <b aria-live="polite">{servings}</b>
        <button type="button" onClick={() => setServings((s) => Math.min(24, s + 1))} disabled={servings >= 24} aria-label="Mais uma porção">
          +
        </button>
      </div>

      {groups.map((group, gi) => (
        <div className="ing-group" key={gi}>
          {group.title && <h3>{group.title}</h3>}
          <ul>
            {group.items.map((item, ii) => (
              <li key={ii}>
                {ingredientText(item, factor)}
                {item.note ? <em> ({item.note})</em> : null}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {changed && (
        <p className="scale-note">
          Quantidades ajustadas a {servings} {servings === 1 ? "porção" : "porções"}. Os passos e as notas usam a receita
          original, para {baseServings}.
        </p>
      )}
    </div>
  );
}
