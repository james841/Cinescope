// ============================================================
// FILE: components/MovieGrid/MovieGrid.tsx
// PURPOSE: Renders the responsive grid of MovieCard components.
//
// SERVER COMPONENT — just maps movies to cards.
// Handles the empty state (when search has no results).
// The staggered animation is achieved by setting animation-delay
// on each card based on its index (0, 40ms, 80ms, ..., max 400ms).
// ============================================================
 
import type { Movie } from "@/types/tmdb";
import MovieCard from "@/components/MovieCard/MovieCard";
import EmptyState from "@/components/EmptyState/EmptyState";
 
interface MovieGridProps {
  movies: Movie[]; // Array of movies to display
}
 
export default function MovieGrid({ movies }: MovieGridProps) {
  // Show empty state if no results (search/filter returned nothing)
  if (movies.length === 0) {
    return <EmptyState />;
  }
 
  return (
    <div
      style={{
        display: "grid",
        // auto-fill: creates as many columns as fit
        // minmax(min(200px, 100%), 1fr): each column is at least 200px, max 1fr
        // Result: 1 col on mobile, 2 on tablet, 3-4 on desktop
        gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 100%), 1fr))",
        gap: 20,
      }}
      aria-label="Movies grid"
    >
      {movies.map((movie, index) => (
        <div
          key={movie.id}
          className="animate-fade-up" // CSS animation from globals.css
          style={{
            // Stagger: each card enters slightly after the previous one
            // Cap at 400ms so late cards don't wait too long
            animationDelay: `${Math.min(index * 40, 400)}ms`,
          }}
        >
          <MovieCard
            movie={movie}
            priority={index < 4} // First 4 cards get priority image loading (better LCP)
          />
        </div>
      ))}
    </div>
  );
}