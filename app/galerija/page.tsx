import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { gallery } from "@/lib/content";
import { galleryEntries } from "@/lib/views";

export const metadata: Metadata = {
  title: "Galerija",
  description: "Fotografije in videi ekipe Lupi Racing: rally, eco rally, alpine in tek.",
  alternates: { canonical: "/galerija" },
};

export default function GalerijaPage() {
  return (
    <main className="page-plain">
      <div className="wrap page-intro">
        <h1 className="display hero-title-sm" data-reveal="">
          Galerija
        </h1>
        <p data-reveal="" style={{ "--d": 1 } as React.CSSProperties}>
          {gallery.full.length} fotografij in videov z rallyja, eco rallyja, alpine in tekov.
        </p>
      </div>
      <div className="wrap section-tail">
        <Gallery items={galleryEntries(gallery.full)} showFilters />
      </div>
    </main>
  );
}
