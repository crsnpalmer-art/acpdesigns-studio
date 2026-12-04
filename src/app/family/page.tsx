import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import FamilyArchivePage from "@/components/screening/private/FamilyArchivePage";
import { hasValidSiteSession, SITE_COOKIE_NAME } from "@/lib/site-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Palmer Family Tree — Private Archive · ACP Designs Studio",
  description: "Password-protected family genealogy archive and sourced family stories.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function FamilyPage() {
  const cookieStore = await cookies();
  const unlocked = await hasValidSiteSession(cookieStore.get(SITE_COOKIE_NAME)?.value);
  if (!unlocked) {
    redirect("/unlock?next=%2Ffamily");
  }
  return <FamilyArchivePage />;
}
