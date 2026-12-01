"use client";

import { LockSimpleIcon, LockSimpleOpenIcon } from "@phosphor-icons/react";
import { useState } from "react";
import styles from "./Private.module.css";

/** Ends the private session and returns to the public home page. */
export function LockButton({ className }: { className: string }) {
  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    setLocking(true);
    await fetch("/api/site-auth", { method: "DELETE" });
    window.location.assign("/");
  };

  return (
    <button
      type="button"
      className={`${className} ${styles.lock}`}
      onClick={handleLock}
      disabled={locking}
    >
      {locking ? (
        <LockSimpleOpenIcon aria-hidden="true" size={16} />
      ) : (
        <LockSimpleIcon aria-hidden="true" size={16} />
      )}
      {locking ? "Locking…" : "Lock private access"}
    </button>
  );
}
