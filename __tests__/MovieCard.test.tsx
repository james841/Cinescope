// ============================================================
// FILE: __tests__/MovieCard.test.tsx
// PURPOSE: Unit tests for the MovieCard component.
//
// We use Vitest as the test runner and React Testing Library (RTL)
// for rendering and querying components.
//
// RTL philosophy: test what the USER sees/interacts with,
// not implementation details (no testing internal state).
//
// Each "it(...)" block is one test case.
// "describe(...)" groups related tests together.
// ============================================================

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import type { Movie } from "@/types/tmdb";
import MovieCard from "@/components/MovieCard/MovieCard";

// ── Mocks ───────────────────────────────────────────────────
// next/image and next/link use Next.js internals that don't work in test environment.
// We "mock" them — replace with simple versions that work in tests.
// vi.mock() intercepts the import and returns our simplified version instead.

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; priority?: boolean }) => {
    // Renders a plain <img> tag — same accessible attributes, no Next.js magic
    return <img {...props} />;
  },
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    // Renders a plain <a> tag — same href and children
    <a href={href} {...rest}>{children}</a>
  ),
}));

// ── Test Data ───────────────────────────────────────────────
// A realistic fake movie object — same shape as real TMDB data
const mockMovie: Movie = {
  id: 550,
  title: "Fight Club",
  overview: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
  poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
  backdrop_path: "/hZkgoQYus5vegHoetLkCJzVE9pA.jpg",
  release_date: "1999-10-15",
  vote_average: 8.4,
  vote_count: 26280,
  genre_ids: [18],
  popularity: 61.4,
  adult: false,
  original_language: "en",
  original_title: "Fight Club",
};

// ── Test Suite ──────────────────────────────────────────────
describe("MovieCard", () => {
  // render() mounts the component in a virtual DOM (jsdom)
  // screen.getByText() queries for elements by their text content

  it("renders the movie title", () => {
    render(<MovieCard movie={mockMovie} />);
    // getByText throws if nothing found (test fails)
    expect(screen.getByText("Fight Club")).toBeInTheDocument();
  });

  it("renders the release year", () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText("1999")).toBeInTheDocument(); // formatYear extracts "1999" from "1999-10-15"
  });

  it("renders the vote count", () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText(/26,280 votes/i)).toBeInTheDocument(); // /regex/i = case-insensitive
  });

  it("renders a rating badge with correct percentage", () => {
    render(<MovieCard movie={mockMovie} />);
    // 8.4 * 10 = 84 → formatRating returns "84%"
    // getByLabelText finds elements by aria-label attribute
    expect(screen.getByLabelText(/Rating: 84%/i)).toBeInTheDocument();
  });

  it("links to the correct movie detail page", () => {
    render(<MovieCard movie={mockMovie} />);
    // getByRole finds elements by their ARIA role — <a> has role "link"
    const link = screen.getByRole("link", { name: /View details for Fight Club/i });
    expect(link).toHaveAttribute("href", "/movies/550"); // id 550 in URL
  });

  it("renders the poster image with alt text", () => {
    render(<MovieCard movie={mockMovie} />);
    const img = screen.getByAltText("Fight Club poster");
    expect(img).toBeInTheDocument();
  });

  it("truncates a long overview", () => {
    const longOverview = "A".repeat(200); // 200 character string
    render(<MovieCard movie={{ ...mockMovie, overview: longOverview }} />);
    // truncate(200 chars, 120) should end with "…"
    const overview = screen.getByText(/A+…/);
    expect(overview).toBeInTheDocument();
  });

  it("shows fallback text when overview is empty", () => {
    render(<MovieCard movie={{ ...mockMovie, overview: "" }} />);
    expect(screen.getByText("No overview available.")).toBeInTheDocument();
  });

  it("renders placeholder image src when poster_path is null", () => {
    render(<MovieCard movie={{ ...mockMovie, poster_path: null }} />);
    const img = screen.getByAltText("Fight Club poster");
    // getPosterUrl(null) returns "/placeholder-movie.svg"
    expect(img).toHaveAttribute("src", "/placeholder-movie.svg");
  });
});