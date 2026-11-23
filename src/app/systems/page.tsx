import type { Metadata } from "next";
import FieldManualChrome from "@/components/field-manual/FieldManualChrome";
import OperatingMap from "@/components/field-manual/OperatingMap";

const description = "Explore ACP Designs Studio’s property workflows, interactive 3D tours, software, and the AI platforms behind the work.";

export const metadata: Metadata = {
  title: "Systems | ACP Designs Studio",
  description:
    description,
  alternates: {
    canonical: "/systems",
  },
  openGraph: {
    title: "Systems | ACP Designs Studio",
    description:
      description,
    url: "/systems",
    siteName: "ACP Designs Studio",
    type: "article",
  },
};

export default function SystemsPage() {
  return (
    <FieldManualChrome
      page="systems"
      skipHref="#operating-map"
      skipLabel="Skip to the systems"
    >
      <OperatingMap />
    </FieldManualChrome>
  );
}
