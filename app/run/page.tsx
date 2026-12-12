import type { Metadata } from "next";
import { TeamView } from "@/components/TeamView";
import { run } from "@/data/teams";
import { gallery } from "@/lib/content";
import { teamProps } from "@/lib/views";

export const metadata: Metadata = {
  title: "Run ekipa",
  description: "Lupi Run Team: maraton, 10 km in priprave v Ljubljani.",
  alternates: { canonical: "/run" },
};

export default function RunPage() {
  return <TeamView {...teamProps(run, gallery.run)} join />;
}
