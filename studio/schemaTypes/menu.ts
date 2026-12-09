import { defineArrayMember, defineField, defineType } from "sanity";

export const menu = defineType({
  name: "menu",
  title: "Menu",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Endereço (slug)",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", title: "Resumo", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Foto do menu", type: "image", options: { hotspot: true } }),
    defineField({
      name: "videoUrl",
      title: "Vídeo do menu no YouTube",
      type: "url",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),
    defineField({ name: "servings", title: "Porções", type: "number", initialValue: 4 }),
    defineField({
      name: "recipes",
      title: "Receitas do menu",
      type: "array",
      description: "Pela ordem em que aparecem: entrada, prato principal, sobremesa.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "recipe" }] })],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "publishedAt",
      title: "Data de publicação",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "title", media: "image", subtitle: "summary" } },
});
