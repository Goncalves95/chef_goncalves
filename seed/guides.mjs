// Fichas do Guia de ingredientes. "status": "testado" (já experimentei) ou "teorico" (equivalência por pesquisa).
// Muda o estado no Sanity quando testares cada coisa.
export const guides = [
  {
    slug: "farinhas-portugal-suica",
    title: "Farinhas: de Portugal e França para a Suíça",
    summary:
      "Na Suíça quase não se vê T45, T55 ou T65 na embalagem. Aqui ficam as equivalências e o que muda na prática.",
    publishedAt: "2026-12-13T16:00:00.000Z",
    relatedRecipeSlugs: ["rabanada-de-brioche-calda-de-porto"],
    groups: [
      {
        title: "T45 · bolos e pastelaria fina",
        rows: [
          {
            country: "Suíça",
            name: "Weissmehl (tipo 400)",
            where: "Migros, Coop (ex.: M-Budget Haushaltmehl)",
            note: "Tem mais proteína do que uma T45 francesa. Em bolos muito delicados, troca 10 a 15 % da farinha por amido de milho (maizena).",
            status: "teorico",
          },
          { country: "Alemanha", name: "Type 405", where: null, note: null, status: "teorico" },
        ],
      },
      {
        title: "T55 · pão, croissants, massa folhada",
        rows: [
          {
            country: "Suíça",
            name: "Weissmehl tipo 550",
            where: "Migros: linhas Bio e TerraSuisse",
            note: "O tipo raramente vem na embalagem; confirma pela linha do produto.",
            status: "teorico",
          },
          { country: "Alemanha", name: "Type 550", where: null, note: null, status: "teorico" },
        ],
      },
      {
        title: "T65 · baguete e pão rústico",
        rows: [
          {
            country: "Suíça",
            name: "Halbweissmehl (tipo 720 ou 812)",
            where: "Migros: TerraSuisse Halbweissmehl",
            note: "Mais escuro do que a T65; os minerais (0,65 a 0,80 %) são parecidos.",
            status: "teorico",
          },
        ],
      },
      {
        title: "T110 · integral clara",
        rows: [
          {
            country: "Suíça",
            name: "Ruchmehl",
            where: "Migros, Coop",
            note: "Para um integral completo, usa Vollkornmehl.",
            status: "teorico",
          },
        ],
      },
      {
        title: "Massa fresca",
        rows: [
          {
            country: "Itália",
            name: "Farina 00, ou 00 e semola rimacinata em partes iguais",
            where: "Lojas italianas; vê também no Coop e no Migros",
            note: "O Weissmehl é uma farinha forte e dá massa mais rija do que a 00.",
            status: "teorico",
          },
        ],
      },
    ],
    conversions: [
      {
        label: "Proteína mínima por tipo suíço",
        value: "400: 11,5 % · 550: 12 % · 720: 12,5 %",
        note: "O tipo só diz o refinamento. Confirma a proteína na tabela nutricional (por 100 g).",
        status: "teorico",
      },
    ],
    tips: [
      {
        text: "O Zopfmehl costuma ter mais proteína do que o Weissmehl comum. Procura 12 % ou mais na tabela nutricional para brioche e croissants.",
        status: "teorico",
      },
      {
        text: "Na Suíça, guia-te pelos nomes (Weissmehl, Halbweissmehl, Ruchmehl) e pela proteína, mais do que pelo número do tipo.",
        status: "teorico",
      },
    ],
  },
  {
    slug: "massa-fresca-hidratacao",
    title: "Massa fresca: porque fica dura?",
    summary: "Notas dos meus testes de massa fresca com as farinhas que se encontram na Suíça.",
    publishedAt: "2026-12-13T16:05:00.000Z",
    relatedRecipeSlugs: [],
    groups: [],
    conversions: [
      {
        label: "Hidratação da massa fresca com ovos",
        value: "cerca de 50 a 57 % do peso da farinha",
        note: "300 g de farinha com 2 ovos e 4 gemas dão cerca de 57 %.",
        status: "teorico",
      },
    ],
    tips: [
      {
        text: "300 g de Weissmehl com 3 ovos deram uma massa fresca dura.",
        status: "testado",
      },
      {
        text: "Para a próxima: 300 g de Weissmehl, 2 ovos, 4 gemas, 1 colher de sopa de azeite e uma pitada de sal; amassar 8 a 10 minutos e deixar descansar 1 hora.",
        status: "teorico",
      },
      {
        text: "Se a farinha for 00 ou metade 00 e metade semola rimacinata, a massa fica mais macia do que com Weissmehl.",
        status: "teorico",
      },
    ],
  },
];
