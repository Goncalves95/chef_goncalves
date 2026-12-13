import Link from "next/link";
import { YOUTUBE_CHANNEL } from "@/lib/format";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand" aria-label="Chef Gonçalves, página inicial">
          <img src="/logo.png" alt="" width={40} height={40} />
          <div>
            <b>Chef Gonçalves</b>
            <span>Restaurante em Casa</span>
          </div>
        </Link>
        <nav className="nav" aria-label="Principal">
          <Link href="/receitas">Receitas</Link>
          <Link href="/menus">Menus</Link>
          <Link href="/guia">Guia</Link>
          <a className="yt" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
        </nav>
      </div>
    </header>
  );
}
