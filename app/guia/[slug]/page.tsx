import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Pin from "@/components/Pin";
import { getGuide, getGuides } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { guideJsonLd, jsonLdString } from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return {};
  const description = guide.seoDescription || guide.summary || undefined;
  return {
    title: guide.title,
    description,
    alternates: { canonical: `/guia/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description,
      type: "article",
      images: [guide.image ? { url: guide.image } : { url: "/og.png", width: 2560, height: 1440 }],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) notFound();

  return (
    <div className="container">
      <header className="page-head">
        <nav className="crumbs no-print" aria-label="Caminho">
          <Link href="/">Início</Link> / <Link href="/guia">Guia de ingredientes</Link>
        </nav>
        <p className="kicker">Guia de ingredientes</p>
        <h1>{guide.title}</h1>
        {guide.summary && <p className="lead">{guide.summary}</p>}
        <div className="meta-row">
          <span>
            <Pin status="testado" /> já experimentei
          </span>
          <span>
            <Pin status="teorico" /> equivalência por pesquisa, ainda por testar
          </span>
          <span>Atualizado a {formatDate(guide.publishedAt)}</span>
        </div>
      </header>

      {guide.image && (
        <figure className="dish-photo guide-photo" style={{ ["--ph" as string]: `url(${guide.image}?w=200&auto=format)` }}>
          <img src={`${guide.image}?w=1400&auto=format`} alt={guide.imageAlt || guide.title} loading="lazy" />
        </figure>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(guideJsonLd(guide)) }} />

      <div className="guide-body">
        {guide.groups.map((group, gi) => (
          <section key={gi} className="guide-group">
            <h2>{group.title}</h2>
            <div className="table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>País</th>
                    <th>Usa</th>
                    <th>Onde comprar</th>
                    <th>Notas</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row, ri) => (
                    <tr key={ri}>
                      <td data-label="País">{row.country}</td>
                      <td data-label="Usa">
                        <b>{row.name}</b>
                      </td>
                      <td data-label="Onde comprar">{row.where || "—"}</td>
                      <td data-label="Notas">{row.note || "—"}</td>
                      <td>
                        <Pin status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {guide.conversions.length > 0 && (
          <section className="guide-group">
            <h2>Medidas e conversões</h2>
            <div className="table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>O quê</th>
                    <th>Valor</th>
                    <th>Notas</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {guide.conversions.map((c, i) => (
                    <tr key={i}>
                      <td data-label="O quê">
                        <b>{c.label}</b>
                      </td>
                      <td data-label="Valor">{c.value}</td>
                      <td data-label="Notas">{c.note || "—"}</td>
                      <td>
                        <Pin status={c.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {guide.tips.length > 0 && (
          <section className="guide-group">
            <h2>Dicas</h2>
            <ul className="guide-tips">
              {guide.tips.map((t, i) => (
                <li key={i}>
                  <Pin status={t.status} />
                  <span>{t.text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.relatedRecipes.length > 0 && (
          <section className="guide-group no-print">
            <h2>Receitas relacionadas</h2>
            <div className="chips">
              {guide.relatedRecipes.map((r) => (
                <Link key={r._id} href={`/receitas/${r.slug}`} className="chip">
                  {r.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
