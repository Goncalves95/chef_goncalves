import { defineField, defineType } from "sanity";

export const comment = defineType({
  name: "comment",
  title: "Comentário",
  type: "document",
  description: "Comentários dos visitantes. Só aparecem no site depois de marcares «Aprovado».",
  fields: [
    defineField({ name: "approved", title: "Aprovado (aparece no site)", type: "boolean", initialValue: false }),
    defineField({ name: "recipeTitle", title: "Receita", type: "string", readOnly: true }),
    defineField({ name: "recipeSlug", title: "Endereço da receita", type: "string", readOnly: true }),
    defineField({ name: "name", title: "Nome", type: "string" }),
    defineField({ name: "text", title: "Comentário", type: "text", rows: 4, description: "Podes corrigir gralhas antes de aprovar." }),
    defineField({ name: "stars", title: "Estrelas", type: "number", readOnly: true }),
    defineField({ name: "createdAt", title: "Data", type: "datetime", readOnly: true }),
  ],
  orderings: [{ title: "Mais recentes", name: "newest", by: [{ field: "createdAt", direction: "desc" }] }],
  preview: {
    select: { name: "name", text: "text", approved: "approved", recipe: "recipeTitle", stars: "stars" },
    prepare: ({ name, text, approved, recipe, stars }) => ({
      title: `${approved ? "✅" : "⏳"} ${name || "Visitante"} · ${stars ?? "?"}★ · ${recipe || ""}`,
      subtitle: text,
    }),
  },
});
