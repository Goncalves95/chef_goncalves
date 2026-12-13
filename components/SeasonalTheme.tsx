"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SeasonalEffect from "./SeasonalEffect";
import { isThemeKey, pickActive, type SeasonalThemeDoc } from "@/lib/themes";

// Decide o tema pelo relógio do navegador (muda à hora certa, sem esperar pela cache)
// e permite pré-visualizar com ?tema=natal (ou ano-novo, namorados, pascoa, halloween).
export default function SeasonalTheme({
  themes,
  initial,
}: {
  themes: SeasonalThemeDoc[];
  initial: SeasonalThemeDoc | null;
}) {
  const [active, setActive] = useState<SeasonalThemeDoc | null>(initial);

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("tema");
    const compute = (): SeasonalThemeDoc | null => {
      if (isThemeKey(forced)) {
        return (
          themes.find((t) => t.theme === forced && t.enabled !== false) ?? {
            _id: `preview-${forced}`,
            title: forced,
            theme: forced,
            startsAt: "",
            endsAt: "",
          }
        );
      }
      return pickActive(themes, new Date());
    };
    setActive(compute());
    const id = window.setInterval(() => setActive(compute()), 60_000);
    return () => window.clearInterval(id);
  }, [themes]);

  useEffect(() => {
    const root = document.documentElement;
    if (active) root.dataset.theme = active.theme;
    else delete root.dataset.theme;
  }, [active]);

  if (!active) return null;
  const link = active.bannerLink?.trim();
  const internal = link?.startsWith("/");

  return (
    <>
      {active.bannerText && (
        <div className="season-banner no-print">
          {link ? (
            internal ? (
              <Link href={link}>{active.bannerText}</Link>
            ) : (
              <a href={link} target="_blank" rel="noopener noreferrer">
                {active.bannerText}
              </a>
            )
          ) : (
            <span>{active.bannerText}</span>
          )}
        </div>
      )}
      <SeasonalEffect key={active.theme} theme={active.theme} />
    </>
  );
}
