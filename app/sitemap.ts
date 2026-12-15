import type { MetadataRoute } from "next";
import { getCategories, getGuides, getMenus, getRecipes } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [recipes, categories, menus, guides] = await Promise.all([
    getRecipes(),
    getCategories(),
    getMenus(),
    getGuides(),
  ]);
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/receitas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/menus`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/guia`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/sobre`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/recomendados`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/termos`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/aviso-legal`, changeFrequency: "yearly", priority: 0.2 },
    ...guides.map((g) => ({ url: `${siteUrl}/guia/${g.slug}`, lastModified: new Date(g.publishedAt), priority: 0.7 })),
    ...recipes.map((r) => ({
      url: `${siteUrl}/receitas/${r.slug}`,
      lastModified: new Date(r.publishedAt),
      priority: 0.9,
    })),
    ...menus.map((m) => ({ url: `${siteUrl}/menus/${m.slug}`, lastModified: new Date(m.publishedAt), priority: 0.6 })),
    ...categories.map((c) => ({ url: `${siteUrl}/categoria/${c.slug}`, priority: 0.5 })),
  ];
}
