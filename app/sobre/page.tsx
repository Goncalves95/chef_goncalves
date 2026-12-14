import type { Metadata } from "next";
import Link from "next/link";
import { INSTAGRAM, LINKEDIN, TIKTOK, YOUTUBE_CHANNEL } from "@/lib/format";
import { CHEF_PHOTO, jsonLdString, personJsonLd } from "@/lib/seo";

export const revalidate = 3600;

const TITLE = "Sobre o Chef Fernando Gonçalves";
const DESCRIPTION =
  "Fernando Gonçalves é chef profissional e criador do Chef Gonçalves | Restaurante em Casa: receitas de restaurante com vídeo para fazeres na tua cozinha.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sobre" },
  openGraph: { type: "profile", title: TITLE, description: DESCRIPTION, images: [{ url: CHEF_PHOTO }] },
};

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: personJsonLd(),
  };
  const links = [
    { label: "YouTube", href: YOUTUBE_CHANNEL },
    { label: "Instagram", href: INSTAGRAM },
    { label: "TikTok", href: TIKTOK },
    ...(LINKEDIN ? [{ label: "LinkedIn", href: LINKEDIN }] : []),
  ];

  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Sobre</p>
        <h1>Chef Fernando Gonçalves</h1>
        <p className="lead">
          Chef profissional e criador do Chef Gonçalves | Restaurante em Casa: pratos de restaurante, explicados passo a
          passo para fazeres na tua cozinha.
        </p>
      </div>

      <div className="about">
        <img
          src="/chef-fernando-goncalves.jpg"
          alt="Chef Fernando Gonçalves, de farda preta, com uma faca de chef"
          width={683}
          height={1024}
        />
        <div className="about-text">
          <p>
            Cozinhei profissionalmente e hoje cozinho em casa, na Suíça. A minha ideia é simples: a técnica de
            restaurante funciona numa cozinha normal, desde que se perceba o porquê de cada passo.
          </p>
          <p>
            Cada receita tem vídeo, ingredientes com quantidades que se ajustam às porções, modo de confeção e
            empratamento. Como os ingredientes mudam de país para país (Portugal, Brasil, Suíça), explico também o que
            usar quando não encontras o da receita, no <Link href="/guia">Guia de ingredientes</Link>, e digo sempre o
            que já testei e o que ainda é só teoria.
          </p>
          <p>Escrevo em português de Portugal, com palavras que também se entendem no Brasil.</p>

          <h2 className="about-h">Onde me encontras</h2>
          <div className="about-links">
            {links.map((l) => (
              <a key={l.label} className="btn light small" href={l.href} target="_blank" rel="noopener noreferrer me">
                {l.label}
              </a>
            ))}
          </div>

          <h2 className="about-h">Contacto</h2>
          <p>
            Para perguntas ou parcerias, usa o <Link href="/contacto">formulário de contacto</Link>.
          </p>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
    </div>
  );
}
