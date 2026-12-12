export type Span = { text: string; href?: string };

export type GalleryItem = {
  kind: "image" | "video";
  src?: string;
  id?: string;
  filter: string | null;
  alt?: string;
  title?: string;
};

export type Article = {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  imageAlt: string;
  paragraphs: Span[][];
};

export type Crew = { name: string; role: string };

export type TimelineEntry = {
  year: string;
  label: string;
  text: string;
  href?: string;
  linkLabel?: string;
  cover: string;
  images: string[];
  crew: Crew[];
};

export type Block =
  | { type: "p"; spans: Span[] }
  | { type: "quote"; text: string };

export type Member = {
  name: string;
  role: string;
  bio?: string;
  image: string;
  alt: string;
  social?: { href: string; label: string };
};

export type TeamEvent = {
  title: string;
  when: string;
  image: string;
  alt: string;
  blocks: Block[];
};
