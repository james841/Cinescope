// ============================================================
// FILE: components/EmptyState/EmptyState.tsx
// PURPOSE: UI shown when search/filter returns zero results.
//
// Assessment requires a "dedicated empty-state UI".
// This is a friendly, actionable message — not just "No results".
// The "Browse all movies" link resets all filters to show everything.
//
// aria-live="polite" tells screen readers to announce this message
// when it appears (without interrupting what they're reading).
// ============================================================
 
import Link from "next/link";
 
export default function EmptyState() {
  return (
    <div
      role="status"          // Semantic role for dynamic content
      aria-live="polite"     // Screen reader announces this when it appears
      style={{
        textAlign: "center",
        padding: "80px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span style={{ fontSize: "4rem", lineHeight: 1 }} role="img" aria-label="Empty film reel">
        🎞️
      </span>
      <h2 className="font-display" style={{ fontSize: "2rem", color: "var(--color-text-primary)" }}>
        No results found
      </h2>
      <p style={{ color: "var(--color-text-secondary)", maxWidth: 360 }}>
        Try adjusting your search terms or filters. We&apos;ll find the right movie for you.
      </p>
      {/* Actionable CTA — resets to home with no filters */}
      <Link
        href="/"
        style={{ marginTop: 8, background: "var(--color-accent)", color: "#09090b", padding: "10px 24px", borderRadius: "var(--radius-md)", fontWeight: 600, textDecoration: "none", fontSize: "0.9rem" }}
      >
        Browse all movies
      </Link>
    </div>
  );
}
 