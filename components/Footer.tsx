import Link from "next/link";
import { ConsentLink } from "@/components/Consent";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name" aria-hidden="true">
          Lupi Racing
        </p>
        <div className="footer-grid">
          <p>Smo avtomobilski in tekaški zanesenjaki, ki nas združuje strast do hitrosti in vzdržljivosti.</p>
          <nav className="footer-links" aria-label="Noga strani">
            <Link href="/aktualno">Aktualno</Link>
            <Link href="/rally">Rally</Link>
            <Link href="/eco">Eco rally</Link>
            <Link href="/run">Tek</Link>
            <Link href="/galerija">Galerija</Link>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </nav>
        </div>
        <p className="fine">
          © {new Date().getFullYear()} Lupi d.o.o. Vse pravice zadržane. <ConsentLink />
        </p>
      </div>
    </footer>
  );
}
