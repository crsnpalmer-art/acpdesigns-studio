import type { Metadata } from "next";
import Image from "next/image";
import { LockKeyIcon } from "@phosphor-icons/react/ssr";
import { isSitePasswordConfigured } from "@/lib/site-auth";
import UnlockForm from "./UnlockForm";
import styles from "./UnlockPage.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private Access · ACP Designs Studio",
  description: "Password required to view ACP Designs Studio.",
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
      : "/";
  const configured = isSitePasswordConfigured();

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="unlock-title">
        <Image
          src="/studio/acp-logo-light.png"
          alt="ACP Designs Studio"
          width={701}
          height={253}
          className={styles.logo}
          priority
        />
        <p className={styles.eyebrow}>
          <LockKeyIcon aria-hidden="true" />
          Private studio access
        </p>
        <h1 id="unlock-title">Enter password to view.</h1>
        <p className={styles.lead}>
          ACP Designs Studio is currently private. Enter the studio password to view projects, 3D builds, systems, and the family archive.
        </p>
        <UnlockForm nextPath={safeNext} configured={configured} />
        <p className={styles.foot}>Armon Carson Palmer · Tuscaloosa, Alabama</p>
      </section>
    </main>
  );
}
