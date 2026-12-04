import type { Metadata } from "next";
import WorkPage from "@/components/screening/work/WorkPage";

export const metadata: Metadata = {
  title: "Work | ACP Designs Studio",
  description:
    "Every ACP Designs Studio project in one list: property AI systems, macOS and iOS apps, property websites and local SEO, and 3D and spatial builds.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | ACP Designs Studio",
    description:
      "Every ACP Designs Studio project in one list: property AI systems, macOS and iOS apps, property websites and local SEO, and 3D and spatial builds.",
    url: "/work",
    siteName: "ACP Designs Studio",
    type: "website",
  },
};

export default function Page() {
  return <WorkPage />;
}
