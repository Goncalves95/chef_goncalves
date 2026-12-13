import { defineArrayMember, defineField, defineType } from "sanity";

const status = defineField({
  name: "status",
  title: "Estado",
  type: "string",
  options: {
    list: [
      { title: "Testado por mim", value: "testado" },
      { title: "Teórico (ainda não testei)", value: "teorico" },
    ],
    layout: "radio",
  },
  initialValue: "teorico",
  validation: (r) => r.required(),
});

export const ingredientGuide = defineType({
  name: "ingredientGuide",
  title: "Guia de ingredientes",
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
    defineField({ name: "image", title: "Foto", type: "image", options: { hotspot: true } }),
    defineField({
      name: "groups",
      title: "Equivalências por país",
      type: "array",
      description: "Cada grupo é um caso, por exemplo \"T55 · pão e croissants\", com uma linha por país.",
      of: [
        defineArrayMember({
          type: "object",
          name: "guideGroup",
          fields: [
            defineField({ name: "title", title: "Grupo", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "rows",
              title: "Países",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "guideRow",
                  fields: [
                    defineField({ name: "country", title: "País", type: "string", validation: (r) => r.required() }),
                    defineField({ name: "name", title: "Nome / produto", type: "string", validation: (r) => r.required() }),
                    defineField({ name: "where", title: "Onde comprar", type: "string" }),
                    defineField({ name: "note", title: "Notas", type: "text", rows: 2 }),
                    status,
                  ],
                  preview: { select: { title: "name", subtitle: "country" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "conversions",
      title: "Medidas e conversões",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "guideConversion",
          fields: [
            defineField({ name: "label", title: "O quê", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", title: "Valor", type: "string", validation: (r) => r.required() }),
            defineField({ name: "note", title: "Notas", type: "text", rows: 2 }),
            status,
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({
      name: "tips",
      title: "Dicas",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "guideTip",
          fields: [defineField({ name: "text", title: "Dica", type: "text", rows: 3, validation: (r) => r.required() }), status],
          preview: { select: { title: "text", subtitle: "status" } },
        }),
      ],
    }),
    defineField({
      name: "relatedRecipes",
      title: "Receitas relacionadas",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "recipe" }] })],
    }),
    defineField({
      name: "publishedAt",
      title: "Data de publicação",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "summary", media: "image" } },
});
