"use client";

import { useState } from "react";

export default function SiteLockLink() {
  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    setLocking(true);
    await fetch("/api/site-auth", { method: "DELETE" });
    window.location.assign("/unlock");
  };

  return (
    <button
      type="button"
      onClick={handleLock}
      disabled={locking}
      style={{
        cursor: "pointer",
        textDecoration: "underline",
        textUnderlineOffset: "0.25em",
      }}
    >
      {locking ? "Locking…" : "Lock site"}
    </button>
  );
}
