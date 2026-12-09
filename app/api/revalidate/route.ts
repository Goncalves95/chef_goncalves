import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Webhook do Sanity: chama este endereço quando publicas ou alteras uma receita
// e o site atualiza logo, sem esperar pelo minuto de cache.
//   POST https://O-TEU-SITE/api/revalidate?secret=REVALIDATE_SECRET
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, error: "segredo inválido" }, { status: 401 });
  }
  revalidateTag("content");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}
