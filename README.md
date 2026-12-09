# Chef Gonçalves | Restaurante em Casa — site de receitas

Next.js (site) + Sanity (formulário no navegador para adicionar receitas).
Quando publicas uma receita no Sanity, ela aparece sozinha em "Novas receitas",
nas categorias que escolheste e no sitemap.

## 1. Ver o site já (sem Sanity)
```bash
npm install
npm run dev        # http://localhost:3000
```
Sem configuração, o site usa as 9 receitas e 3 menus em `seed/` (Natal, Ano Novo, Namorados).

## 2. Ligar o Sanity (o teu formulário de receitas)
1. Cria uma conta grátis em https://www.sanity.io e um projeto (dataset `production`). Guarda o **Project ID**.
2. Estúdio:
```bash
cd studio
npm install
export SANITY_STUDIO_PROJECT_ID=O_TEU_ID     # Windows PowerShell: $env:SANITY_STUDIO_PROJECT_ID="O_TEU_ID"
npx sanity login
npm run import-seed     # importa as 9 receitas, 10 categorias e 3 menus
npm run dev             # formulário em http://localhost:3333
npm run deploy          # publica o estúdio online (ex.: chefgoncalves.sanity.studio)
```
3. Site: copia `.env.example` para `.env.local` e preenche `NEXT_PUBLIC_SANITY_PROJECT_ID`,
   `NEXT_PUBLIC_SITE_URL` e `REVALIDATE_SECRET` (uma palavra-passe longa à tua escolha).
4. Em sanity.io/manage → API → CORS origins, adiciona o endereço do site.

## 3. Publicar o site (Vercel, grátis)
Envia a pasta para o GitHub, importa em vercel.com e define as mesmas variáveis de ambiente.

**Atualização imediata:** em sanity.io/manage → API → Webhooks cria um webhook
`POST https://O-TEU-SITE/api/revalidate?secret=O_TEU_REVALIDATE_SECRET` (dataset production, eventos create/update/delete).
Sem webhook, o site atualiza em até 1 minuto.

## Adicionar uma receita nova
No estúdio: **Receita → Criar**. Preenche título, resumo, foto, link do vídeo do YouTube,
porções, ingredientes (por grupos: quantidade, unidade, nome, nota), passos, empratamento, dica,
escolhe as categorias (ocasião, tipo de prato, ingrediente principal) e carrega em **Publicar**.
- Sem link de vídeo, aparece "Vídeo em breve"; quando o vídeo sair, cola o link e publica de novo.
- Nova categoria (ex.: "Páscoa"): **Categoria → Criar**, escolhe o tipo e a ordem.
- Menu novo: **Menu → Criar** e escolhe as receitas por ordem.
- Para esconder algo (ex.: menu dos Namorados até Fevereiro), não o publiques ou usa "Anular publicação".
- "Nova" aparece nos primeiros 14 dias a partir da data de publicação.

## Estrutura
`app/` páginas · `components/` peças · `lib/` dados e formatação · `seed/` dados de arranque ·
`studio/` formulário Sanity · `public/` logótipo, retrato, banner.

## Publicidade (Google AdSense)
Os anúncios estão desligados até definires `NEXT_PUBLIC_ADSENSE_CLIENT` (ca-pub-…) e `NEXT_PUBLIC_ADSENSE_SLOT`.
Só há 2 pontos, ambos com a etiqueta "Publicidade": na página inicial (entre "Novas receitas" e "Menus") e no fim de cada receita.
Nunca aparecem perto do vídeo, dos botões de porções/imprimir ou na impressão.
1. Candidata o site em adsense.google.com (precisa de domínio próprio e de conteúdo real publicado).
2. Em AdSense → Privacidade e mensagens, ativa a mensagem europeia (RGPD): é o aviso de cookies certificado pelo Google.
3. Em AdSense → Anúncios → Por site, DESLIGA os anúncios automáticos (âncora, vinheta, laterais) para o visual não ser estragado.
4. Cria um bloco "Gráfico" responsivo, copia o ID do bloco para `NEXT_PUBLIC_ADSENSE_SLOT` e preenche o teu email em `app/privacidade/page.tsx`.
5. O ficheiro `/ads.txt` é gerado automaticamente.
