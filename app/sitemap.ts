import type { MetadataRoute } from "next";
import { getCategories, getMenus, getRecipes } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [recipes, categories, menus] = await Promise.all([getRecipes(), getCategories(), getMenus()]);
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/receitas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/menus`, changeFrequency: "weekly", priority: 0.7 },
    ...recipes.map((r) => ({
      url: `${siteUrl}/receitas/${r.slug}`,
      lastModified: new Date(r.publishedAt),
      priority: 0.9,
    })),
    ...menus.map((m) => ({ url: `${siteUrl}/menus/${m.slug}`, lastModified: new Date(m.publishedAt), priority: 0.6 })),
    ...categories.map((c) => ({ url: `${siteUrl}/categoria/${c.slug}`, priority: 0.5 })),
  ];
}
