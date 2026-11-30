import type { Metadata } from "next";
import { ArrowUpRightIcon, LockKeyIcon } from "@phosphor-icons/react/ssr";
import FieldManualChrome from "@/components/field-manual/FieldManualChrome";
import StudioVisualShowcase from "@/components/field-manual/StudioVisualShowcase";
import { FamilyLockButton } from "@/app/family/FamilyGateClient";
import styles from "@/components/field-manual/StudioVisualShowcase.module.css";

export const metadata: Metadata = {
  title: "3D Renderings & CAD Studio — Private · ACP Designs Studio",
  description:
    "Password-protected architectural 3D renderings, Barndominium CAD & MEP boards, interactive property walkthroughs, and the Palmer Construction renderings archive.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThreeDRenderingsPage() {
  return (
    <FieldManualChrome
      page="other"
      skipHref="#3d-showcase"
      skipLabel="Skip to 3D renderings"
    >
      <section className={styles.privateBar} aria-label="Private 3D studio controls">
        <p className={styles.privateStatus}>
          <LockKeyIcon aria-hidden="true" />
          Private 3D Renderings &amp; CAD Studio · Unlocked
        </p>
        <div className={styles.privateActions}>
          <a
            className={styles.hubLink}
            href="https://palmercc.co"
            target="_blank"
            rel="noreferrer"
          >
            Open palmercc.co Archive <ArrowUpRightIcon aria-hidden="true" />
          </a>
          <FamilyLockButton />
        </div>
      </section>

      <StudioVisualShowcase />
    </FieldManualChrome>
  );
}
