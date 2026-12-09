export type CategoryKind = "ocasiao" | "prato" | "principal";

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
  videoUrl?: string | null;
  servings: number;
  activeTime?: number | null;
  ingredientGroups: IngredientGroup[];
  steps: string[];
  plating?: string | null;
  tip?: string | null;
  categories: Category[];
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

export const KIND_LABEL: Record<CategoryKind, string> = {
  ocasiao: "Ocasião",
  prato: "Tipo de prato",
  principal: "Ingrediente principal",
};
