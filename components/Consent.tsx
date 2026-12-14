"use client";

import { useEffect, useState } from "react";

const KEY = "lupi-consent";
const OPEN = "lupi-consent:open";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function update(choice: Choice) {
  window.gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

function loadGtm(id: string) {
  if (document.getElementById("gtm-script")) return;
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.appendChild(script);
}

function read(): Choice | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function Consent({ gtm }: { gtm: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = read();
    if (stored === "granted") {
      update("granted");
      loadGtm(gtm);
    } else if (!stored) {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN, reopen);
    return () => window.removeEventListener(OPEN, reopen);
  }, [gtm]);

  const choose = (choice: Choice) => {
    const previous = read();
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
    update(choice);
    setOpen(false);
    if (choice === "granted") loadGtm(gtm);
    else if (previous === "granted") window.location.reload();
  };

  if (!open) return null;

  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
      <div className="consent-text">
        <p id="consent-title" className="consent-title">
          Piškotki
        </p>
        <p>
          Za merjenje obiska uporabljamo Google Tag Manager, ki nastavi piškotke. Naložimo ga samo z vašo privolitvijo.
          Izbiro lahko kadarkoli spremenite v nogi strani.
        </p>
      </div>
      <div className="consent-actions">
        <button type="button" className="button button-ghost" onClick={() => choose("denied")}>
          Zavrni
        </button>
        <button type="button" className="button" onClick={() => choose("granted")}>
          Sprejmi
        </button>
      </div>
    </div>
  );
}

export function ConsentLink() {
  return (
    <button type="button" className="consent-link" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Nastavitve piškotkov
    </button>
  );
}
