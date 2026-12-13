import { VERIFICATION_LABEL, type Verification } from "@/lib/types";

export default function Pin({ status }: { status: Verification }) {
  return (
    <span className={`pin ${status}`} title={status === "testado" ? "Já experimentei" : "Equivalência por pesquisa, ainda por testar"}>
      {status === "testado" ? "✓ " : ""}
      {VERIFICATION_LABEL[status]}
    </span>
  );
}
