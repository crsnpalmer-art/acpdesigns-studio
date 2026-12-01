"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import styles from "./screening.module.css";

type Props = {
  src: string;
  poster?: string;
  label?: string;
};

/**
 * A silent film loop. It plays by itself while on screen and pauses when scrolled away.
 * Where it will not start by itself (reduced motion is on, or the browser blocked
 * autoplay) it rests on its poster and shows a Play button, so the viewer can still
 * choose to watch it. Without JavaScript the poster is what shows.
 */
export function SlotVideo({ src, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  // True when the film waits for the viewer instead of starting by itself.
  const [manual, setManual] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let blocked = false;

    const sync = () => {
      const waitsForViewer = reduced.matches || blocked;
      setManual(waitsForViewer);
      if (!onScreen) {
        video.pause();
        return;
      }
      // The viewer decides: leave a film they started running, and a resting one at rest.
      if (waitsForViewer) return;
      video.play().catch(() => {
        blocked = true;
        setManual(true);
      });
    };

    const onReducedChange = () => {
      if (reduced.matches) video.pause();
      sync();
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", onReducedChange);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onReducedChange);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        className={styles.slotMedia}
        src={src}
        poster={poster}
        preload="metadata"
        loop
        muted
        playsInline
        aria-label={label}
      />
      {manual ? (
        <button className={styles.slotPlay} type="button" onClick={toggle}>
          {playing ? (
            <PauseIcon aria-hidden="true" size={14} weight="fill" />
          ) : (
            <PlayIcon aria-hidden="true" size={14} weight="fill" />
          )}
          {playing ? "Pause film" : "Play film"}
        </button>
      ) : null}
    </>
  );
}
