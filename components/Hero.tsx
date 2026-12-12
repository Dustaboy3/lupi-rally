"use client";

import { useEffect, useState } from "react";
import { picSrc, picSrcSet, type Pic } from "@/lib/pic";

type Shot = { id: string; label: string; pic: Pic; position: string };

const DURATION = 6500;

export function Hero({ shots }: { shots: Shot[] }) {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setAuto(false);
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!auto || !ready) return;
    const id = setTimeout(() => setCurrent((value) => (value + 1) % shots.length), DURATION);
    return () => clearTimeout(id);
  }, [auto, ready, current, shots.length]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" data-parallax="0.25">
        {shots.map((shot, index) =>
          index === 0 || ready ? (
            <img
              key={shot.id}
              src={picSrc(shot.pic, 1280)}
              srcSet={picSrcSet(shot.pic)}
              sizes="100vw"
              width={shot.pic.w}
              height={shot.pic.h}
              alt={shot.pic.alt}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              className={index === current ? "is-active" : undefined}
              style={{ objectPosition: shot.position, backgroundColor: shot.pic.c }}
            />
          ) : null,
        )}
      </div>
      <div className="hero-content">
        <h1 id="hero-title" className="hero-title">
          <span>Lupi</span>
          <span>Racing</span>
        </h1>
        <p className="hero-lede">
          Rally, eco rally in tek iz Ljubljane. Več kot 20 let za volanom, v zadnji sezoni 3. mesto v Sloveniji v porabi
          energije.
        </p>
        <div className="hero-actions">
          <a className="button" href="#kontakt">
            Postani partner
          </a>
          <a className="button button-ghost" href="#timeline">
            Naša pot
          </a>
        </div>
      </div>
      <div className="hero-tabs" role="group" aria-label="Izberi fotografijo">
        {shots.map((shot, index) => (
          <button
            key={shot.id}
            type="button"
            aria-pressed={index === current}
            className={index === current && auto && ready ? "is-running" : undefined}
            style={{ "--duration": `${DURATION}ms` } as React.CSSProperties}
            onClick={() => {
              setAuto(false);
              setCurrent(index);
            }}
          >
            <span className="hero-tab-label">{shot.label}</span>
            <span className="hero-tab-track" aria-hidden="true">
              <span key={`${current}-${auto}`} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
