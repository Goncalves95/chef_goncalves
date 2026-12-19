export type CategoryKind = "ocasiao" | "prato" | "principal" | "base";

export type Category = {
  _id: string;
  title: string;
  slug: string;
  kind: CategoryKind;
  order?: number | null;
};

export type Ingredient = {
  amount?: number | null;
  unit?: string | null;
  name: string;
  note?: string | null;
};

export type IngredientGroup = {
  title?: string | null;
  items: Ingredient[];
};

export type Recipe = {
  _id: string;
  title: string;
  slug: string;
  summary?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  seoDescription?: string | null;
  gallery?: { url: string; alt?: string | null; caption?: string | null }[] | null;
  videoUrl?: string | null;
  servings: number;
  activeTime?: number | null;
  cookTime?: number | null;
  cuisine?: string | null;
  ingredientGroups: IngredientGroup[];
  steps: string[];
  plating?: string | null;
  tip?: string | null;
  categories: Category[];
  relatedSlugs?: string[];
  publishedAt: string;
};

export type Menu = {
  _id: string;
  title: string;
  slug: string;
  summary?: string | null;
  image?: string | null;
  videoUrl?: string | null;
  servings?: number | null;
  recipes: Recipe[];
  publishedAt: string;
};

export type Verification = "testado" | "teorico";

export type GuideRow = {
  country: string;
  name: string;
  where?: string | null;
  note?: string | null;
  status: Verification;
};

export type GuideGroup = { title: string; rows: GuideRow[] };
export type GuideConversion = { label: string; value: string; note?: string | null; status: Verification };
export type GuideTip = { text: string; status: Verification };

export type Guide = {
  _id: string;
  title: string;
  slug: string;
  summary?: string | null;
  seoDescription?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  groups: GuideGroup[];
  conversions: GuideConversion[];
  tips: GuideTip[];
  relatedRecipes: { _id: string; title: string; slug: string }[];
  publishedAt: string;
};

export const VERIFICATION_LABEL: Record<Verification, string> = {
  testado: "Testado por mim",
  teorico: "Teórico",
};

export const KIND_LABEL: Record<CategoryKind, string> = {
  ocasiao: "Ocasião",
  prato: "Tipo de prato",
  principal: "Ingrediente principal",
  base: "Bases e técnicas",
};

// Só o que o cartão de receita precisa (leve para enviar para o navegador).
export type RecipeCardData = Pick<
  Recipe,
  "_id" | "title" | "slug" | "summary" | "image" | "imageAlt" | "servings" | "activeTime" | "categories" | "publishedAt"
>;

export type NavGroup = { title: string; items: { title: string; href: string }[] };
