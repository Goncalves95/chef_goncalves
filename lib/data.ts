import seed from "@/seed/seed.json";
import { client } from "./sanity";
import type { Category, Guide, Menu, Recipe } from "./types";
import { buildThemes, isThemeKey, type SeasonalThemeDoc } from "./themes";

// Cache de 60 segundos; o webhook /api/revalidate limpa-a de imediato (etiqueta "content").
const REVALIDATE = { next: { revalidate: 60, tags: ["content"] } };

const CATEGORY_FIELDS = `_id, title, "slug": slug.current, kind, order`;

const RECIPE_FIELDS = `
  _id, title, "slug": slug.current, summary,
  "image": image.asset->url,
  videoUrl, servings, activeTime,
  ingredientGroups[]{ title, items[]{ amount, unit, name, note } },
  steps, plating, tip,
  "categories": categories[]->{ ${CATEGORY_FIELDS} },
  "relatedSlugs": relatedRecipes[]->slug.current,
  publishedAt
`;

function byDateDesc<T extends { publishedAt: string }>(list: T[]): T[] {
  return [...list].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

function splitSteps(steps: string[] | null | undefined): string[] {
  return (steps ?? [])
    .flatMap((block) => (block ?? "").split(/\r?\n/))
    .map((line) =>
      line
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/^\s*(?:[-–•*]|\d+[.)])(?:\s+|$)/, "")
        .trim(),
    )
    .filter((line) => /[\p{L}\p{N}]/u.test(line));
}

function clean(recipe: Recipe): Recipe {
  return {
    ...recipe,
    categories: (recipe.categories ?? []).filter(Boolean),
    relatedSlugs: (recipe.relatedSlugs ?? []).filter(Boolean),
    ingredientGroups: recipe.ingredientGroups ?? [],
    steps: splitSteps(recipe.steps),
    servings: recipe.servings || 4,
  };
}

export async function getRecipes(): Promise<Recipe[]> {
  if (!client) return byDateDesc((seed.recipes as Recipe[]).map(clean));
  const list = await client.fetch<Recipe[]>(
    `*[_type == "recipe" && defined(slug.current)] | order(publishedAt desc){ ${RECIPE_FIELDS} }`,
    {},
    REVALIDATE,
  );
  return list.map(clean);
}

export async function getRecipe(slug: string): Promise<Recipe | null> {
  const all = await getRecipes();
  return all.find((r) => r.slug === slug) ?? null;
}

export async function getCategories(): Promise<Category[]> {
  const list = client
    ? await client.fetch<Category[]>(
        `*[_type == "category" && defined(slug.current)]{ ${CATEGORY_FIELDS} }`,
        {},
        REVALIDATE,
      )
    : (seed.categories as Category[]);
  return [...list].sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, "pt"),
  );
}

export async function getMenus(): Promise<Menu[]> {
  if (!client) {
    const recipes = (seed.recipes as Recipe[]).map(clean);
    const menus = (seed.menus as Array<Omit<Menu, "recipes"> & { recipeSlugs: string[] }>).map(
      ({ recipeSlugs, ...menu }) => ({
        ...menu,
        recipes: recipeSlugs
          .map((s) => recipes.find((r) => r.slug === s))
          .filter(Boolean) as Recipe[],
      }),
    );
    return byDateDesc(menus);
  }
  const list = await client.fetch<Menu[]>(
    `*[_type == "menu" && defined(slug.current)] | order(publishedAt desc){
      _id, title, "slug": slug.current, summary, "image": image.asset->url,
      videoUrl, servings, publishedAt,
      "recipes": recipes[]->{ ${RECIPE_FIELDS} }
    }`,
    {},
    REVALIDATE,
  );
  return list.map((m) => ({ ...m, recipes: (m.recipes ?? []).filter(Boolean).map(clean) }));
}

export async function getMenu(slug: string): Promise<Menu | null> {
  const all = await getMenus();
  return all.find((m) => m.slug === slug) ?? null;
}

export function recipesInCategory(recipes: Recipe[], slug: string): Recipe[] {
  return recipes.filter((r) => r.categories.some((c) => c.slug === slug));
}

// ---------- Guia de ingredientes

const GUIDE_FIELDS = `
  _id, title, "slug": slug.current, summary, "image": image.asset->url,
  groups[]{ title, rows[]{ country, name, where, note, status } },
  conversions[]{ label, value, note, status },
  tips[]{ text, status },
  "relatedRecipes": relatedRecipes[]->{ _id, title, "slug": slug.current },
  publishedAt
`;

function cleanGuide(g: Guide): Guide {
  return {
    ...g,
    groups: (g.groups ?? []).map((grp) => ({ ...grp, rows: grp.rows ?? [] })),
    conversions: g.conversions ?? [],
    tips: g.tips ?? [],
    relatedRecipes: (g.relatedRecipes ?? []).filter(Boolean),
  };
}

export async function getGuides(): Promise<Guide[]> {
  if (!client) {
    const recipes = seed.recipes as Recipe[];
    const guides = (seed.guides as Array<Omit<Guide, "relatedRecipes"> & { relatedRecipeSlugs?: string[] }>).map(
      ({ relatedRecipeSlugs, ...g }) => ({
        ...g,
        relatedRecipes: (relatedRecipeSlugs ?? [])
          .map((s) => recipes.find((r) => r.slug === s))
          .filter(Boolean)
          .map((r) => ({ _id: r!._id, title: r!.title, slug: r!.slug })),
      }),
    );
    return byDateDesc(guides.map(cleanGuide));
  }
  const list = await client.fetch<Guide[]>(
    `*[_type == "ingredientGuide" && defined(slug.current)] | order(publishedAt desc){ ${GUIDE_FIELDS} }`,
    {},
    REVALIDATE,
  );
  return list.map(cleanGuide);
}

export async function getGuide(slug: string): Promise<Guide | null> {
  const all = await getGuides();
  return all.find((g) => g.slug === slug) ?? null;
}

// ---------- Temas sazonais

// Temas do Studio + calendário automático (ver lib/themes.ts). Nunca rebenta o site.
export async function getThemes(): Promise<SeasonalThemeDoc[]> {
  let custom: SeasonalThemeDoc[] = [];
  try {
    if (client) {
      const list = await client.fetch<SeasonalThemeDoc[]>(
        `*[_type == "seasonalTheme" && defined(theme) && defined(startsAt) && defined(endsAt)]{ _id, title, theme, startsAt, endsAt, enabled, bannerText, bannerLink }`,
        {},
        REVALIDATE,
      );
      custom = (list ?? []).filter((t) => isThemeKey(t.theme));
    }
  } catch {
    custom = [];
  }
  return buildThemes(custom);
}
