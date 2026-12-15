import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacidade e cookies" };

export default function Privacy() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Legal</p>
        <h1>Privacidade e cookies</h1>
      </div>
      <div style={{ maxWidth: 70 * 10, margin: "20px 0 60px" }}>
        <p>
          Este site é gerido por Fernando Gonçalves (Chef Gonçalves), Weinfelden, Suíça. Contacto através do <a href="/contacto">formulário de contacto</a>.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Que dados recolhemos</h2>
        <p>
          O site não tem contas nem formulários de utilizador. Os servidores de alojamento registam dados técnicos básicos (endereço IP,
          navegador, página visitada) para segurança e funcionamento.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Formulário de contacto</h2>
        <p>
          Se usares o formulário, o nome, o email e a mensagem são enviados por email (através do serviço Resend) só para te podermos responder.
          Não os usamos para mais nada.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Avaliações e comentários</h2>
        <p>
          Podes dar uma nota de 1 a 5 estrelas a cada receita e, se quiseres, deixar um comentário e um nome (não pedimos conta nem email).
          A nota é guardada de forma agregada. Para evitar votos repetidos e spam, guardamos durante 30 dias uma versão cifrada
          (irreversível) da tua rede, nunca o endereço IP em claro, e um pequeno registo no teu navegador a indicar que já votaste.
          Os comentários só aparecem depois de aprovados e podes pedir a remoção do teu pelo formulário de contacto. Se ativarmos a
          proteção anti-robô do Cloudflare (Turnstile), esse serviço verifica o teu navegador ao enviares a avaliação.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Estatísticas de visitas</h2>
        <p>
          Medimos as visitas com o Vercel Web Analytics, que não usa cookies nem identifica pessoas: conta páginas vistas, país, tipo de
          dispositivo e de onde vem a visita, de forma agregada, para percebermos que receitas interessam mais.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Links de afiliado</h2>
        <p>
          Na página «Recomendados» há links de afiliado (por exemplo, da Amazon). Se comprares através deles, o site pode receber uma
          comissão, sem custo extra para ti. Os links estão sempre identificados, e as lojas podem colocar cookies quando os abres,
          segundo as suas próprias políticas. Como Associado da Amazon, ganho com compras qualificadas.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Publicidade (Google AdSense)</h2>
        <p>
          Mostramos anúncios do Google AdSense. O Google e os seus parceiros podem usar cookies e identificadores para apresentar anúncios,
          personalizados ou não, e medir o seu desempenho. Na Suíça, no Espaço Económico Europeu e no Reino Unido, só o fazem com o teu
          consentimento, que podes dar, recusar ou alterar a qualquer momento na mensagem de privacidade do site. Podes também gerir a
          personalização em <a href="https://adssettings.google.com">adssettings.google.com</a> e saber mais em{" "}
          <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Vídeos do YouTube</h2>
        <p>
          Os vídeos são incorporados com o modo de privacidade reforçado (youtube-nocookie.com). O YouTube só pode guardar dados quando
          carregas no vídeo.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Serviços que usamos</h2>
        <p>
          Para o site funcionar, usamos fornecedores que tratam dados por nossa conta: Vercel (alojamento e estatísticas sem cookies),
          Sanity (conteúdo e comentários), Upstash (contagem das avaliações), Resend (envio das mensagens do formulário de contacto),
          Cloudflare (proteção anti-robô, se estiver ativa), YouTube (vídeos) e Google (anúncios, quando ativos). Alguns têm servidores
          fora da Suíça e da União Europeia, por exemplo nos Estados Unidos, e trabalham com as garantias legais adequadas.
        </p>
        <h2 style={{ fontSize: 22, margin: "26px 0 8px" }}>Os teus direitos</h2>
        <p>
          Podes pedir acesso, correção ou eliminação dos teus dados, nos termos da lei suíça de proteção de dados (nLPD) e do RGPD, através do
          formulário de contacto.
        </p>
      </div>
    </div>
  );
}
