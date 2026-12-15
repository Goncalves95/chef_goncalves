import { defineArrayMember, defineField, defineType } from "sanity";

export const CATEGORIES = [
  "Facas e cortes",
  "Panelas e frigideiras",
  "Medição e termómetros",
  "Utensílios",
  "Pastelaria",
  "Pequenos eletrodomésticos",
  "Louça e empratamento",
  "Livros",
  "Outros",
];

export const product = defineType({
  name: "product",
  title: "Produto recomendado",
  type: "document",
  description: "Aparece na página «Recomendados». Recomenda só o que usas ou testaste.",
  fields: [
    defineField({ name: "title", title: "Nome do produto", type: "string", validation: (r) => r.required() }),
    defineField({ name: "active", title: "Mostrar no site", type: "boolean", initialValue: true }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      options: { list: CATEGORIES },
      initialValue: "Utensílios",
    }),
    defineField({
      name: "why",
      title: "Porque o recomendo",
      type: "text",
      rows: 3,
      description: "Uma ou duas frases na tua voz: para que serve, porque o usas, o que o torna bom.",
      validation: (r) => r.required().max(400),
    }),
    defineField({ name: "tested", title: "Testado por mim", type: "boolean", initialValue: true, description: "Desliga se ainda não o usaste." }),
    defineField({
      name: "image",
      title: "Foto",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Texto alternativo", type: "string", validation: (r) => r.max(140) })],
    }),
    defineField({
      name: "links",
      title: "Onde comprar (um link por país)",
      type: "array",
      description: "Só os países onde existir. Cola o teu link de afiliado (ex.: de «Obter link» no Amazon Associates).",
      of: [
        defineArrayMember({
          type: "object",
          name: "storeLink",
          fields: [
            defineField({
              name: "country",
              title: "País",
              type: "string",
              options: { list: [{ title: "Brasil", value: "BR" }, { title: "Portugal", value: "PT" }, { title: "Suíça", value: "CH" }, { title: "Outro / todos", value: "OUTRO" }], layout: "radio" },
              validation: (r) => r.required(),
            }),
            defineField({ name: "store", title: "Loja", type: "string", description: "Ex.: Amazon.com.br, Amazon.es, Galaxus, Mercado Livre", validation: (r) => r.required() }),
            defineField({
              name: "url",
              title: "Link",
              type: "url",
              validation: (r) => r.required().uri({ scheme: ["https"] }),
            }),
          ],
          preview: { select: { title: "store", subtitle: "country" } },
        }),
      ],
    }),
    defineField({ name: "order", title: "Ordem (menor primeiro)", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Ordem", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", subtitle: "category", media: "image", active: "active" },
    prepare: ({ title, subtitle, media, active }) => ({ title: `${active === false ? "⏸ " : ""}${title}`, subtitle, media }),
  },
});
