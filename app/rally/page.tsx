import type { Metadata } from "next";
import { TeamView } from "@/components/TeamView";
import { rally } from "@/data/teams";
import { gallery } from "@/lib/content";
import { teamProps } from "@/lib/views";

export const metadata: Metadata = {
  title: "Rally ekipa",
  description: "Lupi Rally Team: Gašper Kos in Aleksander Zevnik, Rally Železniki in galerija.",
  alternates: { canonical: "/rally" },
};

export default function RallyPage() {
  return <TeamView {...teamProps(rally, gallery.rally)} />;
}
