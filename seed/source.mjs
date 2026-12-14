// Fonte única das receitas de exemplo.
// `npm run seed` gera daqui: seed/seed.json (para o site sem Sanity) e seed/sanity-seed.ndjson (para importar no Sanity).

const i = (amount, unit, name, note) => ({ amount: amount ?? null, unit: unit ?? null, name, ...(note ? { note } : {}) });
const g = (title, items) => ({ title, items });

export const categories = [
  { slug: "natal", title: "Natal", kind: "ocasiao", order: 1 },
  { slug: "ano-novo", title: "Ano Novo", kind: "ocasiao", order: 2 },
  { slug: "dia-dos-namorados", title: "Dia dos Namorados", kind: "ocasiao", order: 3 },
  { slug: "entrada", title: "Entrada", kind: "prato", order: 1 },
  { slug: "prato-principal", title: "Prato principal", kind: "prato", order: 2 },
  { slug: "sobremesa", title: "Sobremesa", kind: "prato", order: 3 },
  { slug: "peixe", title: "Peixe", kind: "principal", order: 1 },
  { slug: "carne", title: "Carne", kind: "principal", order: 2 },
  { slug: "marisco", title: "Marisco", kind: "principal", order: 3 },
  { slug: "vegetariano", title: "Vegetariano", kind: "principal", order: 4 },
  { slug: "bases-e-molhos", title: "Bases e molhos", kind: "prato", order: 4 },
  { slug: "molhos", title: "Molhos", kind: "base", order: 1 },
  { slug: "massas", title: "Massas", kind: "base", order: 2 },
  { slug: "cortes-e-tecnicas", title: "Cortes e técnicas", kind: "base", order: 3 },
  { slug: "caldos-e-fundos", title: "Caldos e fundos", kind: "base", order: 4 },
  { slug: "cremes-e-recheios", title: "Cremes e recheios", kind: "base", order: 5 },
];

export const recipes = [
  // ---------------------------------------------------------------- NATAL
  {
    slug: "vieira-braseada-pure-de-couve-flor",
    title: "Vieira braseada com puré de couve-flor e manteiga noisette",
    summary: "Vieiras com crosta dourada, puré de couve-flor de seda e manteiga noisette com avelãs.",
    servings: 4,
    activeTime: 35,
    categories: ["natal", "entrada", "marisco"],
    related: ["manteiga-noisette"],
    publishedAt: "2026-12-09T09:02:00Z",
    ingredientGroups: [
      g("Vieiras", [i(12, null, "vieiras grandes, sem coral", "cerca de 350 g")]),
      g("Puré de couve-flor", [
        i(1, null, "couve-flor pequena", "cerca de 600 g de floretes"),
        i(300, "ml", "leite"),
        i(100, "ml", "água"),
        i(40, "g", "manteiga"),
        i(0.5, "c. de chá", "sal"),
      ]),
      g("Manteiga noisette", [
        i(60, "g", "manteiga"),
        i(30, "g", "avelãs torradas e picadas"),
        i(0.5, null, "limão", "só o sumo"),
      ]),
      g("Para selar e finalizar", [
        i(10, "g", "manteiga"),
        i(1, "c. de sopa", "óleo neutro"),
        i(null, null, "Ciboulette e flor de sal"),
      ]),
    ],
    steps: [
      "Coze os floretes no leite e na água com o sal, 12 a 15 minutos, até se desfazerem. Escorre e guarda 100 ml do líquido.",
      "Tritura com 40 g de manteiga, juntando o líquido aos poucos, até ficar liso e espesso como um creme. Acerta o sal, passa por uma peneira para ficar de seda e mantém quente.",
      "Derrete 60 g de manteiga em lume médio, a mexer, 4 a 5 minutos, até dourar e cheirar a avelã. Tira do lume e junta o sumo de limão e as avelãs.",
      "Seca muito bem as vieiras com papel e tempera com sal só no último momento. Se forem congeladas, descongela-as de um dia para o outro no frigorífico, sobre papel absorvente, escorre a água que largarem e seca de novo antes de selar.",
      "Aquece o óleo numa frigideira bem quente e sela as vieiras 90 segundos sem mexer, até terem crosta dourada. Vira, junta 10 g de manteiga e deixa mais 30 a 45 segundos. Tira logo da frigideira.",
    ],
    plating:
      "Faz um traço de puré com as costas de uma colher, pousa 3 vieiras em triângulo, põe gotas de noisette com avelãs à volta e termina com ciboulette e flor de sal.",
    tip: "Duas coisas fazem a diferença: vieira bem seca e frigideira bem quente.",
  },
  {
    slug: "filete-de-vaca-molho-de-vinho-do-porto",
    title: "Filete de vaca com molho de vinho do Porto, puré de seda e cenouras glaceadas",
    summary: "Medalhões de filete no ponto, molho de Porto brilhante, puré de seda e cenouras glaceadas.",
    servings: 4,
    activeTime: 60,
    categories: ["natal", "prato-principal", "carne"],
    publishedAt: "2026-12-09T09:01:00Z",
    ingredientGroups: [
      g("Carne", [
        i(4, null, "medalhões de filete de vaca (Rinderfilet, corte do centro)", "180 g cada"),
        i(2, "c. de sopa", "óleo"),
        i(20, "g", "manteiga"),
        i(2, "dentes", "alho", "com casca, esmagados"),
        i(3, "ramos", "tomilho"),
        i(null, null, "Sal e pimenta"),
      ]),
      g("Molho de Porto", [
        i(2, null, "chalotas", "picadas finas"),
        i(200, "ml", "vinho do Porto tinto"),
        i(200, "ml", "vinho tinto"),
        i(400, "ml", "caldo de carne (Rindsfond)"),
        i(1, "ramo", "tomilho"),
        i(30, "g", "manteiga", "fria, em cubos"),
      ]),
      g("Puré de seda", [
        i(800, "g", "batata farinhenta (mehligkochend)"),
        i(100, "g", "manteiga"),
        i(150, "ml", "leite", "quente"),
        i(null, null, "Sal"),
      ]),
      g("Cenouras glaceadas", [
        i(400, "g", "cenouras pequenas"),
        i(20, "g", "manteiga"),
        i(1, "c. de sopa", "mel"),
        i(100, "ml", "água"),
        i(null, null, "Sal"),
      ]),
    ],
    steps: [
      "Tira a carne do frigorífico 40 minutos antes de cozinhar.",
      "Molho (pode ser feito na véspera): leva ao lume as chalotas, o Porto, o vinho tinto e o tomilho e reduz cerca de 15 minutos até sobrar um terço. Junta o caldo e reduz até 200 ml (15 a 20 minutos). Passa por uma peneira.",
      "Puré: coze as batatas em cubos em água salgada cerca de 20 minutos, escorre e deixa libertar vapor 2 minutos. Passa pelo passe-vite (nunca na varinha, que deixa o puré elástico) e mistura a manteiga e o leite quente. Acerta o sal.",
      "Cenouras: põe tudo numa frigideira tapada em lume médio 10 minutos. Destapa e reduz 3 a 4 minutos, até ficarem brilhantes.",
      "Carne: liga o forno a 180 °C. Seca os medalhões e tempera. Sela 2 a 3 minutos por lado numa frigideira muito quente com o óleo; no último minuto junta a manteiga, o alho e o tomilho e rega a carne. Leva ao forno 4 a 6 minutos, até 52 °C no centro (usa termómetro). Descansa 8 minutos tapada com alumínio: sobe para cerca de 55 °C, entre mal passado e ao ponto.",
      "Acaba o molho fora do lume, batendo os 30 g de manteiga fria até ficar brilhante. Acerta sal e pimenta.",
    ],
    plating:
      "Uma colherada de puré, o medalhão ao lado, cenouras em leque e o molho à volta (não por cima, para a crosta continuar estaladiça).",
    tip: "O molho de Porto faz-se na véspera, e o jantar sai sem stress.",
  },
  {
    slug: "rabanada-de-brioche-calda-de-porto",
    title: "Rabanada de brioche com calda de Porto e laranja",
    summary: "A rabanada de Natal em versão de restaurante: fofa por dentro, estaladiça por fora, com gelado de baunilha.",
    servings: 4,
    activeTime: 25,
    categories: ["natal", "sobremesa"],
    publishedAt: "2026-12-09T09:00:00Z",
    ingredientGroups: [
      g("Rabanadas", [
        i(4, null, "fatias grossas de brioche", "2,5 a 3 cm; de preferência secas de um dia"),
        i(250, "ml", "leite"),
        i(2, null, "ovos"),
        i(2, "c. de sopa", "açúcar"),
        i(1, "c. de chá", "extrato de baunilha"),
        i(0.5, null, "laranja", "só a raspa"),
        i(40, "g", "manteiga", "para fritar"),
      ]),
      g("Para envolver", [i(4, "c. de sopa", "açúcar"), i(1, "c. de chá", "canela em pó")]),
      g("Calda de Porto e laranja", [
        i(150, "ml", "vinho do Porto tinto"),
        i(60, "g", "açúcar"),
        i(2, "tiras", "casca de laranja"),
      ]),
      g("Para servir", [i(4, "bolas", "gelado de baunilha", "sorvete de creme")]),
    ],
    steps: [
      "Calda: leva o Porto, o açúcar e a casca de laranja ao lume 8 a 10 minutos, até ficar um xarope leve (arrefecendo engrossa). Tira a casca.",
      "Mistura o leite, os ovos, o açúcar, a baunilha e a raspa de laranja. Deixa cada fatia 20 a 30 segundos de cada lado: o brioche absorve depressa e, se ficar mais tempo, desfaz-se.",
      "Frita em manteiga, lume médio, 2 a 3 minutos por lado, até dourar.",
      "Passa de imediato pela mistura de açúcar e canela.",
    ],
    plating:
      "A rabanada quente, uma bola de gelado ao lado (o contraste quente e frio é o truque), calda em fio e raspa de laranja por cima.",
    tip: null,
  },
  // ------------------------------------------------------------ ANO NOVO
  {
    slug: "tartaro-de-salmao-com-pepino",
    title: "Tártaro de salmão com pepino",
    summary: "Salmão cortado à faca, pepino crocante e molho de limão e mostarda, empratado com aro.",
    servings: 4,
    activeTime: 20,
    categories: ["ano-novo", "entrada", "peixe"],
    publishedAt: "2026-12-10T10:02:00Z",
    ingredientGroups: [
      g("Tártaro", [
        i(300, "g", "salmão", "sem pele nem espinhas; indicado para consumo cru"),
        i(0.5, null, "pepino", "cerca de 100 g, em cubinhos de 3 mm"),
        i(1, null, "chalota pequena", "picada muito fina"),
        i(1, "c. de sopa", "alcaparras", "picadas"),
      ]),
      g("Molho de limão e mostarda", [
        i(2, "c. de sopa", "azeite"),
        i(0.5, null, "limão", "só o sumo"),
        i(1, "c. de chá", "mostarda de Dijon"),
      ]),
      g("Para servir", [
        i(4, "c. de sopa", "crème fraîche", "ou natas azedas"),
        i(8, null, "torradas finas"),
        i(null, null, "Ciboulette, sal e pimenta"),
      ]),
    ],
    steps: [
      "Com uma faca bem afiada, corta o salmão em cubos de 5 mm. Mantém no frio até ao fim.",
      "Mistura o azeite, o sumo de limão, a mostarda, a chalota e as alcaparras.",
      "Só na hora de servir, envolve o salmão no molho (o ácido \"cozinha\" o peixe se esperar) e tempera com sal e pimenta.",
    ],
    plating:
      "Com um aro de 7 cm no centro do prato, põe uma camada de pepino, depois o salmão, pressionando de leve. Tira o aro, põe uma colher de crème fraîche, ciboulette picada e um fio de azeite. Serve com as torradas ao lado.",
    tip: "Usa salmão indicado para consumo cru (na Suíça, \"Sushi-Lachs\" ou salmão congelado na origem) e compra-o no próprio dia.",
  },
  {
    slug: "peito-de-pato-molho-de-laranja",
    title: "Peito de pato com molho de laranja, puré de aipo-rábano e couve-de-bruxelas",
    summary: "Pele de pato estaladiça a partir da frigideira fria, molho de laranja e um puré de aipo-rábano cremoso.",
    servings: 4,
    activeTime: 50,
    categories: ["ano-novo", "prato-principal", "carne"],
    publishedAt: "2026-12-10T10:01:00Z",
    ingredientGroups: [
      g("Pato", [
        i(4, null, "peitos de pato com pele (Entenbrust)", "180 a 200 g cada"),
        i(null, null, "Sal e pimenta"),
      ]),
      g("Molho de laranja", [
        i(1, null, "chalota", "picada"),
        i(1, "c. de sopa", "vinagre de vinho tinto"),
        i(200, "ml", "sumo de laranja fresco"),
        i(100, "ml", "caldo de ave"),
        i(1, "c. de sopa", "mel"),
        i(20, "g", "manteiga", "fria"),
        i(0.5, null, "laranja", "só a raspa"),
      ]),
      g("Puré de aipo-rábano", [
        i(1, null, "aipo-rábano", "cerca de 700 g já descascado"),
        i(300, "ml", "leite"),
        i(200, "ml", "água"),
        i(40, "g", "manteiga"),
        i(null, null, "Sal e noz-moscada"),
      ]),
      g("Couve-de-bruxelas", [
        i(300, "g", "couve-de-bruxelas (Rosenkohl)", "cortadas ao meio"),
        i(1, "c. de sopa", "gordura de pato", "ou azeite"),
        i(20, "g", "manteiga"),
        i(null, null, "Sal e umas gotas de limão"),
      ]),
    ],
    steps: [
      "Puré: corta o aipo-rábano em cubos de 2 cm e coze no leite e na água com sal, 20 a 25 minutos. Escorre e guarda o líquido. Tritura com a manteiga, juntando líquido até ficar cremoso, e tempera com sal e noz-moscada.",
      "Pato: faz cortes em xadrez só na pele, sem tocar na carne, e tempera com sal. Pousa os peitos com a pele para baixo numa frigideira fria e seca. Liga o lume médio-baixo e deixa 12 a 15 minutos, escorrendo a gordura que for saindo (guarda-a), até a pele ficar dourada e fina.",
      "Vira e deixa 2 a 3 minutos do lado da carne. Tira a 54 °C no centro e descansa 8 a 10 minutos: sobe para cerca de 57 °C, rosado.",
      "Molho: na mesma frigideira, com 1 c. de sopa da gordura, refoga a chalota 2 minutos. Junta o vinagre e reduz. Junta o sumo de laranja, o caldo e o mel e reduz até cerca de 120 ml (10 a 12 minutos). Fora do lume, bate a manteiga fria, acerta o sal e junta a raspa.",
      "Couve-de-bruxelas: sela as metades com o corte para baixo, em lume forte com a gordura de pato, 4 a 5 minutos até ficarem douradas. Junta 50 ml de água, tapa 3 minutos, acaba com a manteiga e o limão.",
    ],
    plating:
      "Colherada de puré em traço, o peito fatiado em leque por cima, couve-de-bruxelas ao lado e o molho em fio. Mostra a fatia com a pele a estalar.",
    tip: "Começar com a frigideira fria derrete a gordura devagar e deixa a pele fina e crocante.",
  },
  {
    slug: "panna-cotta-de-baunilha-coulis-de-framboesa",
    title: "Panna cotta de baunilha com coulis de framboesa",
    summary: "Sobremesa tremida que se faz na véspera, com coulis de framboesa e hortelã.",
    servings: 4,
    activeTime: 20,
    categories: ["ano-novo", "sobremesa"],
    publishedAt: "2026-12-10T10:00:00Z",
    ingredientGroups: [
      g("Panna cotta", [
        i(400, "ml", "natas", "35% de gordura"),
        i(100, "ml", "leite"),
        i(60, "g", "açúcar"),
        i(1, null, "vagem de baunilha", "ou 1 c. de chá de extrato"),
        i(3, null, "folhas de gelatina", "cerca de 5 g"),
      ]),
      g("Coulis de framboesa", [
        i(200, "g", "framboesas", "podem ser congeladas"),
        i(40, "g", "açúcar"),
        i(0.5, null, "limão", "só o sumo"),
      ]),
      g("Para decorar", [
        i(12, null, "framboesas frescas", "3 por pessoa; opcional"),
        i(4, null, "folhas de hortelã pequenas", "opcional"),
      ]),
    ],
    steps: [
      "Hidrata a gelatina em água fria 5 a 10 minutos.",
      "Aquece as natas, o leite, o açúcar e a baunilha até aparecerem bolhas pequenas nas bordas, sem ferver. Tira do lume.",
      "Escorre e aperta a gelatina, dissolve-a na mistura quente e passa por uma peneira. Divide por 4 ramequins ou copos de 125 ml.",
      "Leva ao frigorífico pelo menos 6 horas, de preferência de um dia para o outro.",
      "Coulis: coze as framboesas com o açúcar 5 minutos, tritura, passa por peneira e junta o limão. Deixa arrefecer.",
    ],
    plating:
      "Coulis por cima da panna cotta no copo, 3 framboesas frescas e uma folha de hortelã pequena. Para desenformar, mergulha o ramequim 5 segundos em água quente e vira sobre o prato.",
    tip: null,
  },
  // ---------------------------------------------------- DIA DOS NAMORADOS
  {
    slug: "burrata-coracoes-de-beterraba",
    title: "Burrata com corações de beterraba, mel e avelãs",
    summary: "Uma entrada cor-de-rosa e sem fogão: burrata cremosa, beterraba recortada em corações, mel e avelãs.",
    servings: 2,
    activeTime: 15,
    categories: ["dia-dos-namorados", "entrada", "vegetariano"],
    publishedAt: "2026-12-11T11:02:00Z",
    ingredientGroups: [
      g(null, [
        i(2, null, "burratas pequenas", "100 g cada"),
        i(2, null, "beterrabas cozidas", "cerca de 200 g, embaladas a vácuo"),
        i(1, "c. de sopa", "mel"),
        i(1, "c. de sopa", "vinagre balsâmico"),
        i(2, "c. de sopa", "azeite"),
        i(20, "g", "avelãs torradas", "picadas"),
        i(null, null, "Flor de sal"),
      ]),
    ],
    steps: [
      "Corta a beterraba em fatias de 5 mm e recorta corações com um cortador.",
      "Tempera com o azeite e o balsâmico.",
      "Põe a burrata ao centro, rega com mel e termina com as avelãs e a flor de sal.",
    ],
    plating: "Os corações de beterraba em volta, a burrata ao centro aberta com a colher, mel em fio e avelãs por cima.",
    tip: null,
  },
  {
    slug: "robalo-molho-de-manteiga-e-limao",
    title: "Robalo com molho de manteiga e limão e puré de ervilhas com hortelã",
    summary: "Robalo com pele crocante, molho de manteiga emulsionado e um puré de ervilhas fresco.",
    servings: 2,
    activeTime: 35,
    categories: ["dia-dos-namorados", "prato-principal", "peixe"],
    publishedAt: "2026-12-11T11:01:00Z",
    ingredientGroups: [
      g("Peixe", [
        i(2, null, "filetes de robalo com pele, escamados", "150 a 180 g cada"),
        i(null, null, "Sal e um fio de óleo"),
      ]),
      g("Molho de manteiga e limão", [
        i(1, null, "chalota", "picada"),
        i(60, "ml", "vinho branco seco"),
        i(2, "c. de sopa", "natas"),
        i(60, "g", "manteiga", "fria, em cubos"),
        i(0.5, null, "limão", "só o sumo"),
      ]),
      g("Puré de ervilhas com hortelã", [
        i(250, "g", "ervilhas congeladas"),
        i(20, "g", "manteiga"),
        i(4, null, "folhas de hortelã"),
        i(null, null, "Sal"),
      ]),
    ],
    steps: [
      "Puré: coze as ervilhas 3 minutos em água salgada, escorre guardando 50 ml da água, e tritura com a manteiga, a hortelã e a água até ficar liso. Acerta o sal.",
      "Molho: reduz a chalota com o vinho até sobrar 1 colher de sopa. Junta as natas e deixa 1 minuto. Com lume muito baixo, bate os cubos de manteiga fria um a um, até emulsionar. Acaba com o sumo de limão e sal, e mantém morno, sem ferver.",
      "Peixe: seca bem a pele e tempera com sal. Numa frigideira bem quente com um fio de óleo, pousa o peixe com a pele para baixo e pressiona 20 segundos com uma espátula para a pele não enrolar. Deixa 3 a 4 minutos, até a pele estalar e a carne ficar opaca até 2/3 da altura. Vira 30 a 60 segundos e tira.",
    ],
    plating: "Puré de ervilhas em colherada, o robalo com a pele para cima e o molho à volta.",
    tip: "Pressionar o peixe nos primeiros segundos evita que a pele enrole e garante crocância por igual.",
  },
  {
    slug: "fondant-de-chocolate-coracao-derretido",
    title: "Fondant de chocolate com coração derretido",
    summary: "Bolinho de chocolate com o centro a escorrer, para fechar a noite a dois.",
    servings: 2,
    activeTime: 20,
    categories: ["dia-dos-namorados", "sobremesa"],
    publishedAt: "2026-12-11T11:00:00Z",
    ingredientGroups: [
      g(null, [
        i(60, "g", "chocolate negro 70%"),
        i(60, "g", "manteiga"),
        i(1, null, "ovo"),
        i(1, null, "gema"),
        i(40, "g", "açúcar"),
        i(1, "c. de sopa", "farinha", "rasa"),
        i(null, null, "Manteiga e cacau para untar os ramequins"),
      ]),
    ],
    steps: [
      "Liga o forno a 200 °C. Unta 2 ramequins de 150 ml com manteiga e polvilha com cacau.",
      "Derrete o chocolate com a manteiga em banho-maria e deixa arrefecer um pouco.",
      "Bate o ovo, a gema e o açúcar até ficar claro e espesso. Junta o chocolate e depois a farinha, e enche os ramequins até 3/4.",
      "Leva ao forno cerca de 8 minutos (menos tempo dá mais coração líquido): as bordas firmes e o centro a tremer. Desenforma de imediato.",
    ],
    plating: "Desenforma sobre o prato, uma bola de gelado de baunilha ao lado e framboesas frescas.",
    tip: "Cada forno é diferente: faz um fondant de teste e ajusta o tempo. A massa pode ficar pronta no frigorífico até à hora de cozer.",
  },
  // ---------------------------------------------------------------- BASES
  {
    slug: "manteiga-noisette",
    title: "Manteiga noisette (manteiga avelanada)",
    summary: "Manteiga dourada com aroma a avelã torrada. A base de molhos para peixe e marisco, massas e pastelaria.",
    servings: 4,
    activeTime: 10,
    categories: ["bases-e-molhos", "molhos"],
    publishedAt: "2026-12-13T12:00:00Z",
    ingredientGroups: [
      g(null, [
        i(100, "g", "manteiga sem sal", "rende cerca de 80 g de noisette"),
        i(null, null, "Sal fino", "só se a manteiga não levar sal"),
      ]),
    ],
    steps: [
      "Corta a manteiga em cubos para derreter por igual. Usa uma frigideira ou um tachinho de fundo claro, para veres bem a cor.",
      "Leva ao lume médio. A manteiga derrete, começa a fazer espuma e a estalar, porque a água está a evaporar. Mexe de vez em quando.",
      "Quando o estalar acalmar, os sólidos do leite começam a ganhar cor no fundo. Mexe sempre, com a espátula a raspar o fundo.",
      "Assim que a manteiga estiver cor de avelã e cheirar a frutos secos torrados, tira do lume sem esperar. Passa logo para uma taça, para parar a cozedura, porque um minuto a mais queima-a.",
      "Usa quente, com os sedimentos escuros, que são o sabor. Se for para um molho delicado, coa por um pano fino.",
    ],
    plating:
      "Num prato de peixe ou marisco, deita a noisette quente à colher, mesmo antes de servir, para ainda chiar.",
    tip: "A noisette demora pouco a queimar e cheira mal quando passa do ponto. Fica de pé ao lado e tira do lume um segundo antes de achares que está pronta. Guarda no frigorífico até 1 semana, ou congela em formas de gelo.",
  },
];

export const menus = [
  {
    slug: "menu-de-natal",
    title: "Menu de Natal em 3 pratos",
    summary: "O Porto liga o menu todo e a rabanada pisca o olho à tradição de Portugal e do Brasil.",
    servings: 4,
    publishedAt: "2026-12-09T09:03:00Z",
    recipeSlugs: [
      "vieira-braseada-pure-de-couve-flor",
      "filete-de-vaca-molho-de-vinho-do-porto",
      "rabanada-de-brioche-calda-de-porto",
    ],
  },
  {
    slug: "menu-de-passagem-de-ano",
    title: "Menu de Passagem de Ano em 3 pratos",
    summary: "Um menu mais leve, com metade do trabalho do Natal: a entrada não vai ao lume e a sobremesa faz-se na véspera.",
    servings: 4,
    publishedAt: "2026-12-10T10:03:00Z",
    recipeSlugs: [
      "tartaro-de-salmao-com-pepino",
      "peito-de-pato-molho-de-laranja",
      "panna-cotta-de-baunilha-coulis-de-framboesa",
    ],
  },
  {
    slug: "menu-dia-dos-namorados",
    title: "Menu do Dia dos Namorados para 2",
    summary: "Cor, texturas e um coração derretido no fim.",
    servings: 2,
    publishedAt: "2026-12-11T11:03:00Z",
    recipeSlugs: [
      "burrata-coracoes-de-beterraba",
      "robalo-molho-de-manteiga-e-limao",
      "fondant-de-chocolate-coracao-derretido",
    ],
  },
];
