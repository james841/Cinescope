// ============================================================
// FILE: components/Pagination/Pagination.tsx
// PURPOSE: Page navigation with smart page number display.
//
// "use client" — needs useRouter to navigate on click.
//
// Smart page number logic (buildPageNumbers function):
//   Page 5 of 20 shows: [1] [...] [4] [5] [6] [...] [20]
//   Page 1 of 20 shows: [1] [2] [3] [...] [20]
//
// Why pagination over infinite scroll:
//   - URL reflects page: /?page=3 is shareable/bookmarkable
//   - Better performance: old DOM nodes are removed on navigation
//   - Required by assessment for URL state
// ============================================================
 
"use client";
 
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";
 
interface PaginationProps {
  currentPage: number;  // Which page we're on (from URL)
  totalPages: number;   // Total pages available (capped at 500 by TMDB)
}
 
export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition(); // isPending = navigation in progress
 
  function goTo(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) {
      params.delete("page"); // Page 1 = clean URL (no ?page=1 needed)
    } else {
      params.set("page", String(page));
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll back to top
    });
  }
 
  const pages = buildPageNumbers(currentPage, totalPages);
 
  return (
    <nav
      aria-label="Pagination"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        marginTop: 48,
        opacity: isPending ? 0.6 : 1, // Dim while navigating to signal loading
        transition: "opacity 0.2s",
      }}
    >
      {/* Previous page button */}
      <button onClick={() => goTo(currentPage - 1)} disabled={currentPage <= 1 || isPending} aria-label="Previous page"
        style={{ /* ...button styles */ minWidth: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", fontWeight: 500, border: "1px solid var(--color-border)", cursor: currentPage <= 1 ? "not-allowed" : "pointer", background: "var(--color-surface)", color: currentPage <= 1 ? "var(--color-text-muted)" : "var(--color-text-primary)", fontFamily: "var(--font-body)" }}>
        ←
      </button>
 
      {/* Page number buttons and ellipses */}
      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span key={`ellipsis-${i}`} style={{ color: "var(--color-text-muted)", padding: "0 4px" }} aria-hidden>…</span>
        ) : (
          <button
            key={p}
            onClick={() => goTo(Number(p))}
            disabled={isPending}
            aria-label={`Page ${p}`}
            aria-current={p === currentPage ? "page" : undefined} // Accessibility: marks current page
            style={{
              minWidth: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", border: "1px solid var(--color-border)", cursor: "pointer", fontFamily: "var(--font-body)",
              // Highlight the current page in gold
              background: p === currentPage ? "var(--color-accent)" : "var(--color-surface)",
              color: p === currentPage ? "#09090b" : "var(--color-text-primary)",
              borderColor: p === currentPage ? "var(--color-accent)" : "var(--color-border)",
              fontWeight: p === currentPage ? 700 : 500,
            }}
          >
            {p}
          </button>
        )
      )}
 
      {/* Next page button */}
      <button onClick={() => goTo(currentPage + 1)} disabled={currentPage >= totalPages || isPending} aria-label="Next page"
        style={{ minWidth: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", fontWeight: 500, border: "1px solid var(--color-border)", cursor: currentPage >= totalPages ? "not-allowed" : "pointer", background: "var(--color-surface)", color: currentPage >= totalPages ? "var(--color-text-muted)" : "var(--color-text-primary)", fontFamily: "var(--font-body)" }}>
        →
      </button>
    </nav>
  );
}
 
// Builds the array of page numbers to display
// Returns numbers AND "ellipsis" strings for the "..." separators
function buildPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1); // Show all if ≤7 pages
 
  const pages: (number | "ellipsis")[] = [1]; // Always show page 1
 
  if (current > 3) pages.push("ellipsis"); // Gap between 1 and window start
 
  // "Window" of pages around the current page: [current-1, current, current+1]
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
 
  if (current < total - 2) pages.push("ellipsis"); // Gap between window end and last
 
  pages.push(total); // Always show last page
  return pages;
}