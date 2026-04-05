export function SkeletonDetailHeader() {
  return (
    <div style={{ marginBottom: 40 }}>
      {/* Breadcrumb skeleton */}
      <div className="skeleton" style={{ height: 20, width: "200px", marginBottom: 24, borderRadius: "var(--radius-sm)" }} />
      
      {/* Genre badges skeleton */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 24, width: 80, borderRadius: 99 }} />
        ))}
      </div>

      {/* Title skeleton */}
      <div className="skeleton" style={{ height: 40, width: "70%", marginBottom: 12, borderRadius: "var(--radius-sm)" }} />
      
      {/* Tagline skeleton */}
      <div className="skeleton" style={{ height: 20, width: "50%", borderRadius: "var(--radius-sm)" }} />
    </div>
  );
}

export function SkeletonDetailContent() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "clamp(180px, 25%, 280px) 1fr", gap: "48px", marginTop: 40 }}>
      {/* Poster skeleton */}
      <div className="skeleton" style={{ aspectRatio: "2/3", borderRadius: "var(--radius-lg)" }} />
      
      {/* Info column skeleton */}
      <div>
        {/* Metadata row */}
        <div style={{ display: "flex", gap: 24, marginBottom: 24, flexWrap: "wrap" }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 16, width: 100, borderRadius: "var(--radius-sm)" }} />
          ))}
        </div>

        {/* Overview section */}
        <div style={{ marginBottom: 32 }}>
          <div className="skeleton" style={{ height: 16, width: "100%", marginBottom: 8, borderRadius: "var(--radius-sm)" }} />
          <div className="skeleton" style={{ height: 16, width: "95%", marginBottom: 8, borderRadius: "var(--radius-sm)" }} />
          <div className="skeleton" style={{ height: 16, width: "90%", borderRadius: "var(--radius-sm)" }} />
        </div>

        {/* More metadata */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="skeleton" style={{ height: 12, width: 60, marginBottom: 8, borderRadius: "var(--radius-sm)" }} />
              <div className="skeleton" style={{ height: 20, width: "80%", borderRadius: "var(--radius-sm)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonCast() {
  return (
    <div style={{ marginTop: 48 }}>
      <div className="skeleton" style={{ height: 28, width: 100, marginBottom: 20, borderRadius: "var(--radius-sm)" }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="skeleton" style={{ aspectRatio: "1", marginBottom: 12, borderRadius: "var(--radius-lg)" }} />
            <div className="skeleton" style={{ height: 14, width: "80%", marginBottom: 6, borderRadius: "var(--radius-sm)" }} />
            <div className="skeleton" style={{ height: 12, width: "70%", borderRadius: "var(--radius-sm)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
