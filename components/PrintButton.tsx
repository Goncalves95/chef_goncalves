"use client";

export default function PrintButton() {
  return (
    <button type="button" className="btn light small" onClick={() => window.print()}>
      Imprimir ou guardar em PDF
    </button>
  );
}
