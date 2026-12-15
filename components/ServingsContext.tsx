"use client";

import { createContext, useContext, useState } from "react";

type Ctx = { servings: number; setServings: (fn: (s: number) => number) => void; base: number };
const ServingsCtx = createContext<Ctx | null>(null);

/** Guarda as porções escolhidas, para o cabeçalho, os ingredientes e o PDF mostrarem o mesmo número. */
export function ServingsProvider({ base, children }: { base: number; children: React.ReactNode }) {
  const [servings, set] = useState(base);
  return <ServingsCtx.Provider value={{ servings, setServings: set, base }}>{children}</ServingsCtx.Provider>;
}

export function useServings(): Ctx {
  const c = useContext(ServingsCtx);
  if (!c) throw new Error("useServings fora do ServingsProvider");
  return c;
}

/** "4 porções" no cabeçalho da receita; segue as porções escolhidas. */
export function ServingsLabel() {
  const { servings, base } = useServings();
  return (
    <span>
      <b>{servings}</b> {servings === 1 ? "porção" : "porções"}
      {servings !== base ? <em className="orig"> (receita original: {base})</em> : null}
    </span>
  );
}
