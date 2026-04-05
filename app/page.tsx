import { Suspense } from "react";      // For wrapping async components
import type { Metadata } from "next";  // TypeScript type for page metadata
import { getDiscoverMovies, searchMovies, getGenres } from "@/lib/tmdb"; // API functions
import type { SearchParams } from "@/types/tmdb"; // URL param types
import MovieGrid from "@/components/MovieGrid/MovieGrid";
import SearchBar from "@/components/SearchBar/SearchBar";
import Filters from "@/components/Filters/Filters";

import Header from "@/components/Header/Header";
import SkeletonGrid from "@/components/SkeletonCard/SkeletonCard";
import Pagination from "@/components/Pagination/Pignation";

// ── Page Metadata ──────────────────────────────────────────
// This sets the <title> and <meta description> for the home page
// It overrides the "default" title set in layout.tsx
export const metadata: Metadata = {
  title: "CineScope — Discover Movies",
  description: "Browse and search thousands of movies powered by TMDB.",
};

interface PageProps {
  searchParams: SearchParams;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  
  const query = params.query ?? "";
  const genre = params.genre ?? "";
  const year = params.year ?? "";
  const page = Number(params.page ?? "1");

  const [moviesData, genres] = await Promise.all([
    query
      ? searchMovies(query, page)
      : getDiscoverMovies(page, genre, year),
    getGenres(),
  ]);

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)" }}>
      <Header />

      <section
        style={{
          padding: "64px 24px 48px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,197,71,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <h1
          className="font-display"
          style={{
            fontSize: "clamp(3rem, 8vw, 6rem)",
            color: "var(--color-text-primary)",
            lineHeight: 1,
            marginBottom: 12,
          }}
        >
          Discover{" "}
          <span style={{ color: "var(--color-accent)" }}>Cinema</span>
        </h1>

        <p style={{ color: "var(--color-text-secondary)", fontSize: "1.1rem", marginBottom: 32 }}>
          {moviesData.total_results.toLocaleString()} movies at your fingertips
        </p>

        <SearchBar initialValue={query} />
      </section>

      <section style={{ padding: "0 24px 24px", maxWidth: 1400, margin: "0 auto" }}>
        <Filters genres={genres} selectedGenre={genre} selectedYear={year} />
      </section>

      <main
        id="main-content"
        style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px 80px" }}
      >
        <Suspense fallback={<SkeletonGrid />}>
          <MovieGrid movies={moviesData.results} />
        </Suspense>

        {moviesData.total_pages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={Math.min(moviesData.total_pages, 500)}
          />
        )}
      </main>
    </div>
  );
}