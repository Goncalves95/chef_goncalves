"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavGroup } from "@/lib/types";

// Menu principal: no computador abre um painel em "Receitas"; no telemóvel há um menu hambúrguer.
export default function HeaderNav({ groups, youtube }: { groups: NavGroup[]; youtube: string }) {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const close = () => {
      setMega(false);
      setMobile(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".site-header")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  const hasMenu = groups.length > 0;

  return (
    <>
      <nav className="nav" aria-label="Principal">
        <div
          className="nav-item"
          onMouseEnter={() => hasMenu && setMega(true)}
          onMouseLeave={() => setMega(false)}
        >
          <Link href="/receitas" className="nav-link">
            Receitas
          </Link>
          {hasMenu && (
            <>
              <button
                type="button"
                className="nav-caret"
                aria-label="Abrir o menu das receitas"
                aria-expanded={mega}
                aria-controls="mega-menu"
                onClick={() => setMega((v) => !v)}
              >
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div id="mega-menu" className={`mega${mega ? " open" : ""}`}>
                <div className="mega-in">
                  <div className="mega-grid">
                    {groups.map((g) => (
                      <div key={g.title} className="mega-col">
                        <h4>{g.title}</h4>
                        <ul>
                          {g.items.map((i) => (
                            <li key={i.href}>
                              <Link href={i.href}>{i.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <p className="mega-foot">
                    <Link href="/receitas">Ver todas as receitas →</Link>
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
        <Link href="/menus">Menus</Link>
        <Link href="/guia">Guia</Link>
        <Link href="/sobre">Sobre</Link>
        <a className="yt" href={youtube} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
      </nav>

      <button
        type="button"
        className="nav-toggle"
        aria-label={mobile ? "Fechar o menu" : "Abrir o menu"}
        aria-expanded={mobile}
        aria-controls="mobile-nav"
        onClick={() => setMobile((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="mobile-nav" className={`mnav${mobile ? " open" : ""}`}>
        <ul className="mn-top">
          <li>
            <Link href="/receitas">Todas as receitas</Link>
          </li>
        </ul>
        {groups.map((g) => (
          <div key={g.title}>
            <h4>{g.title}</h4>
            <ul>
              {g.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href}>{i.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <ul className="mn-top">
          <li>
            <Link href="/menus">Menus</Link>
          </li>
          <li>
            <Link href="/guia">Guia de ingredientes</Link>
          </li>
          <li>
            <Link href="/sobre">Sobre</Link>
          </li>
          <li>
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
