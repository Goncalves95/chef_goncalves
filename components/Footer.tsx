import Link from "next/link";
import { YOUTUBE_CHANNEL } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div>
          <b>Chef Gonçalves | Restaurante em Casa</b>
          Pratos de restaurante na tua cozinha.
        </div>
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
          Ver os vídeos no YouTube
        </a>
        <div>
          © {new Date().getFullYear()} Chef Gonçalves · <Link href="/privacidade" style={{ border: 0, textDecoration: "underline" }}>Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
