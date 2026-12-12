"use client";

import { useEffect, useRef, useState } from "react";
import { picSrc, picSrcSet, type Pic } from "@/lib/pic";
import type { Crew } from "@/lib/types";
import { Lightbox } from "./Lightbox";

export type TimelineView = {
  year: string;
  label: string;
  text: string;
  href?: string;
  linkLabel?: string;
  cover: Pic;
  images: Pic[];
  crew: Crew[];
};

export function Timeline({ entries }: { entries: TimelineView[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.6 - rect.top) / rect.height));
      list.style.setProperty("--progress", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          record.target.toggleAttribute("data-current", record.isIntersecting);
          if (record.isIntersecting) record.target.setAttribute("data-passed", "");
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    list.querySelectorAll(":scope > li").forEach((item) => io.observe(item));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  return (
    <section id="timeline" className="section timeline-section" aria-labelledby="timeline-title">
      <div className="wrap">
        <header className="section-head" data-reveal="">
          <h2 id="timeline-title" className="display">
            Naša pot
          </h2>
          <p>
            Od prve EKOnove leta 2016 do državnega prvenstva. Rally rezultati Aleksandra Zevnika so tudi na{" "}
            <a href="https://www.ewrc-results.com/search/?find=zevnik" target="_blank" rel="noopener noreferrer">
              eWRC
            </a>
            .
          </p>
        </header>
        <ol className="timeline" ref={listRef}>
          {entries.map((entry, entryIndex) => (
            <li key={`${entry.year}-${entry.label}`}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-text" data-reveal="">
                <p className="timeline-year">{entry.year}</p>
                <h3>{entry.label}</h3>
                <p>{entry.text}</p>
                <p className="crew">
                  {entry.crew.map((person) => (
                    <span key={person.name}>
                      {person.role} <strong>{person.name}</strong>
                    </span>
                  ))}
                </p>
                {entry.href ? (
                  <p>
                    <a href={entry.href} target="_blank" rel="noopener noreferrer">
                      {entry.linkLabel || "Več"}
                    </a>
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="timeline-photo"
                data-reveal="wipe"
                aria-label={`Odpri ${entry.images.length} fotografij: ${entry.year} ${entry.label}`}
                onClick={() => {
                  setActive(entryIndex);
                  setIndex(0);
                }}
              >
                <img
                  src={picSrc(entry.cover, 640)}
                  srcSet={picSrcSet(entry.cover)}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  width={entry.cover.w}
                  height={entry.cover.h}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ backgroundColor: entry.cover.c }}
                />
                <span className="photo-count">{entry.images.length} fotografij</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      {active !== null ? (
        <Lightbox
          items={entries[active].images.map((p) => ({ kind: "image" as const, pic: p }))}
          index={index}
          onIndex={setIndex}
          onClose={() => setActive(null)}
        />
      ) : null}
    </section>
  );
}
