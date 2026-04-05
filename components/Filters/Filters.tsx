// ============================================================
// FILE: components/Filters/Filters.tsx
// PURPOSE: Genre and year dropdown filters that update the URL.
//
// "use client" — uses useRouter and useSearchParams (browser APIs)
//
// When user selects a genre/year:
//   1. We build a new URLSearchParams object
//   2. Add/update the relevant param (genre or year)
//   3. Navigate to the new URL → page re-renders with filtered results
//
// The URL becomes: /?genre=28&year=2024
// This makes filters shareable and bookmarkable.
// ============================================================
 
"use client";
 
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import type { Genre } from "@/types/tmdb";
 
interface FiltersProps {
  genres: Genre[];          // All available genres from TMDB (fetched server-side)
  selectedGenre: string;    // Currently active genre ID from URL
  selectedYear: string;     // Currently active year from URL
}
 
// Generates array of years: ["2024", "2023", "2022", ..., "1990"]
const YEARS = Array.from({ length: 35 }, (_, i) => String(2024 - i));
 
// Shared style for both <select> elements — defined once to avoid repetition
const selectStyle: React.CSSProperties = {
  background: "var(--color-surface)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  color: "var(--color-text-primary)",
  padding: "10px 36px 10px 14px",  // Right padding for the arrow icon
  fontSize: "0.875rem",
  fontFamily: "var(--font-body)",
  cursor: "pointer",
  appearance: "none", // Remove default browser dropdown arrow
  // Custom dropdown arrow using an inline SVG as a data URL
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2371717a' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 12px center",
  outline: "none",
  minWidth: 140,
};
 
export default function Filters({ genres, selectedGenre, selectedYear }: FiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
 
  // Generic function to update a single URL param
  // key = "genre" or "year", value = the selected value
  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
      params.delete("query"); // Switching filters clears search query
    } else {
      params.delete(key); // Empty value means "remove this filter"
    }
    params.delete("page"); // Reset to page 1 when filter changes
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }
 
  // Clears ALL filters — navigates back to plain "/"
  function clearAll() {
    startTransition(() => {
      router.push(pathname);
    });
  }
 
  const hasFilters = selectedGenre || selectedYear; // Show "Clear filters" button?
 
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", padding: "16px 0", borderBottom: "1px solid var(--color-border)", marginBottom: 24 }}>
      <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
        Filter
      </span>
 
      {/* Genre dropdown */}
      <select
        id="genre-filter"
        aria-label="Filter by genre"
        value={selectedGenre}                            // Controlled — shows current URL value
        onChange={(e) => updateParam("genre", e.target.value)}
        style={selectStyle}
      >
        <option value="">All Genres</option>
        {genres.map((g) => (
          <option key={g.id} value={String(g.id)}>      {/* value = the ID number */}
            {g.name}                                      {/* display = human name */}
          </option>
        ))}
      </select>
 
      {/* Year dropdown */}
      <select
        id="year-filter"
        aria-label="Filter by year"
        value={selectedYear}
        onChange={(e) => updateParam("year", e.target.value)}
        style={selectStyle}
      >
        <option value="">All Years</option>
        {YEARS.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
 
      {/* Only show "Clear filters" button if at least one filter is active */}
      {hasFilters && (
        <button
          onClick={clearAll}
          style={{ background: "none", border: "1px solid var(--color-border)", color: "var(--color-text-secondary)", padding: "10px 16px", borderRadius: "var(--radius-md)", fontSize: "0.875rem", cursor: "pointer", fontFamily: "var(--font-body)" }}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
