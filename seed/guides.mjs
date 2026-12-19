// Fichas do Guia de ingredientes. "status": "testado" (já experimentei) ou "teorico" (equivalência por pesquisa).
// Muda o estado no Sanity quando testares cada coisa.
export const guides = [
  {
    slug: "farinhas-portugal-suica",
    seoDescription: "Equivalências das farinhas T45, T55 e T65 na Suíça (Weissmehl, Halbweissmehl, Ruchmehl), com onde comprar e o que muda na prática.",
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
    seoDescription: "Porque a massa fresca fica dura: hidratação, farinha certa e as quantidades que testei com farinhas suíças.",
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
  {
    slug: "agar-agar-como-usar",
    seoDescription: "Quanto agar-agar usar por 100 ml, como o ativar, como trocar a gelatina e como corrigir um gel mole. Doses por textura.",
    title: "Agar-agar: que quantidade usar e como funciona",
    summary:
      "Doses por tipo de textura, como o ativar e como trocar a gelatina. Com os erros que estragam o gel.",
    publishedAt: "2026-12-19T13:30:00.000Z",
    relatedRecipeSlugs: [
      "bolo-de-cenoura-calda-de-laranja-ganache-e-chantilly",
      "panna-cotta-de-baunilha-coulis-de-framboesa",
    ],
    groups: [
      {
        title: "Onde encontrar (em pó)",
        rows: [
          {
            country: "Suíça",
            name: "Texturas Agar (Ferran Adrià), agar-agar puro em pó",
            where: "Lojas online de gastronomia e pastelaria profissional",
            note: "É o que eu uso, e as doses desta página são para ele.",
            status: "testado",
          },
          {
            country: "Suíça",
            name: "Gelificante vegetal com agar-agar (ex.: Pâtissier)",
            where: "Migros e Coop",
            note: "É o mais fácil de encontrar, mas pode ser uma mistura. Lê a lista de ingredientes: se não for só agar-agar, segue a dose da embalagem em vez da desta página.",
            status: "teorico",
          },
          {
            country: "Portugal",
            name: "Agar-agar em pó",
            where: "Lojas de produtos naturais e ervanárias",
            note: null,
            status: "teorico",
          },
          {
            country: "Brasil",
            name: "Ágar-ágar em pó",
            where: "Lojas de produtos naturais e de ingredientes para confeitaria",
            note: "No Brasil também se escreve ágar-ágar.",
            status: "teorico",
          },
        ],
      },
    ],
    conversions: [
      {
        label: "Gel mole (panna cotta, creme)",
        value: "0,4 a 0,5 g por 100 ml",
        note: "Treme e desenforma sem partir.",
        status: "teorico",
      },
      {
        label: "Gel firme (cubos, gelatina de fruta)",
        value: "0,8 a 1 g por 100 ml",
        note: "Corta-se em cubos limpos.",
        status: "teorico",
      },
      {
        label: "Gel para triturar (pontos e gotas de restaurante)",
        value: "1 g por 100 ml",
        note: "É o gel de citrinos das nossas receitas: 1,5 g para 150 ml. Solidifica e depois tritura-se até ficar liso.",
        status: "teorico",
      },
      {
        label: "Pérolas ou caviar",
        value: "0,5 a 0,8 g por 100 ml",
        note: "Gotas do líquido quente num óleo neutro bem frio.",
        status: "teorico",
      },
      {
        label: "Trocar gelatina por agar-agar",
        value: "1 g de agar-agar ≈ 8 g de gelatina em pó",
        note: "Regra aproximada. A textura muda, por isso testa antes.",
        status: "teorico",
      },
      {
        label: "Medir sem balança",
        value: "½ c. de chá de pó ≈ 1 a 1,5 g",
        note: "É impreciso. O ideal é uma balança de 0,1 g.",
        status: "teorico",
      },
    ],
    tips: [
      {
        text: "O agar-agar só ativa depois de ferver 1 a 2 minutos, a mexer. A gelatina não pode ferver, mas o agar tem de ferver.",
        status: "teorico",
      },
      {
        text: "Dispersa o pó no líquido frio antes de aquecer, para não fazer grumos.",
        status: "teorico",
      },
      {
        text: "Solidifica sozinho entre 35 e 40 °C, sem frigorífico. Se demorares, endurece na panela: volta a aquecer e mexe.",
        status: "teorico",
      },
      {
        text: "Líquidos ácidos (laranja, limão, maracujá) enfraquecem o gel. Usa a dose mais alta da tabela.",
        status: "teorico",
      },
      {
        text: "Se o gel ficar duro ou quebradiço, tritura-o com uma colher de líquido para fazer um gel liso e cremoso. É assim que se fazem os pontos de gel nos pratos de restaurante.",
        status: "teorico",
      },
      {
        text: "Ao contrário da gelatina, o agar-agar não derrete na boca e dá um gel mais quebradiço. Para uma textura cremosa, usa menos ou tritura.",
        status: "teorico",
      },
      {
        text: "O gel é reversível: se ficou mole, volta a aquecer até derreter, junta 0,2 a 0,3 g de agar-agar por 100 ml (disperso numa colher de líquido frio) e ferve outra vez 1 a 2 minutos. Se ficou duro, derrete e junta um pouco de líquido. Não repitas mais de 2 vezes: ferver demasiado, sobretudo com ácidos, enfraquece o agar.",
        status: "teorico",
      },
      {
        text: "Aguenta o calor, só derrete acima de cerca de 85 °C. Serve para sobremesas que ficam fora do frigorífico.",
        status: "teorico",
      },
      {
        text: "É vegetal, por isso serve para versões vegetarianas. Na panna cotta fica mais firme e menos cremosa do que com gelatina.",
        status: "teorico",
      },
      {
        text: "As doses são para agar-agar em pó. Os flocos e as barras têm outra força: vê a conversão na embalagem.",
        status: "teorico",
      },
      {
        text: "A força varia com a marca. Testa a dose uma vez antes do jantar.",
        status: "teorico",
      },
    ],
  },
];
