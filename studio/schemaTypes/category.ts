import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Categoria",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Endereço (slug)",
      type: "slug",
      options: { source: "title", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kind",
      title: "Tipo de categoria",
      type: "string",
      description: "Agrupa as categorias no site: ocasião (Natal), tipo de prato (Entrada) ou ingrediente principal (Peixe).",
      options: {
        layout: "radio",
        list: [
          { title: "Ocasião (Natal, Ano Novo…)", value: "ocasiao" },
          { title: "Tipo de prato (Entrada, Sobremesa…)", value: "prato" },
          { title: "Ingrediente principal (Peixe, Carne…)", value: "principal" },
          { title: "Base ou técnica (Molhos, Massas, Cortes…)", value: "base" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "order",
      title: "Ordem",
      type: "number",
      description: "Número menor aparece primeiro dentro do mesmo tipo.",
    }),
  ],
  orderings: [
    { title: "Tipo e ordem", name: "kindOrder", by: [{ field: "kind", direction: "asc" }, { field: "order", direction: "asc" }] },
  ],
  preview: { select: { title: "title", subtitle: "kind" } },
});
