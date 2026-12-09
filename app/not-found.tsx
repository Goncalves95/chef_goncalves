import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="page-head" style={{ minHeight: "40vh" }}>
        <p className="kicker">404</p>
        <h1>Esta página não existe</h1>
        <p className="lead">Talvez a receita tenha mudado de endereço. Vê todas as receitas ou volta ao início.</p>
        <div className="actions">
          <Link href="/receitas" className="btn">
            Ver receitas
          </Link>
          <Link href="/" className="btn light">
            Início
          </Link>
        </div>
      </div>
    </div>
  );
}
