export type Pic = {
  b: string;
  s: number[];
  w: number;
  h: number;
  c: string;
  alt: string;
};

export function picSrc(pic: Pic, target = 1280) {
  if (!pic.s.length) return `/img/${pic.b}`;
  const width = pic.s.find((w) => w >= target) ?? pic.s[pic.s.length - 1];
  return `/img/${pic.b}.${width}.webp`;
}

export function picSrcSet(pic: Pic) {
  if (!pic.s.length) return undefined;
  return pic.s.map((w) => `/img/${pic.b}.${w}.webp ${w}w`).join(", ");
}
