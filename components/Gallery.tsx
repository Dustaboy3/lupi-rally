"use client";

import { useMemo, useState } from "react";
import { picSrc, picSrcSet } from "@/lib/pic";
import { Lightbox, type LightboxItem } from "./Lightbox";

export type GalleryEntry = LightboxItem & { filter: string | null };

const labels: Record<string, string> = {
  eco: "Eco rally",
  rally: "Rally",
  alpine: "Alpine",
  run: "Tek",
};

const PAGE = 18;

export function Gallery({
  items,
  showFilters = false,
  limit,
  feature = false,
}: {
  items: GalleryEntry[];
  showFilters?: boolean;
  limit?: number;
  feature?: boolean;
}) {
  const filters = useMemo(() => {
    const present = new Set(items.map((item) => item.filter).filter(Boolean));
    return ["eco", "rally", "alpine", "run"].filter((key) => present.has(key));
  }, [items]);
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(limit ?? PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const visible = filter === "all" ? items : items.filter((item) => item.filter === filter);
  const page = visible.slice(0, shown);

  return (
    <div>
      {showFilters && filters.length > 1 ? (
        <div className="chips" role="group" aria-label="Filter galerije">
          {["all", ...filters].map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                setShown(PAGE);
              }}
            >
              {key === "all" ? "Vse" : labels[key] || key}
              <span>{key === "all" ? items.length : items.filter((item) => item.filter === key).length}</span>
            </button>
          ))}
        </div>
      ) : null}
      <div className={feature ? "gallery-grid is-feature" : "gallery-grid"}>
        {page.map((item, index) => (
          <button
            key={`${filter}-${item.kind === "image" ? item.pic.b : item.id}`}
            type="button"
            className="gallery-tile"
            data-reveal=""
            style={{ "--d": index % 6 } as React.CSSProperties}
            aria-label={
              item.kind === "image"
                ? `${item.pic.alt || "Fotografija"}, ${index + 1} od ${page.length}`
                : `Predvajaj: ${item.title}`
            }
            onClick={() => setOpen(index)}
          >
            {item.kind === "video" ? (
              <>
                <img src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
                <span className="play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </>
            ) : (
              <img
                src={picSrc(item.pic, 640)}
                srcSet={picSrcSet(item.pic)}
                sizes={feature && index === 0 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"}
                width={item.pic.w}
                height={item.pic.h}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ backgroundColor: item.pic.c }}
              />
            )}
          </button>
        ))}
      </div>
      {!limit && shown < visible.length ? (
        <p className="more">
          <button type="button" className="button button-ghost" onClick={() => setShown((value) => value + PAGE)}>
            Naloži več <span>({visible.length - shown})</span>
          </button>
        </p>
      ) : null}
      {open !== null ? (
        <Lightbox items={page} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      ) : null}
    </div>
  );
}
