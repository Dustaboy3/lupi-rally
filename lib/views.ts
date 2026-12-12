import type { GalleryEntry } from "@/components/Gallery";
import type { SponsorView } from "@/components/Sponsors";
import type { EventView, MemberView } from "@/components/TeamView";
import type { TimelineView } from "@/components/Timeline";
import { sponsors, timeline } from "./content";
import { pic } from "./media";
import type { Block, GalleryItem, Member, TeamEvent } from "./types";

export function galleryEntries(items: GalleryItem[]): GalleryEntry[] {
  return items.map((item) =>
    item.kind === "video" && item.id
      ? { kind: "video", id: item.id, title: item.title || "Video", filter: item.filter }
      : { kind: "image", pic: pic(item.src!, item.alt || ""), filter: item.filter },
  );
}

export function timelineEntries(): TimelineView[] {
  return timeline.map((entry) => {
    const alt = `${entry.year}, ${entry.label}`;
    return {
      ...entry,
      cover: pic(entry.cover, alt),
      images: entry.images.map((src) => pic(src, alt)),
    };
  });
}

export function sponsorEntries(): SponsorView[] {
  return sponsors.map((sponsor) => ({
    name: sponsor.name,
    href: "href" in sponsor ? sponsor.href : undefined,
    video: "video" in sponsor ? sponsor.video : undefined,
    pic: pic(sponsor.src, sponsor.name),
  }));
}

export function memberEntries(members: Member[]): MemberView[] {
  return members.map(({ image, alt, ...rest }) => ({ ...rest, pic: pic(image, alt) }));
}

type Team = {
  title: string;
  lede: string;
  hero: string;
  heroAlt: string;
  heroPosition?: string;
  side: string;
  sideAlt: string;
  about: Block[];
  members: Member[];
  events: TeamEvent[];
};

export function teamProps(team: Team, photos: GalleryItem[]) {
  return {
    title: team.title,
    lede: team.lede,
    hero: pic(team.hero, team.heroAlt),
    heroPosition: team.heroPosition,
    side: pic(team.side, team.sideAlt),
    about: team.about,
    members: memberEntries(team.members),
    events: team.events.map(
      (event): EventView => ({ title: event.title, when: event.when, blocks: event.blocks, pic: pic(event.image, event.alt) }),
    ),
    photos: galleryEntries(photos),
  };
}
