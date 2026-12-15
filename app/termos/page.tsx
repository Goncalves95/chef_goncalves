import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de utilização",
  description: "Regras de utilização do site Chef Gonçalves | Restaurante em Casa: receitas, segurança alimentar, comentários e direitos de autor.",
  alternates: { canonical: "/termos" },
};

export default function Terms() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Legal</p>
        <h1>Termos de utilização</h1>
      </div>
      <div className="legal-page">
        <p>Ao usares este site, aceitas estes termos. Se não concordares, não uses o site.</p>

        <h2>Receitas e segurança alimentar</h2>
        <p>
          As receitas são partilhadas de boa-fé, a partir da minha experiência de cozinha profissional. Cozinhar envolve riscos (lume,
          facas, óleo quente, forno) e a segurança é responsabilidade de quem cozinha.
        </p>
        <ul>
          <li>Respeita as temperaturas e os tempos de conservação. Carne, peixe, marisco e ovos pedem cuidado, sobretudo para crianças,
            grávidas, idosos e pessoas com o sistema imunitário fragilizado.</li>
          <li><b>Alergias e intolerâncias</b>: confirma sempre os ingredientes e os rótulos dos produtos que usas. As receitas não são
            adaptadas a nenhuma alergia específica.</li>
          <li>Os tempos, as quantidades e os resultados variam com o equipamento e os ingredientes. Os tempos indicados são orientativos.</li>
          <li>As informações do <Link href="/guia">Guia de ingredientes</Link> marcadas como «teórico» ainda não foram testadas por mim.</li>
        </ul>

        <h2>Direitos de autor</h2>
        <p>
          O conteúdo do site é protegido por direitos de autor. Podes usar as receitas para cozinhar em casa e partilhar o link. Não podes
          copiar, republicar ou vender o conteúdo, nem usar as fotografias e os vídeos, sem a minha autorização escrita. Para pedidos de
          autorização ou de remoção de conteúdo, usa o <Link href="/contacto">formulário de contacto</Link>.
        </p>

        <h2>Avaliações e comentários</h2>
        <ul>
          <li>Podes avaliar as receitas e deixar comentários. Os comentários só aparecem depois de aprovados por mim.</li>
          <li>Não são aceites insultos, spam, publicidade, dados pessoais de terceiros nem conteúdo ilegal. Posso editar, recusar ou
            apagar qualquer comentário.</li>
          <li>Ao enviares um comentário, permites que seja mostrado no site. Continua a ser teu e podes pedir a sua remoção a qualquer
            momento pelo formulário de contacto.</li>
          <li>Os comentários são opinião de quem os escreve e não refletem necessariamente a minha.</li>
        </ul>

        <h2>Publicidade, afiliados e recomendações</h2>
        <p>
          O site pode ter anúncios e links de afiliado (por exemplo, da Amazon), sempre identificados. As recomendações são minhas e
          honestas, mas os preços, a disponibilidade e as condições de venda dependem das lojas. Não sou parte da compra nem respondo
          por ela.
        </p>

        <h2>Limitação de responsabilidade</h2>
        <p>
          Faço o possível para que o conteúdo seja correto e esteja atualizado, mas não garanto que esteja livre de erros. Na medida
          permitida pela lei, não respondo por danos resultantes do uso do site ou da aplicação das receitas, sem prejudicar direitos
          que a lei imponha em favor dos consumidores.
        </p>

        <h2>Alterações</h2>
        <p>
          Posso atualizar estes termos. A versão em vigor é a publicada nesta página. Última atualização: dezembro de 2026.
        </p>

        <h2>Lei aplicável</h2>
        <p>
          Aplica-se o direito suíço, sem prejudicar os direitos imperativos dos consumidores do país de residência. Vê também o{" "}
          <Link href="/aviso-legal">Aviso legal</Link> e a <Link href="/privacidade">Privacidade e cookies</Link>.
        </p>
      </div>
    </div>
  );
}
