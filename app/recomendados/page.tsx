import type { Metadata } from "next";
import ProductList from "@/components/ProductList";
import { getProducts } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const products = await getProducts();
  return {
    title: "Produtos que recomendo",
    description: "Facas, panelas, termómetros e utensílios que o Chef Gonçalves usa na cozinha, com links para comprar no Brasil, em Portugal e na Suíça.",
    alternates: { canonical: "/recomendados" },
    robots: products.length ? undefined : { index: false, follow: true },
  };
}

export default async function Recommended() {
  const products = await getProducts();
  return (
    <div className="container">
      <div className="page-head">
        <p className="kicker">Recomendados</p>
        <h1>Produtos que recomendo</h1>
        <p className="lead">O material que uso na cozinha e nas receitas do canal, com link para comprares no teu país.</p>
      </div>
      <div style={{ margin: "10px 0 64px" }}>
        {products.length ? (
          <ProductList products={products} />
        ) : (
          <div className="empty">Estou a preparar a lista. Volta daqui a pouco.</div>
        )}
      </div>
    </div>
  );
}
