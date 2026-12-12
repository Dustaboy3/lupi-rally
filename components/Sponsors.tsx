"use client";

import { useState } from "react";
import { picSrc, type Pic } from "@/lib/pic";
import { Lightbox } from "./Lightbox";

export type SponsorView = { name: string; href?: string; video?: string; pic: Pic };

function Logo({ sponsor, onVideo, hidden }: { sponsor: SponsorView; onVideo: (id: string) => void; hidden?: boolean }) {
  const image = (
    <img
      src={picSrc(sponsor.pic, 480)}
      width={sponsor.pic.w}
      height={sponsor.pic.h}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
  if (sponsor.video) {
    return (
      <button
        type="button"
        aria-label={`${sponsor.name}, predvajaj video`}
        tabIndex={hidden ? -1 : undefined}
        onClick={() => onVideo(sponsor.video!)}>
        {image}
      </button>
    );
  }
  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sponsor.name}
      tabIndex={hidden ? -1 : undefined}
    >
      {image}
    </a>
  );
}

export function Sponsors({ sponsors }: { sponsors: SponsorView[] }) {
  const [video, setVideo] = useState<string | null>(null);

  return (
    <section id="sponsor" className="section sponsors" aria-labelledby="sponsor-title">
      <div className="wrap section-head split-head" data-reveal="">
        <h2 id="sponsor-title" className="display">
          Pokrovitelji
        </h2>
        <p>
          Hvala partnerjem, ki vozijo z nami. Naj se tudi vaš logo zapelje skozi ovinke.{" "}
          <a href="#kontakt">Postanite partner</a>.
        </p>
      </div>
      <div className="marquee" data-reveal="">
        <ul className="marquee-track">
          {sponsors.map((sponsor) => (
            <li key={sponsor.name}>
              <Logo sponsor={sponsor} onVideo={setVideo} />
            </li>
          ))}
          {sponsors.map((sponsor) => (
            <li key={`${sponsor.name}-copy`} aria-hidden="true" className="marquee-copy">
              <Logo sponsor={sponsor} onVideo={setVideo} hidden />
            </li>
          ))}
        </ul>
      </div>
      {video ? (
        <Lightbox items={[{ kind: "video", id: video, title: "Lupi Racing" }]} index={0} onIndex={() => {}} onClose={() => setVideo(null)} />
      ) : null}
    </section>
  );
}
