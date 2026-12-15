import Link from "next/link";
import { INSTAGRAM, RAIGON_URL, TIKTOK, YOUTUBE_CHANNEL } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div>
          <b>Chef Gonçalves | Restaurante em Casa</b>
          Pratos de restaurante na tua cozinha.
        </div>
        <nav className="social" aria-label="Redes sociais">
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={TIKTOK} target="_blank" rel="noopener noreferrer">TikTok</a>
          <Link href="/guia">Guia</Link>
          <Link href="/sobre">Sobre</Link>
          <Link href="/recomendados">Recomendados</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
        <div className="legal">
          <span>© {new Date().getFullYear()} Chef Gonçalves · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/aviso-legal">Aviso legal</Link></span>
          <span>
            Site criado pela{" "}
            {RAIGON_URL ? (
              <a href={RAIGON_URL} target="_blank" rel="noopener noreferrer"><strong>raigonlab</strong></a>
            ) : (
              <b>Raigon Lab</b>
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}
