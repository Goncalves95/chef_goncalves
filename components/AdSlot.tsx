"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // ca-pub-XXXXXXXXXXXXXXXX
const SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT; // id do bloco "Gráfico/Responsivo"

// Anúncio discreto, sempre identificado como "Publicidade" (exigência do Google).
// Só aparece se as variáveis do AdSense estiverem definidas.
export default function AdSlot({ className = "" }: { className?: string }) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!CLIENT || !SLOT || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* bloqueador de anúncios ou script ainda a carregar */
    }
  }, []);

  if (!CLIENT || !SLOT) return null;

  return (
    <aside className={`ad ${className}`} aria-label="Publicidade">
      <span className="ad-label">Publicidade</span>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
