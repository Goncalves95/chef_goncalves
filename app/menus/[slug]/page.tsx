import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeCard from "@/components/RecipeCard";
import VideoEmbed from "@/components/VideoEmbed";
import { getMenu, getMenus } from "@/lib/data";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const menus = await getMenus();
  return menus.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const menu = await getMenu(slug);
  if (!menu) return {};
  return { title: menu.title, description: menu.summary ?? undefined };
}

export default async function MenuPage({ params }: Props) {
  const { slug } = await params;
  const menu = await getMenu(slug);
  if (!menu) notFound();

  return (
    <div className="container">
      <header className="page-head">
        <nav className="crumbs" aria-label="Caminho">
          <Link href="/">Início</Link> / <Link href="/menus">Menus</Link>
        </nav>
        <p className="kicker">Menu{menu.servings ? ` · ${menu.servings} pessoas` : ""}</p>
        <h1>{menu.title}</h1>
        {menu.summary && <p className="lead">{menu.summary}</p>}
      </header>

      <VideoEmbed url={menu.videoUrl} title={menu.title} />

      <div style={{ margin: "30px 0 56px" }}>
        {menu.recipes.map((r) => {
          const course = r.categories.find((c) => c.kind === "prato");
          return (
            <section key={r._id} className="course">
              <p className="kicker">{course?.title ?? "Prato"}</p>
              <div style={{ maxWidth: 380 }}>
                <RecipeCard recipe={r} />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
