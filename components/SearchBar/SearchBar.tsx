"use client";
 
import { useCallback, useState, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { debounce } from "@/lib/utils"; // Our custom debounce utility
 
interface SearchBarProps {
  initialValue?: string; // Pre-fills input from current URL (e.g. if page is /?query=batman)
}
 
export default function SearchBar({ initialValue = "" }: SearchBarProps) {
  const router = useRouter();           // For programmatic navigation
  const pathname = usePathname();       // Current path (e.g. "/")
  const searchParams = useSearchParams(); // Current URL params object
  const [, startTransition] = useTransition(); // Marks navigation as non-urgent
  const [value, setValue] = useState(initialValue); // Local state for the input value
 
  // useCallback memoizes the debounced function so it doesn't get recreated on every render
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedNavigate = useCallback(
    debounce((query: string) => {
      const params = new URLSearchParams(searchParams.toString()); // Clone current params
      if (query) {
        params.set("query", query);   // Add/update the query param
        params.delete("genre");       // Clear genre filter when searching
        params.delete("year");        // Clear year filter when searching
      } else {
        params.delete("query");       // Remove query param when input is cleared
      }
      params.delete("page");          // Always reset to page 1 on new search
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`); // Navigate with new URL
      });
    }, 350), // 350ms debounce — slightly above the required 300ms
    [searchParams, pathname, router]
  );
 
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);              // Update local state immediately (responsive feel)
    debouncedNavigate(e.target.value);    // Schedule URL update (debounced)
  }
 
  function handleClear() {
    setValue("");           // Clear local input
    debouncedNavigate(""); // Update URL to remove query param
  }
 
  return (
    <div role="search" style={{ position: "relative", width: "min(560px, 100%)", margin: "0 auto" }}>
      {/* Hidden label for screen readers — "sr-only" class hides it visually */}
      <label htmlFor="movie-search" className="sr-only">Search movies</label>
 
      {/* Search icon (emoji, purely decorative) */}
      <span aria-hidden="true" style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", fontSize: "1.1rem", pointerEvents: "none" }}>
        🔍
      </span>
 
      <input
        id="movie-search"
        type="search"               // type="search" adds browser clear button (we override with our own)
        value={value}               // Controlled input — synced to local state
        onChange={handleChange}
        placeholder="Search movies…"
        autoComplete="off"          // Don't show browser autocomplete dropdown
        style={{
          width: "100%",
          padding: "14px 48px 14px 52px", // Padding-left makes room for the search icon
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          color: "var(--color-text-primary)",
          fontSize: "1rem",
          fontFamily: "var(--font-body)",
          outline: "none",
          transition: "border-color 0.2s, box-shadow 0.2s",
        }}
        // Focus/blur handlers add visual feedback when input is active
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--color-accent)";
          e.currentTarget.style.boxShadow = "0 0 0 3px var(--color-accent-dim)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--color-border)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
 
      {/* Clear button — only visible when there's text in the input */}
      {value && (
        <button
          onClick={handleClear}
          aria-label="Clear search" // Screen reader label
          style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--color-text-muted)", cursor: "pointer", fontSize: "1.1rem", padding: 4, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          ✕
        </button>
      )}
 
      {/* Injects the .sr-only style (screen reader only) */}
      <style>{`.sr-only { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0; }`}</style>
    </div>
  );
}