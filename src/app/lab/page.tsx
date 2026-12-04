import type { Metadata } from "next";
import LabPage from "@/components/screening/lab/LabPage";

export const metadata: Metadata = {
  title: "Lab | ACP Designs Studio",
  description:
    "Working prototypes, desktop utilities, interactive 3D experiments, and iOS app ideas in active development across ACP Designs Studio.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "Lab | ACP Designs Studio",
    description:
      "Working prototypes, desktop utilities, interactive 3D experiments, and iOS app ideas in active development across ACP Designs Studio.",
    url: "/lab",
    siteName: "ACP Designs Studio",
    type: "website",
  },
};

export default function Page() {
  return <LabPage />;
}
