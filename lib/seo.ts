// Dados estruturados (schema.org) para o Google ligar o nome, o site e as redes sociais.
import type { Recipe } from "./types";
import { INSTAGRAM, LINKEDIN, TIKTOK, YOUTUBE_CHANNEL, siteUrl, youTubeId } from "./format";

export const PERSON_NAME = "Fernando Gonçalves";
export const SITE_NAME = "Chef Gonçalves | Restaurante em Casa";
export const PERSON_ID = `${siteUrl}/sobre#fernando-goncalves`;
export const CHEF_PHOTO = `${siteUrl}/chef-fernando-goncalves.jpg`;

export const sameAs = [YOUTUBE_CHANNEL, INSTAGRAM, TIKTOK, LINKEDIN].filter(Boolean);

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    alternateName: ["Chef Fernando Gonçalves", "Chef Gonçalves", "Fernando Goncalves"],
    jobTitle: "Chef e criador de conteúdo de culinária",
    description:
      "Chef profissional e criador do Chef Gonçalves | Restaurante em Casa: pratos de restaurante para fazer na tua cozinha, com vídeo passo a passo.",
    url: `${siteUrl}/sobre`,
    image: CHEF_PHOTO,
    sameAs,
    knowsAbout: ["Cozinha de restaurante", "Pastelaria", "Receitas", "Empratamento"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: SITE_NAME,
        alternateName: "Chef Gonçalves",
        url: siteUrl,
        inLanguage: "pt-PT",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Chef Gonçalves",
        alternateName: SITE_NAME,
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png`, width: 300, height: 300 },
        founder: { "@id": PERSON_ID },
        sameAs,
      },
    ],
  };
}

export function recipeAuthor() {
  return { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME, url: `${siteUrl}/sobre` };
}

// Vídeo do YouTube da receita, para poder aparecer nos resultados de vídeo.
export function videoJsonLd(recipe: Recipe) {
  const id = youTubeId(recipe.videoUrl);
  if (!id) return undefined;
  return {
    "@type": "VideoObject",
    name: recipe.title,
    description: recipe.summary ?? recipe.title,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: recipe.publishedAt,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
  };
}

export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Guia de ingredientes como artigo, para o Google perceber o autor, a data e a imagem.
export function guideJsonLd(guide: { title: string; slug: string; summary?: string | null; seoDescription?: string | null; image?: string | null; publishedAt: string }) {
  const url = `${siteUrl}/guia/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription || guide.summary || undefined,
    image: [guide.image || `${siteUrl}/og.png`],
    author: recipeAuthor(),
    publisher: { "@id": `${siteUrl}/#organization` },
    datePublished: guide.publishedAt,
    dateModified: guide.publishedAt,
    inLanguage: "pt-PT",
    mainEntityOfPage: url,
    url,
  };
}
