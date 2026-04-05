// ============================================================
// FILE: components/MovieCard/MovieCard.tsx
// PURPOSE: A single movie card shown in the listing grid.
//
// SERVER COMPONENT — no interactivity needed.
// Receives one movie object as a prop and renders:
//   - Poster image (next/image for optimization)
//   - Rating badge (color-coded: green/yellow/red)
//   - Title, year, vote count, truncated overview
// ============================================================
 
import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/types/tmdb";
import { formatRating, formatYear, truncate } from "@/lib/utils";
import { getPosterUrl } from "@/lib/tmdb";
 
interface MovieCardProps {
  movie: Movie;
  priority?: boolean; // true for first 4 cards — preloads their images (better LCP)
}
 
export default function MovieCard({ movie, priority = false }: MovieCardProps) {
  const rating = movie.vote_average;
 
  // Color-code the rating badge:
  //   ≥7.0 → green (good)
  //   ≥5.0 → yellow (average)
  //   <5.0 → red (poor)
  const ratingColor =
    rating >= 7 ? "#22c55e" : rating >= 5 ? "#e8c547" : "#ef4444";

  return (
    
    <Link
      href={`/movies/${movie.id}`}
      style={{ textDecoration: "none", display: "block" }}
      aria-label={`View details for ${movie.title}`} // Screen reader text
    >
      {/* <article> is semantic HTML for a self-contained piece of content */}
      <article
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          transition: "transform 0.25s var(--ease-out), border-color 0.25s, box-shadow 0.25s",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Poster Image Container */}
        <div style={{ position: "relative", aspectRatio: "2/3", background: "var(--color-surface-raised)", overflow: "hidden" }}>
          <Image
            src={getPosterUrl(movie.poster_path, "w342")} // 342px = good for grid cards
            alt={`${movie.title} poster`}
            fill       // Fills the parent container
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            // ^ Tells browser: at 640px screen width, this image is 50% of viewport width, etc.
            // This lets browser download the correctly-sized image (not a huge original)
            style={{ objectFit: "cover" }}
            priority={priority} // Only true for first 4 cards — preloads them
          />
 
          {/* Rating Badge — overlaid on top-right of poster */}
          <div
            aria-label={`Rating: ${formatRating(rating)}`}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              background: "rgba(9,9,11,0.85)", // Semi-transparent dark background
              backdropFilter: "blur(6px)",
              border: `1px solid ${ratingColor}40`, // Color border at 25% opacity
              borderRadius: "var(--radius-sm)",
              padding: "4px 8px",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: ratingColor, // Green/yellow/red based on score
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            ★ {formatRating(rating)}
          </div>
        </div>
 
        {/* Card Info Section */}
        <div style={{ padding: "14px 16px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h2 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 4, lineHeight: 1.3 }}>
            {movie.title}
          </h2>
 
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
            <span>{formatYear(movie.release_date)}</span>
            <span aria-hidden>·</span>       {/* Decorative separator — hidden from screen readers */}
            <span>{movie.vote_count.toLocaleString()} votes</span>
          </div>
 
          {/* Truncated overview — max 120 chars to keep cards consistent height */}
          <p
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "0.8rem",
              lineHeight: 1.5,
              flex: 1,
              // CSS line clamping — limits to 3 lines with "..." at the end
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical" as const,
              overflow: "hidden",
            }}
          >
            {truncate(movie.overview, 120) || "No overview available."}
          </p>
        </div>
      </article>
    </Link>
  );
}
 