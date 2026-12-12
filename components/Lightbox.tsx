"use client";

import { useEffect, useRef } from "react";
import { picSrc, type Pic } from "@/lib/pic";

export type LightboxItem = { kind: "image"; pic: Pic } | { kind: "video"; id: string; title: string };

export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];
  const count = items.length;
  const next = () => onIndex((index + 1) % count);
  const prev = () => onIndex((index - 1 + count) % count);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.classList.add("menu-open");
    return () => {
      document.documentElement.classList.remove("menu-open");
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % count);
      if (event.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onIndex]);

  useEffect(() => {
    for (const offset of [1, -1]) {
      const neighbour = items[(index + offset + count) % count];
      if (neighbour?.kind === "image") new Image().src = picSrc(neighbour.pic, 1280);
    }
  }, [index, count, items]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.kind === "image" ? item.pic.alt || "Fotografija" : item.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={(event) => {
        if (!touch.current || count < 2) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
      }}
    >
      <div className="lightbox-bar">
        <span>{count > 1 ? `${index + 1} / ${count}` : ""}</span>
        <button ref={closeRef} type="button" onClick={onClose}>
          Zapri
        </button>
      </div>
      {item.kind === "video" ? (
        <iframe
          key={item.id}
          src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1`}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <img
          key={item.pic.b}
          className="lightbox-image"
          src={picSrc(item.pic, 1280)}
          width={item.pic.w}
          height={item.pic.h}
          alt={item.pic.alt}
          style={{ backgroundColor: item.pic.c }}
        />
      )}
      {count > 1 ? (
        <>
          <button className="lightbox-nav lightbox-prev" type="button" onClick={prev} aria-label="Prejšnja">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button className="lightbox-nav lightbox-next" type="button" onClick={next} aria-label="Naslednja">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      ) : null}
    </div>
  );
}
