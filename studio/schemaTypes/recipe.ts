import { defineArrayMember, defineField, defineType } from "sanity";

const UNITS = ["g", "kg", "ml", "l", "c. de sopa", "c. de chá", "dentes", "ramo", "ramos", "tiras", "bolas"];

export const recipe = defineType({
  name: "recipe",
  title: "Receita",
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
    defineField({
      name: "summary",
      title: "Resumo",
      type: "text",
      rows: 2,
      description: "Uma frase que aparece no cartão da receita.",
    }),
    defineField({ name: "image", title: "Foto do prato", type: "image", options: { hotspot: true } }),
    defineField({
      name: "videoUrl",
      title: "Vídeo no YouTube",
      type: "url",
      description: "Cola o link do vídeo. Aparece embutido no topo da receita.",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "categories",
      title: "Categorias",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      description: "Escolhe quantas quiseres: por exemplo Natal + Entrada + Marisco.",
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "servings",
      title: "Porções",
      type: "number",
      initialValue: 4,
      validation: (r) => r.required().min(1).max(24),
    }),
    defineField({ name: "activeTime", title: "Tempo ativo (minutos)", type: "number" }),
    defineField({
      name: "ingredientGroups",
      title: "Ingredientes",
      type: "array",
      description: "Divide por grupos (Molho, Puré…). Os valores numéricos ajustam-se quando mudam as porções.",
      of: [
        defineArrayMember({
          type: "object",
          name: "ingredientGroup",
          title: "Grupo",
          fields: [
            defineField({ name: "title", title: "Nome do grupo", type: "string", description: "Opcional, por exemplo Molho." }),
            defineField({
              name: "items",
              title: "Ingredientes",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "ingredient",
                  title: "Ingrediente",
                  fields: [
                    defineField({ name: "amount", title: "Quantidade", type: "number" }),
                    defineField({
                      name: "unit",
                      title: "Unidade",
                      type: "string",
                      options: { list: UNITS.map((u) => ({ title: u, value: u })) },
                      description: "Deixa vazio para contagens (2 ovos) ou sem quantidade (sal).",
                    }),
                    defineField({ name: "name", title: "Ingrediente", type: "string", validation: (r) => r.required() }),
                    defineField({
                      name: "note",
                      title: "Nota",
                      type: "string",
                      description: "Aparece a cinzento e não muda com as porções, por exemplo: cerca de 350 g.",
                    }),
                  ],
                  preview: {
                    select: { amount: "amount", unit: "unit", name: "name" },
                    prepare: ({ amount, unit, name }) => ({
                      title: [amount, unit, name].filter((v) => v !== undefined && v !== null && v !== "").join(" "),
                    }),
                  },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title", items: "items" }, prepare: ({ title, items }) => ({ title: title || "Ingredientes", subtitle: `${items?.length ?? 0} itens` }) },
        }),
      ],
    }),
    defineField({
      name: "steps",
      title: "Modo de confeção",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 3 })],
      description: "Um passo por linha da lista, pela ordem.",
    }),
    defineField({ name: "plating", title: "Empratamento", type: "text", rows: 3 }),
    defineField({ name: "tip", title: "Dica do chef", type: "text", rows: 2 }),
    defineField({
      name: "relatedRecipes",
      title: "Receitas relacionadas",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "recipe" }] })],
      description:
        "Bases ou molhos usados neste prato (por exemplo manteiga noisette). Aparece uma secção com links; na receita da base aparece sozinho o 'Usada em'.",
    }),
    defineField({
      name: "publishedAt",
      title: "Data de publicação",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      description: "A página inicial mostra primeiro as receitas com a data mais recente.",
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: "Mais recentes", name: "recent", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", media: "image", subtitle: "summary" } },
});
