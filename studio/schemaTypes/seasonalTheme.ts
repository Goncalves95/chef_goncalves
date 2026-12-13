import { defineField, defineType } from "sanity";

const THEMES = [
  { title: "Natal", value: "natal" },
  { title: "Ano Novo", value: "ano-novo" },
  { title: "Dia dos Namorados", value: "namorados" },
  { title: "Dia dos Namorados (Brasil)", value: "namorados-br" },
  { title: "Páscoa", value: "pascoa" },
  { title: "Halloween", value: "halloween" },
];

export const seasonalTheme = defineType({
  name: "seasonalTheme",
  title: "Tema sazonal",
  type: "document",
  description:
    "O site já muda sozinho nas datas normais de cada ocasião. Cria um destes só para mudar as datas ou o texto da faixa, ou para desligar uma ocasião.",
  fields: [
    defineField({
      name: "title",
      title: "Nome (só para ti)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "theme",
      title: "Tema",
      type: "string",
      options: { list: THEMES, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "startsAt",
      title: "Começa em",
      type: "datetime",
      description: "Data e hora a que o tema liga (hora do teu computador).",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "endsAt",
      title: "Termina em",
      type: "datetime",
      description: "Data e hora a que o tema desliga.",
      validation: (r) =>
        r.required().custom((end, ctx) => {
          const start = (ctx.document as { startsAt?: string } | undefined)?.startsAt;
          if (end && start && new Date(end) <= new Date(start)) return "O fim tem de ser depois do início.";
          return true;
        }),
    }),
    defineField({
      name: "enabled",
      title: "Ativo",
      type: "boolean",
      initialValue: true,
      description: "Desliga para esta ocasião não aparecer de todo, nem a automática.",
    }),
    defineField({
      name: "bannerText",
      title: "Texto da faixa no topo",
      type: "string",
      description: "Opcional. Frase curta, por exemplo: Menu de Natal: a ceia completa.",
      validation: (r) => r.max(90),
    }),
    defineField({
      name: "bannerLink",
      title: "Link da faixa",
      type: "string",
      description: "Opcional. Um caminho do site (/menus/menu-de-natal) ou um endereço completo (https://...).",
      validation: (r) =>
        r.custom((v) => {
          if (!v) return true;
          return /^(\/|https?:\/\/)/.test(v) ? true : "Começa por / ou por https://";
        }),
    }),
  ],
  orderings: [{ title: "Início", name: "start", by: [{ field: "startsAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", start: "startsAt", end: "endsAt", enabled: "enabled" },
    prepare: ({ title, start, end, enabled }: { title?: string; start?: string; end?: string; enabled?: boolean }) => ({
      title: `${title ?? "Tema"}${enabled === false ? " (desligado)" : ""}`,
      subtitle: `${start ? start.slice(0, 10) : "?"} → ${end ? end.slice(0, 10) : "?"}`,
    }),
  },
});
