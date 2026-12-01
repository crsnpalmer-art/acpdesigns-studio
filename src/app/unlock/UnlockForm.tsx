"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import styles from "./UnlockPage.module.css";

export default function UnlockForm({
  nextPath,
  configured,
}: {
  nextPath: string;
  configured: boolean;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password.trim()) return;
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/site-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) {
        setError(data.error ?? "Incorrect password.");
        setSubmitting(false);
        return;
      }
      window.location.assign(nextPath);
    } catch {
      setError("Network error while verifying password. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="site-password" className={styles.label}>
        Studio password
      </label>
      <input
        id="site-password"
        name="password"
        type="password"
        className={styles.input}
        autoComplete="current-password"
        autoFocus
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={!configured || submitting}
        required
      />
      <button
        type="submit"
        className={styles.submit}
        disabled={!configured || submitting}
      >
        {submitting ? "Checking…" : "Enter studio"}
        <ArrowRightIcon aria-hidden="true" size={16} />
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
