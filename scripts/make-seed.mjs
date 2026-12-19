// Gera seed/seed.json (site sem Sanity) e seed/sanity-seed.ndjson (importação no Sanity).
import { writeFileSync } from "node:fs";
import { categories, recipes, menus } from "../seed/source.mjs";
import { guides } from "../seed/guides.mjs";

const key = (...parts) => parts.join("-").replace(/[^a-z0-9-]/gi, "").slice(0, 40);

const cats = categories.map((c) => ({ _id: `category-${c.slug}`, ...c }));
const catBySlug = Object.fromEntries(cats.map((c) => [c.slug, c]));

// ---- seed.json (referências já resolvidas)
const seedRecipes = recipes.map((r) => ({
  _id: `recipe-${r.slug}`,
  ...r,
  image: null,
  videoUrl: null,
  categories: r.categories.map((s) => catBySlug[s]),
  relatedSlugs: r.related ?? [],
}));
const seedMenus = menus.map((m) => ({ _id: `menu-${m.slug}`, image: null, videoUrl: null, ...m }));
writeFileSync(
  new URL("../seed/seed.json", import.meta.url),
  JSON.stringify(
    {
      categories: cats,
      recipes: seedRecipes,
      menus: seedMenus,
      guides: guides.map((g) => ({ _id: `guide-${g.slug}`, image: null, ...g })),
    },
    null,
    2,
  ),
);

// ---- sanity-seed.ndjson
const strip = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== null && v !== undefined));
const docs = [];

for (const c of cats) {
  docs.push({
    _id: c._id,
    _type: "category",
    title: c.title,
    slug: { _type: "slug", current: c.slug },
    kind: c.kind,
    order: c.order,
  });
}

for (const r of recipes) {
  docs.push(
    strip({
      _id: `recipe-${r.slug}`,
      _type: "recipe",
      title: r.title,
      slug: { _type: "slug", current: r.slug },
      summary: r.summary,
      servings: r.servings,
      activeTime: r.activeTime,
      cookTime: r.cookTime,
      cuisine: r.cuisine,
      seoDescription: r.seoDescription,
      categories: r.categories.map((s) => ({
        _key: key("c", s),
        _type: "reference",
        _ref: `category-${s}`,
      })),
      ingredientGroups: r.ingredientGroups.map((grp, gi) =>
        strip({
          _key: key("g", gi),
          _type: "ingredientGroup",
          title: grp.title,
          items: grp.items.map((it, ii) =>
            strip({ _key: key("i", gi, ii), _type: "ingredient", ...it }),
          ),
        }),
      ),
      steps: r.steps,
      plating: r.plating,
      tip: r.tip,
      relatedRecipes: (r.related ?? []).map((s) => ({ _key: key("rel", s), _type: "reference", _ref: `recipe-${s}` })),
      publishedAt: r.publishedAt,
    }),
  );
}

for (const m of menus) {
  docs.push(
    strip({
      _id: `menu-${m.slug}`,
      _type: "menu",
      title: m.title,
      slug: { _type: "slug", current: m.slug },
      summary: m.summary,
      servings: m.servings,
      recipes: m.recipeSlugs.map((s) => ({ _key: key("r", s), _type: "reference", _ref: `recipe-${s}` })),
      publishedAt: m.publishedAt,
    }),
  );
}

for (const g of guides) {
  docs.push(
    strip({
      _id: `guide-${g.slug}`,
      _type: "ingredientGuide",
      title: g.title,
      slug: { _type: "slug", current: g.slug },
      summary: g.summary,
      seoDescription: g.seoDescription,
      groups: g.groups.map((grp, gi) => ({
        _key: key("grp", gi),
        title: grp.title,
        rows: grp.rows.map((row, ri) => strip({ _key: key("row", gi, ri), ...row })),
      })),
      conversions: g.conversions.map((c, ci) => strip({ _key: key("cv", ci), ...c })),
      tips: g.tips.map((t, ti) => ({ _key: key("tp", ti), ...t })),
      relatedRecipes: g.relatedRecipeSlugs.map((s) => ({ _key: key("rr", s), _type: "reference", _ref: `recipe-${s}` })),
      publishedAt: g.publishedAt,
    }),
  );
}

writeFileSync(new URL("../seed/sanity-seed.ndjson", import.meta.url), docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`seed ok: ${cats.length} categorias, ${recipes.length} receitas, ${menus.length} menus, ${guides.length} guias`);
