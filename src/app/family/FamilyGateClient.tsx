"use client";

import { ArrowRightIcon, LockSimpleIcon, LockSimpleOpenIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import styles from "./FamilyPage.module.css";

export function FamilyUnlockForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password.trim()) return;
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/family-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) {
        setError(data.error ?? "Unable to unlock.");
        setSubmitting(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error while checking password. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="family-password">Archive password</label>
      <div className={styles.inputRow}>
        <input
          id="family-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter family password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={!configured || submitting}
          required
        />
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={!configured || submitting}
        >
          {submitting ? "Checking…" : "Unlock"}
          <ArrowRightIcon aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {!configured && (
        <p className={styles.notice}>
          Password protection is active, and awaiting the{" "}
          <code>FAMILY_TREE_PASSWORD</code> environment variable on this deployment.
        </p>
      )}
    </form>
  );
}

export function FamilyLockButton() {
  const router = useRouter();
  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    setLocking(true);
    await fetch("/api/family-auth", { method: "DELETE" });
    router.refresh();
  };

  return (
    <button type="button" className={styles.lockBtn} onClick={handleLock} disabled={locking}>
      {locking ? <LockSimpleOpenIcon aria-hidden="true" /> : <LockSimpleIcon aria-hidden="true" />}
      {locking ? "Locking…" : "Lock archive"}
    </button>
  );
}
