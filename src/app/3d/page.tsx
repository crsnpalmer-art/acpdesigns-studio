import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ThreeDPage from "@/components/screening/private/ThreeDPage";
import { hasValidSiteSession, SITE_COOKIE_NAME } from "@/lib/site-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "3D Renderings & CAD Studio — Private · ACP Designs Studio",
  description:
    "Password-protected architectural 3D renderings, Barndominium CAD & MEP boards, interactive property walkthroughs, and the Palmer Construction renderings archive.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ThreeDRenderingsPage() {
  const cookieStore = await cookies();
  const unlocked = await hasValidSiteSession(cookieStore.get(SITE_COOKIE_NAME)?.value);
  if (!unlocked) {
    redirect("/unlock?next=%2F3d");
  }
  return <ThreeDPage />;
}
