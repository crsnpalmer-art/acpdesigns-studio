import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/screening/case-study/CaseStudyPage";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

type Props = { params: Promise<{ slug: string }> };

// Only the listed case studies exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.title.replace(/\.$/, "")} case study | ACP Designs Studio`;
  return {
    title,
    description: study.description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title,
      description: study.description,
      url: `/work/${study.slug}`,
      siteName: "ACP Designs Studio",
      type: "article",
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
