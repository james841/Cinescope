
 
function SkeletonCard() {
  return (
    <div aria-hidden="true" style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
      {/* Mimics the poster image aspect ratio */}
      <div className="skeleton" style={{ aspectRatio: "2/3", width: "100%" }} />
      {/* Mimics the text content below the poster */}
      <div style={{ padding: "14px 16px 16px" }}>
        <div className="skeleton" style={{ height: 16, width: "80%", borderRadius: "var(--radius-sm)", marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 12, width: "50%", borderRadius: "var(--radius-sm)", marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 12, width: "100%", borderRadius: "var(--radius-sm)", marginBottom: 4 }} />
        <div className="skeleton" style={{ height: 12, width: "90%", borderRadius: "var(--radius-sm)" }} />
      </div>
    </div>
  );
}
 
export default function SkeletonGrid() {
  return (
    <div
      aria-label="Loading movies…"
      aria-busy="true"   // Signals to screen readers that content is loading
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 100%), 1fr))",
        gap: 20,
      }}
    >
      {/* Render 20 skeleton cards (same as real page size) */}
      {Array.from({ length: 20 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
 