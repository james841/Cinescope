import Link from "next/link";
 
export default function Header() {
  return (
    <header
      style={{
        position: "sticky", 
        top: 0,
        zIndex: 50,         
        borderBottom: "1px solid var(--color-border)",
        backdropFilter: "blur(12px)", 
        background: "rgba(9,9,11,0.8)", 
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 24px",
          height: 56,        
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo — clicking goes home */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "baseline", gap: 6 }}>
          <span className="font-display" style={{ fontSize: "1.6rem", color: "var(--color-accent)", lineHeight: 1 }}>
            CineScope
          </span>
          <span style={{ fontSize: "0.7rem", color: "var(--color-text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            powered by TMDB
          </span>
        </Link>
 
        {/* Primary navigation — just "Movies" for now */}
        <nav aria-label="Primary navigation">
          <Link href="/" style={{ color: "var(--color-text-secondary)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500 }}>
            Movies
          </Link>
        </nav>
      </div>
    </header>
  );
}