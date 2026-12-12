import Link from "next/link";
import { Gallery, type GalleryEntry } from "@/components/Gallery";
import { Photo } from "@/components/Photo";
import { Spans } from "@/components/Spans";
import type { Pic } from "@/lib/pic";
import type { Block } from "@/lib/types";

export type MemberView = {
  name: string;
  role: string;
  bio?: string;
  pic: Pic;
  social?: { href: string; label: string };
};

export type EventView = { title: string; when: string; pic: Pic; blocks: Block[] };

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) =>
    block.type === "quote" ? (
      <blockquote key={index}>{block.text}</blockquote>
    ) : (
      <p key={index}>
        <Spans spans={block.spans} />
      </p>
    ),
  );
}

export function PageHero({ title, lede, pic, position }: { title: string; lede: string; pic: Pic; position?: string }) {
  return (
    <header className="page-hero">
      <div className="page-hero-media" data-parallax="0.2">
        <Photo pic={pic} priority sizes="100vw" style={position ? { objectPosition: position } : undefined} />
      </div>
      <div className="page-hero-content">
        <h1 className="display hero-title-sm">{title}</h1>
        <p>{lede}</p>
      </div>
    </header>
  );
}

export function TeamView({
  title,
  lede,
  hero,
  heroPosition,
  side,
  about,
  members,
  events,
  photos,
  join,
}: {
  title: string;
  lede: string;
  hero: Pic;
  heroPosition?: string;
  side: Pic;
  about: Block[];
  members: MemberView[];
  events: EventView[];
  photos: GalleryEntry[];
  join?: boolean;
}) {
  const [first, ...rest] = about;
  return (
    <main>
      <PageHero title={title} lede={lede} pic={hero} position={heroPosition} />

      <section className="section" aria-labelledby="about-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="about-title" className="display" data-reveal="">
              O nas
            </h2>
            {first ? (
              <p className="statement" data-reveal="" style={{ "--d": 1 } as React.CSSProperties}>
                {first.type === "p" ? <Spans spans={first.spans} /> : first.text}
              </p>
            ) : null}
            <div data-reveal="" style={{ "--d": 2 } as React.CSSProperties}>
              <Blocks blocks={rest} />
            </div>
          </div>
          <div className="frame" data-reveal="wipe">
            <div data-parallax="0.08" className="frame-inner">
              <Photo pic={side} sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="members-title">
        <div className="wrap">
          <h2 id="members-title" className="display" data-reveal="">
            Ekipa
          </h2>
          <ul className={members.length > 3 ? "people people-four" : "people"}>
            {members.map((member, index) => (
              <li key={member.name} data-reveal="" style={{ "--d": index } as React.CSSProperties}>
                <div className="person-photo">
                  <Photo pic={member.pic} sizes="(max-width: 700px) 50vw, 25vw" />
                </div>
                <p className="person-role">{member.role}</p>
                <h3>{member.name}</h3>
                {member.bio ? <p>{member.bio}</p> : null}
                {member.social ? (
                  <p>
                    <a href={member.social.href} target="_blank" rel="noopener noreferrer">
                      {member.social.label}
                    </a>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="events-title">
        <div className="wrap">
          <h2 id="events-title" className="display" data-reveal="">
            Dogodki
          </h2>
          {events.map((event) => (
            <article className="story" key={event.title}>
              <div className="frame" data-reveal="wipe">
                <Photo pic={event.pic} sizes="(max-width: 900px) 100vw, 45vw" />
              </div>
              <div className="prose" data-reveal="">
                <p className="meta">{event.when}</p>
                <h3>{event.title}</h3>
                <Blocks blocks={event.blocks} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section band" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className="display" data-reveal="">
            Galerija
          </h2>
          <Gallery items={photos} />
        </div>
      </section>

      <section className="section cta" aria-labelledby="cta-title">
        <div className="wrap cta-inner">
          <h2 id="cta-title" className="display" data-reveal="">
            {join ? "Pridruži se nam" : "Vozite z nami"}
          </h2>
          <p data-reveal="" style={{ "--d": 1 } as React.CSSProperties}>
            {join
              ? "Iščeš tekaško ekipo, ki združuje strast do teka in ekipni duh? Pišite nam."
              : "Prepoznavnost na vozilu, opremi in družbenih omrežjih. Sezona 2026 je odprta za nove partnerje."}
          </p>
          <Link className="button button-light" href="/#kontakt" data-reveal="" style={{ "--d": 2 } as React.CSSProperties}>
            Kontakt
          </Link>
        </div>
      </section>
    </main>
  );
}
