"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SeasonalEffect from "./SeasonalEffect";
import { isThemeKey, pickActive, type SeasonalThemeDoc, type ThemeKey } from "@/lib/themes";

// Para ?tema=: a edição que está ativa, senão a próxima, senão a mais recente.
function previewDoc(themes: SeasonalThemeDoc[], key: ThemeKey): SeasonalThemeDoc {
  const now = Date.now();
  const same = themes.filter((t) => t.theme === key && t.enabled !== false);
  const active = same.find((t) => Date.parse(t.startsAt) <= now && now < Date.parse(t.endsAt));
  const next = same
    .filter((t) => Date.parse(t.startsAt) > now)
    .sort((x, y) => Date.parse(x.startsAt) - Date.parse(y.startsAt))[0];
  const latest = [...same].sort((x, y) => Date.parse(y.startsAt) - Date.parse(x.startsAt))[0];
  return (
    active ?? next ?? latest ?? { _id: `preview-${key}`, title: key, theme: key, startsAt: "", endsAt: "" }
  );
}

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
        return previewDoc(themes, forced);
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
