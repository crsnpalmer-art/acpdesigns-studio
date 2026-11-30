"use client";

import { LockSimpleIcon, LockSimpleOpenIcon } from "@phosphor-icons/react";
import { useState } from "react";
import styles from "./FamilyPage.module.css";

export function FamilyLockButton() {
  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    setLocking(true);
    await fetch("/api/site-auth", { method: "DELETE" });
    window.location.assign("/");
  };

  return (
    <button type="button" className={styles.lockBtn} onClick={handleLock} disabled={locking}>
      {locking ? <LockSimpleOpenIcon aria-hidden="true" /> : <LockSimpleIcon aria-hidden="true" />}
      {locking ? "Locking…" : "Lock private access"}
    </button>
  );
}
