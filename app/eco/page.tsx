import type { Metadata } from "next";
import { TeamView } from "@/components/TeamView";
import { eco } from "@/data/teams";
import { gallery } from "@/lib/content";
import { teamProps } from "@/lib/views";

export const metadata: Metadata = {
  title: "ECO Rally ekipa",
  description: "Lupi ECO Rally Team: električni rally, poraba energije in rezultati državnega prvenstva.",
  alternates: { canonical: "/eco" },
};

export default function EcoPage() {
  return <TeamView {...teamProps(eco, gallery.eco)} />;
}
