"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="galaxy-app" style={{ display: "grid", placeItems: "center" }}>
      <div style={{ textAlign: "center", maxWidth: 420, padding: 24 }}>
        <h1 style={{ fontSize: 20, marginBottom: 8 }}>Something went wrong</h1>
        <p style={{ color: "rgba(200,215,255,0.7)", fontSize: 14, marginBottom: 16 }}>
          The galaxy scene failed to load. Try refreshing. If it persists, clear the dev cache with{" "}
          <code style={{ fontSize: 12 }}>rm -rf .next</code>.
        </p>
        <button type="button" className="galaxy-btn galaxy-btn--primary" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
