import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Spans } from "@/components/Spans";
import { articles } from "@/lib/content";
import { pic } from "@/lib/media";

export const metadata: Metadata = {
  title: "Aktualno",
  description: "Novice, rezultati in priprave ekipe Lupi Racing.",
  alternates: { canonical: "/aktualno" },
};

export default function AktualnoPage() {
  return (
    <main className="page-plain">
      <div className="wrap page-intro">
        <h1 className="display hero-title-sm" data-reveal="">
          Aktualno
        </h1>
        <p data-reveal="" style={{ "--d": 1 } as React.CSSProperties}>
          Novice, rezultati in priprave rally, eco rally in tekaške ekipe.
        </p>
      </div>
      <div className="wrap section-tail">
        {articles.map((article, index) => (
          <article className="story" id={article.id} key={article.id}>
            <div className="frame" data-reveal="wipe">
              <Photo
                pic={pic(article.image, article.imageAlt)}
                sizes="(max-width: 900px) 100vw, 45vw"
                priority={index === 0}
              />
            </div>
            <div className="prose" data-reveal="">
              <p className="meta">
                <span className="tag">{article.category}</span> {article.location}
              </p>
              <h2>{article.title}</h2>
              {article.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>
                  <Spans spans={paragraph} />
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
