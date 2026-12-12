import articlesJson from "@/data/articles.json";
import galleryJson from "@/data/gallery.json";
import timelineJson from "@/data/timeline.json";
import type { Article, GalleryItem, TimelineEntry } from "./types";

export const articles = articlesJson as Article[];

export const gallery = galleryJson as {
  home: GalleryItem[];
  full: GalleryItem[];
  rally: GalleryItem[];
  eco: GalleryItem[];
  run: GalleryItem[];
};

export const timeline = timelineJson as TimelineEntry[];

export const site = {
  name: "Lupi Racing",
  url: "https://lupi-rally.com",
  email: "lupiracing@gmail.com",
  phone: "+386 41 627 663",
  phoneHref: "tel:+38641627663",
  place: "Ljubljana, Slovenija",
  gtm: "GTM-MGBBQ59",
};

export const sponsors = [
  {
    name: "Renault",
    href: "https://www.renault.si/index.html",
    src: "sponsors/image.svg",
  },
  {
    name: "Lupi",
    src: "sponsors/lupi.png",
    video: "e5XSJ2-E2Wk",
  },
  { name: "Stami", href: "https://www.stami.si/", src: "sponsors/stami.png" },
  { name: "Vinkl", href: "https://www.vinkl.hr/", src: "sponsors/vinkl_vinkl.png" },
  { name: "PNV", href: "https://www.pnv.si/sl/", src: "sponsors/pnv.png" },
  { name: "Batić", href: "https://batic.si", src: "sponsors/batic_final.png" },
  { name: "Les3 Plus", href: "https://les3plus.si/", src: "sponsors/logo-les3plus.svg" },
] as const;

export const leaders = [
  {
    name: "Aleksander Zevnik",
    role: "Vodja organizacije",
    bio: "Ustanovitelj Lupi Racing in izkušen rally voznik.",
    image: "team/sas_zevnik.jpg",
    alt: "Aleksander Zevnik",
    social: {
      href: "https://www.facebook.com/aleksander.zevnik.7?locale=sl_SI",
      label: "Facebook",
    },
  },
  {
    name: "Domen Jelič",
    role: "Vodja ECO Rally ekipe",
    bio: "Odgovoren za strategijo in nastope ECO Rally ekipe.",
    image: "team/domen_jelic.png",
    alt: "Domen Jelič",
    social: {
      href: "https://www.linkedin.com/in/domen-jeli%C4%8D/",
      label: "LinkedIn",
    },
  },
  {
    name: "Gorazd Lukič",
    role: "Tehnični direktor",
    bio: "Odgovoren za tehnično podporo in vozila.",
    image: "team/gorazd_lukic.jpg",
    alt: "Gorazd Lukič",
    social: {
      href: "https://www.facebook.com/gorazd.lukic/?locale=sl_SI",
      label: "Facebook",
    },
  },
];
