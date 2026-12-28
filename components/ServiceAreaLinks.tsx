import Link from "next/link";
import { localAreas } from "@/lib/siteConfig";

export default function ServiceAreaLinks({ home = false }: { home?: boolean }) {
  const linkStyle = "inline-flex min-h-11 items-center text-[#805B36] underline underline-offset-4 hover:text-black";
  return (
    <nav aria-label="Gulvlegging etter kommune" className="mt-4">
      <ul className="flex flex-wrap gap-x-6 text-base font-medium">
        <li>
          {home
            ? <span className="inline-flex min-h-11 items-center" aria-current="page">Oslo</span>
            : <Link className={linkStyle} href="/">Oslo</Link>}
        </li>
        {Object.values(localAreas).map(({ href, name }) => (
          <li key={href}><Link className={linkStyle} href={href}>{name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
