import type { Metadata } from "next";
import ThreeDPage from "@/components/screening/private/ThreeDPage";

export const metadata: Metadata = {
  title: "3D Renderings & CAD Studio — Private · ACP Designs Studio",
  description:
    "Password-protected architectural 3D renderings, Barndominium CAD & MEP boards, interactive property walkthroughs, and the Palmer Construction renderings archive.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThreeDRenderingsPage() {
  return <ThreeDPage />;
}
