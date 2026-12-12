import manifest from "@/data/images.json";
import type { Pic } from "./pic";

type Entry = Omit<Pic, "alt">;

const entries = manifest as Record<string, Entry>;

export function pic(path: string, alt = ""): Pic {
  const entry = entries[path];
  if (!entry) {
    throw new Error(`Image missing from data/images.json: ${path}. Run npm run images.`);
  }
  return { ...entry, alt };
}
