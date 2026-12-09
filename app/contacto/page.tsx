import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Fala com o Chef Gonçalves: perguntas sobre receitas, parcerias e colaborações.",
};

export default function Contact() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Contacto</p>
        <h1>Fala comigo</h1>
        <p className="lead">Perguntas sobre receitas, parcerias ou colaborações? Escreve aqui e respondo por email.</p>
      </div>
      <div style={{ maxWidth: 560, margin: "24px 0 60px" }}>
        <ContactForm />
      </div>
    </div>
  );
}
