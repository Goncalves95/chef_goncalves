import type { Metadata } from "next";
import Link from "next/link";
import MenuFeature from "@/components/MenuFeature";
import { getMenus } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Menus de festas",
  description: "Menus completos de três pratos para Natal, Passagem de Ano e Dia dos Namorados.",
};

export default async function MenusPage() {
  const menus = await getMenus();
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Menus</p>
        <h1>Menus de festas</h1>
        <p className="lead">Três pratos pensados para funcionarem juntos, com o plano para cozinhares sem stress.</p>
      </div>
      <div className="menu-features">
        {menus.map((m) => (
          <MenuFeature key={m._id} menu={m} />
        ))}
      </div>
    </div>
  );
}
