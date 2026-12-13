import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { Spans } from "@/components/Spans";
import { Sponsors } from "@/components/Sponsors";
import { Timeline } from "@/components/Timeline";
import { articles, gallery, leaders, site } from "@/lib/content";
import { pic } from "@/lib/media";
import { galleryEntries, memberEntries, sponsorEntries, timelineEntries } from "@/lib/views";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

const teams = [
  {
    href: "/rally",
    label: "Rally",
    line: "Klasični rally po asfaltnih cestah. Voznik Gašper Kos, sovoznik Aleksander Zevnik.",
    src: "portfolio/Rally/2024/IMG_8268.jpg",
    alt: "Rally avto ekipe v servisnem parku",
  },
  {
    href: "/eco",
    label: "Eco rally",
    line: "Električni rally, kjer šteje vsak kilovat. 3. mesto v Sloveniji v porabi energije.",
    src: "portfolio/Eco/2024ecoRally/IMG_9346.jpg",
    alt: "Pogled iz električnega avtomobila na zasneženo hitrostno preizkušnjo",
  },
  {
    href: "/run",
    label: "Tek",
    line: "Od 10 km do maratona. Skupaj tečemo dlje.",
    src: "portfolio/run/ljubljana/IMG_2660.jpg",
    alt: "Tekmovalci na NLB Ljubljanskem maratonu",
  },
];

export default function HomePage() {
  const [lead, ...rest] = articles;
  const shots = [
    {
      id: "eco",
      label: "Eco rally",
      position: "70% 60%",
      pic: pic("portfolio/Eco/2026/mahle/vinograd.jpg", "Rumeni Renault 5 ekipe Lupi med vinogradi na Mahle ECO Rallyju 2026"),
    },
    {
      id: "rally",
      label: "Rally",
      position: "40% 70%",
      pic: pic("portfolio/Rally/2026/zelezniki/zelezniki-2026-action-dust.jpg", "Peugeot 208 Rally4 ekipe Lupi v oblaku prahu na Rallyju Železniki 2026"),
    },
    {
      id: "run",
      label: "Tek",
      position: "center 60%",
      pic: pic("portfolio/run/ljubljana/IMG_2670.jpg", "Tekači med jesenskimi drevesi na Ljubljanskem maratonu"),
    },
  ];
  const homeImages = gallery.home.filter((item) => item.kind === "image");
  const step = homeImages.length / 9;
  const preview = galleryEntries(Array.from({ length: 9 }, (_, i) => homeImages[Math.floor(i * step)]));

  return (
    <main>
      <Hero shots={shots} />

      <section className="stats" aria-label="Ekipa v številkah">
        <div className="wrap stats-grid">
          <div data-reveal="" style={d(0)}>
            <p className="stat">
              <span data-count="20" data-suffix="+">
                20+
              </span>
            </p>
            <p>let rally tradicije</p>
          </div>
          <div data-reveal="" style={d(1)}>
            <p className="stat">3.</p>
            <p>mesto v Sloveniji v porabi energije</p>
          </div>
          <div data-reveal="" style={d(2)}>
            <p className="stat">2016</p>
            <p>prvi ECO rally na EKOnovi</p>
          </div>
          <div data-reveal="" style={d(3)}>
            <p className="stat">
              <span data-count="3">3</span>
            </p>
            <p>ekipe: rally, eco rally in tek</p>
          </div>
        </div>
      </section>

      <section id="aktualno" className="section" aria-labelledby="news-title">
        <div className="wrap">
          <header className="section-head split-head" data-reveal="">
            <h2 id="news-title" className="display">
              Aktualno
            </h2>
            <Link className="arrow-link" href="/aktualno">
              Vse novice
            </Link>
          </header>
          <article className="featured">
            <Link href={`/aktualno#${lead.id}`} className="frame" data-reveal="wipe" aria-label={lead.title}>
              <Photo pic={pic(lead.image, lead.imageAlt)} sizes="(max-width: 900px) 100vw, 60vw" />
            </Link>
            <div data-reveal="" style={d(1)}>
              <p className="meta">
                <span className="tag">{lead.category}</span> {lead.location}
              </p>
              <h3>
                <Link href={`/aktualno#${lead.id}`}>{lead.title}</Link>
              </h3>
              <p>
                <Spans spans={lead.paragraphs[0]} />
              </p>
              <Link className="arrow-link" href={`/aktualno#${lead.id}`}>
                Preberi novico
              </Link>
            </div>
          </article>
          <ul className="rail">
            {rest.slice(0, 4).map((article, index) => (
              <li key={article.id} data-reveal="" style={d(index)}>
                <Link href={`/aktualno#${article.id}`} className="news-card">
                  <span className="news-card-photo">
                    <Photo pic={pic(article.image, "")} sizes="(max-width: 700px) 80vw, 25vw" />
                  </span>
                  <span className="meta">
                    <span className="tag">{article.category}</span> {article.location}
                  </span>
                  <span className="news-card-title">{article.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="section band" aria-labelledby="about-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="about-title" className="display" data-reveal="">
              O nas
            </h2>
            <p className="statement" data-reveal="" style={d(1)}>
              Ekipa športnih zanesenjakov iz Ljubljane. Rally vozimo več kot 20 let, zadnja leta tudi električno.
            </p>
            <div data-reveal="" style={d(2)}>
              <p>
                Pod okriljem Lupi delujejo tri ekipe: rally ekipa na klasičnem rallyju, ECO rally ekipa z električnimi
                vozili in poudarkom na energetski učinkovitosti ter tekaška ekipa, ki od leta 2024 teče na cestnih,
                trail in ultra prireditvah.
              </p>
              <p>
                V ECO rallyju smo na 1. državnem prvenstvu leta 2022 osvojili 3. mesto in sezono 2025 zaključili s 3.
                mestom v Sloveniji v porabi energije. Smo aktivni člani kluba{" "}
                <a href="https://amdgorica.si/moto-klub" target="_blank" rel="noopener noreferrer">
                  AMD Gorica
                </a>
                .
              </p>
            </div>
          </div>
          <div className="frame tall" data-reveal="wipe">
            <div className="frame-inner" data-parallax="0.08">
              <Photo
                pic={pic("portfolio/Eco/2025/gorica/IMG_3192.jpg", "Sovoznik z itinerarjem med Eco rallyjem")}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="teams" aria-labelledby="teams-title">
        <h2 id="teams-title" className="sr-only">
          Ekipe
        </h2>
        {teams.map((team, index) => (
          <Link key={team.href} href={team.href} className="team-panel" data-reveal="wipe" style={d(index)}>
            <Photo pic={pic(team.src, team.alt)} sizes="(max-width: 900px) 100vw, 40vw" />
            <span className="team-panel-copy">
              <span className="team-panel-title">{team.label}</span>
              <span className="team-panel-line">{team.line}</span>
              <span className="arrow-link">Spoznaj ekipo</span>
            </span>
          </Link>
        ))}
      </section>

      <Timeline entries={timelineEntries()} />

      <section id="portfolio" className="section band" aria-labelledby="gallery-title">
        <div className="wrap">
          <header className="section-head split-head" data-reveal="">
            <h2 id="gallery-title" className="display">
              Galerija
            </h2>
            <Link className="arrow-link" href="/galerija">
              Vseh {gallery.full.length} fotografij
            </Link>
          </header>
          <Gallery items={preview} limit={9} feature />
        </div>
      </section>

      <section id="team" className="section" aria-labelledby="lead-title">
        <div className="wrap">
          <header className="section-head" data-reveal="">
            <h2 id="lead-title" className="display">
              Vodstvo
            </h2>
            <p>Ljudje za organizacijo, ECO programom in vozili.</p>
          </header>
          <ul className="people">
            {memberEntries(leaders).map((member, index) => (
              <li key={member.name} data-reveal="" style={d(index)}>
                <div className="person-photo">
                  <Photo pic={member.pic} sizes="(max-width: 700px) 50vw, 33vw" />
                </div>
                <p className="person-role">{member.role}</p>
                <h3>{member.name}</h3>
                <p>{member.bio}</p>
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

      <Sponsors sponsors={sponsorEntries()} />

      <section id="kontakt" className="section cta" aria-labelledby="contact-title">
        <div className="wrap cta-inner">
          <h2 id="contact-title" className="display" data-reveal="">
            Kontakt
          </h2>
          <p data-reveal="" style={d(1)}>
            Za partnerstvo v sezoni 2026, nastope ali vprašanja o ekipi nam pišite ali pokličite.
          </p>
          <a
            className="contact-big"
            href={`mailto:${site.email}`}
            aria-label={site.email}
            data-reveal=""
            style={d(2)}
          >
            {site.email.split("@")[0]}
            <wbr />@{site.email.split("@")[1]}
          </a>
          <p className="contact-line" data-reveal="" style={d(3)}>
            <a href={site.phoneHref}>{site.phone}</a>
            <span>{site.place}</span>
          </p>
        </div>
      </section>
    </main>
  );
}
