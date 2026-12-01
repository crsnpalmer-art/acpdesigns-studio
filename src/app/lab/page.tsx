import type { Metadata } from "next";
import LabPage from "@/components/screening/lab/LabPage";

export const metadata: Metadata = {
  title: "Lab | ACP Designs Studio",
  description:
    "Working prototypes, desktop utilities, interactive 3D experiments, and iOS app ideas in active development across ACP Designs Studio.",
  alternates: { canonical: "/lab" },
};

export default function Page() {
  return <LabPage />;
}
