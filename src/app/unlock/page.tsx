import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LockKeyIcon } from "@phosphor-icons/react/ssr";
import { isSitePasswordConfigured } from "@/lib/site-auth";
import UnlockForm from "./UnlockForm";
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
          {isFamily ? "Private family archive" : "Private 3D renderings & CAD"}
        </p>
        <h1 id="unlock-title">
          {isFamily ? "Unlock the Family Tree." : "Unlock 3D Renderings & CAD."}
        </h1>
        <p className={styles.lead}>
          {isFamily
            ? "The Palmer Family Tree archive is password protected. Enter the studio password to continue."
            : "3D architectural renderings, Barndominium CAD/MEP boards, interactive property tours, and the Palmer Construction studio archive are password protected."}
        </p>
        <UnlockForm nextPath={safeNext} configured={configured} />
        <p className={styles.foot}>
          <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: "0.25em" }}>
            ← Back to public portfolio
          </Link>
        </p>
      </section>
    </main>
  );
}
