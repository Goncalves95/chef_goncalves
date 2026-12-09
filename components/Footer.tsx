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
        </nav>
        <div className="legal">
          <span>© {new Date().getFullYear()} Chef Gonçalves · <Link href="/privacidade">Privacidade</Link></span>
          <span>
            Site criado pela{" "}
            <a href={RAIGON_URL} target="_blank" rel="noopener noreferrer">Raigon Lab</a>
          </span>
        </div>
      </div>
    </footer>
  );
}