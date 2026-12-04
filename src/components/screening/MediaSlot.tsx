import Image from "next/image";
import { slots, type Slot, type SlotId } from "@/content/slots";
import { SlotVideo } from "./SlotVideo";
import styles from "./screening.module.css";

type Props = {
  id: SlotId;
  /** Full-bleed band with larger type (hero and case films). */
  bleed?: boolean;
  /** Let the parent size the slot instead of its aspect ratio. */
  fill?: boolean;
  /** Responsive image sizes hint for next/image optimization. */
  sizes?: string;
  className?: string;
};

/**
 * One media slot. Shows the Higgsfield placeholder (slot ID, medium, ratio, brief)
 * until `src` is set for that slot in src/content/slots.ts, then shows the media.
 */
export function MediaSlot({
  id,
  bleed = false,
  fill = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
  className,
}: Props) {
  const slot: Slot = slots[id];
  const aspectRatio = fill ? undefined : slot.ratio.replace(":", " / ");
  const classes = [styles.slot, bleed ? styles.slotBleed : "", className ?? ""];

  if (slot.src) {
    return (
      <div
        className={[...classes, styles.slotFilled].filter(Boolean).join(" ")}
        style={{ aspectRatio }}
      >
        {slot.kind === "video" ? (
          <SlotVideo src={slot.src} poster={slot.poster} label={slot.alt} />
        ) : (
          <Image
            className={styles.slotMedia}
            src={slot.src}
            alt={slot.alt ?? ""}
            fill
            sizes={sizes}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={classes.filter(Boolean).join(" ")}
      style={{ aspectRatio }}
      data-slot={id}
    >
      <div className={`${styles.slate} ${styles.slotTop}`}>
        <span>
          {id} · {slot.medium}
        </span>
        <span>{slot.ratio}</span>
      </div>
      {slot.subject ? <p className={styles.slotSubject}>{slot.subject}</p> : null}
      <p className={styles.slotBrief}>Higgsfield brief: {slot.brief}</p>
    </div>
  );
}
