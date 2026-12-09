// ads.txt exigido pelo AdSense: https://O-TEU-SITE/ads.txt
export const dynamic = "force-static";

export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.replace("ca-", "");
  const body = client
    ? `google.com, ${client}, DIRECT, f08c47fec0942fa0\n`
    : "# Defina NEXT_PUBLIC_ADSENSE_CLIENT para gerar este ficheiro\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
