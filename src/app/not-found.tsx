import type { Metadata } from "next";
import NotFoundPage from "@/components/screening/not-found/NotFoundPage";

export const metadata: Metadata = {
  title: "Page not found | ACP Designs Studio",
  description: "This address has no page on ACP Designs Studio.",
};

export default function NotFound() {
  return <NotFoundPage />;
}
