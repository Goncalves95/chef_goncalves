import Link from "next/link";
import type { CSSProperties } from "react";
import type { Menu } from "@/lib/types";

// Cor discreta por ocasião: só na etiqueta, no losango e na ligação.
const ACCENTS: Record<string, string> = {
  natal: "#1f5a3a",
  "ano-novo": "#a8812f",
  "dia-dos-namorados": "#8c1c2e",
};

export default function MenuFeature({ menu }: { menu: Menu }) {
  const occasion = menu.recipes.flatMap((r) => r.categories).find((c) => c.kind === "ocasiao");
  const accent = (occasion && ACCENTS[occasion.slug]) || "var(--red)";
  const people = menu.servings ? `${menu.servings} ${menu.servings === 1 ? "pessoa" : "pessoas"}` : null;
  const kicker = [occasion?.title, people].filter(Boolean).join(" · ");

  return (
    <Link
      href={`/menus/${menu.slug}`}
      className="menu-feature"
      style={{ "--accent": accent } as CSSProperties}
    >
      <header className="mf-head">
        <div>
          {kicker && <p className="mf-kicker">{kicker}</p>}
          <h3>{menu.title}</h3>
        </div>
        <span className="mf-go">Ver menu →</span>
      </header>
      {menu.summary && <p className="mf-summary">{menu.summary}</p>}
      <div className="mf-courses">
        {menu.recipes.map((r) => {
          const course = r.categories.find((c) => c.kind === "prato");
          return (
            <div key={r._id} className="mf-course">
              <div className={r.image ? "mf-thumb" : "mf-thumb ph"}>
                {r.image ? (
                  <img
                    src={`${r.image}?w=640&h=480&fit=crop&auto=format`}
                    alt={r.imageAlt || r.title}
                    loading="lazy"
                  />
                ) : (
                  <img src="/logo.png" alt="" className="mf-logo" />
                )}
              </div>
              <div className="mf-text">
                <span className="mf-label">{course?.title ?? "Prato"}</span>
                <span className="mf-dish">{r.title}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Link>
  );
}
