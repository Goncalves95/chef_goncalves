import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Quem gere o site Chef Gonçalves | Restaurante em Casa e como contactar.",
  alternates: { canonical: "/aviso-legal" },
};

const EMAIL = process.env.NEXT_PUBLIC_LEGAL_EMAIL || "";
const ADDRESS = process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "";

export default function LegalNotice() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Legal</p>
        <h1>Aviso legal</h1>
      </div>
      <div className="legal-page">
        <h2>Quem gere o site</h2>
        <p>
          <b>Fernando Gonçalves</b>, a título individual, Suíça. Nome do projeto: <b>Chef Gonçalves | Restaurante em Casa</b>.
          {ADDRESS ? <> Morada: {ADDRESS}.</> : null}
        </p>
        <p>
          Contacto: através do <Link href="/contacto">formulário de contacto</Link>
          {EMAIL ? <> ou por email para <a href={`mailto:${EMAIL}`}>{EMAIL}</a></> : null}. Respondo assim que possível.
        </p>

        <h2>O que é este site</h2>
        <p>
          Um site de receitas, técnicas de cozinha e recomendações de material, com conteúdo próprio (texto, fotografias e vídeos).
          Tem fins informativos e de entretenimento e não substitui aconselhamento profissional (por exemplo, médico ou nutricional).
        </p>

        <h2>Publicidade e links de afiliado</h2>
        <p>
          O site pode mostrar anúncios e links de afiliado, sempre identificados. Se comprares através de um link de afiliado, posso receber
          uma comissão, sem custo extra para ti. Como Associado da Amazon, ganho com compras qualificadas. Isto não influencia o que
          recomendo: só recomendo o que uso ou testei. Mais detalhes em <Link href="/privacidade">Privacidade e cookies</Link>.
        </p>

        <h2>Direitos de autor</h2>
        <p>
          As receitas, textos, fotografias, vídeos, logótipo e design do site são de Fernando Gonçalves, salvo indicação em contrário.
          Podes partilhar o link das receitas e citar pequenos excertos com a indicação da fonte. Não é permitido copiar, republicar ou
          usar comercialmente o conteúdo sem autorização escrita.
        </p>

        <h2>Links externos</h2>
        <p>
          O site tem links para sites de terceiros (YouTube, Instagram, TikTok, lojas). Não controlo o seu conteúdo nem as suas políticas
          de privacidade.
        </p>

        <h2>Lei aplicável</h2>
        <p>
          Aplica-se o direito suíço, sem prejudicar os direitos imperativos de que possas beneficiar como consumidor no teu país de
          residência.
        </p>
        <p>
          Consulta também os <Link href="/termos">Termos de utilização</Link>.
        </p>
      </div>
    </div>
  );
}
