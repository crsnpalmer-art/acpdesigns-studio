import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyIcon } from "@phosphor-icons/react/ssr";
import { isSitePasswordConfigured } from "@/lib/site-auth";
import UnlockForm from "./UnlockForm";
import { SiteChrome } from "@/components/screening/SiteChrome";
import shared from "@/components/screening/screening.module.css";
import styles from "./UnlockPage.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private Access · ACP Designs Studio",
  description: "Password required to view private 3D renderings and the Palmer Family Tree archive.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const safeNext =
    typeof next === "string" && next.startsWith("/") && !next.startsWith("//")
      ? next
      : "/3d";
  const configured = isSitePasswordConfigured();
  const isFamily = safeNext.startsWith("/family");

  return (
    <SiteChrome current="private">
      <div className={styles.page}>
        <section className={styles.card} aria-labelledby="unlock-title">
          <p className={`${shared.eyebrow} ${styles.eyebrow}`}>
            <LockKeyIcon aria-hidden="true" size={14} />
            {isFamily ? "Private family archive" : "Private 3D renderings & CAD"}
          </p>
          <h1 id="unlock-title" className={styles.title}>
            {isFamily ? "Unlock the Family Tree." : "Unlock 3D Renderings & CAD."}
          </h1>
          <p className={shared.muted}>
            {isFamily
              ? "The Palmer Family Tree archive is password protected. Enter the studio password to continue."
              : "3D architectural renderings, Barndominium CAD/MEP boards, interactive property tours, and the Palmer Construction studio archive are password protected."}
          </p>
          <UnlockForm nextPath={safeNext} configured={configured} />
          <Link className={shared.textLink} href="/">
            ← Back to public portfolio
          </Link>
        </section>
        <p className={styles.gate}>Behind the gate · 3D Renderings &amp; CAD · Palmer Family Tree</p>
      </div>
    </SiteChrome>
  );
}
