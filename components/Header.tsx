import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import { getNavGroups } from "@/lib/data";
import { YOUTUBE_CHANNEL } from "@/lib/format";

export default async function Header() {
  const groups = await getNavGroups();
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand" aria-label="Chef Gonçalves, página inicial">
          <img src="/logo.png" alt="" width={40} height={40} />
          <div>
            <b>Chef Gonçalves</b>
            <span>Restaurante em Casa</span>
          </div>
        </Link>
        <HeaderNav groups={groups} youtube={YOUTUBE_CHANNEL} />
      </div>
    </header>
  );
}
