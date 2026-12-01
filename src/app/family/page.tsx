import type { Metadata } from "next";
import FamilyArchivePage from "@/components/screening/private/FamilyArchivePage";

export const metadata: Metadata = {
  title: "Palmer Family Tree — Private Archive · ACP Designs Studio",
  description: "Password-protected family genealogy archive and sourced family stories.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FamilyPage() {
  return <FamilyArchivePage />;
}
