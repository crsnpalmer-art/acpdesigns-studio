import type { Metadata } from "next";
import AboutPage from "@/components/screening/about/AboutPage";

export const metadata: Metadata = {
  title: "About | ACP Designs Studio",
  description:
    "How ACP Designs Studio works: observe, clarify, build, prove and improve, with human approval at the center of every system.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | ACP Designs Studio",
    description:
      "How ACP Designs Studio works: observe, clarify, build, prove and improve, with human approval at the center of every system.",
    url: "/about",
    siteName: "ACP Designs Studio",
    type: "website",
  },
};

export default function Page() {
  return <AboutPage />;
}
