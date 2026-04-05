import type { Movie, MovieDetail, PaginatedResponse, Genre, Credits } from "@/types/tmdb";

const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL ?? "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

if (typeof window === "undefined" && !API_KEY) {
  throw new Error(
    "TMDB_API_KEY is required. Add it to your server environment or .env.local as TMDB_API_KEY."
  );
}

export const IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getPosterUrl(path: string | null, size: "w342" | "w500" | "w780" | "original" = "w500"): string {
  if (!path) return "/placeholder-movie.svg";
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: "w780" | "w1280" | "original" = "w1280"): string {
  if (!path) return "/placeholder-backdrop.svg";
  return `${IMAGE_BASE}/${size}${path}`;
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {},
  cacheOptions?: RequestInit["cache"] | { next: { revalidate: number } }
): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY ?? "");
  
  Object.entries(params).forEach(([key, val]) => {
    if (val) url.searchParams.set(key, val);
  });

  const fetchOptions: RequestInit =
    typeof cacheOptions === "object" && "next" in cacheOptions
      ? { next: (cacheOptions as { next: { revalidate: number } }).next }
      : { cache: (cacheOptions as RequestInit["cache"]) ?? "force-cache" };

  const res = await fetch(url.toString(), fetchOptions);

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText} for ${endpoint}`);
  }

  return res.json() as Promise<T>;
}

export async function getDiscoverMovies(
  page = 1,
  genreId?: string,
  year?: string
): Promise<PaginatedResponse<Movie>> {
  return tmdbFetch<PaginatedResponse<Movie>>(
    "/discover/movie",
    {
      page: String(page),
      sort_by: "popularity.desc",
      ...(genreId ? { with_genres: genreId } : {}),
      ...(year ? { primary_release_year: year } : {}),
    },
    { next: { revalidate: 600 } }
  );
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<PaginatedResponse<Movie>> {
  return tmdbFetch<PaginatedResponse<Movie>>(
    "/search/movie",
    { query, page: String(page) },
    "no-store"
  );
}

export async function getMovieDetail(id: number): Promise<MovieDetail> {
  return tmdbFetch<MovieDetail>(
    `/movie/${id}`,
    {},
    { next: { revalidate: 3600 } }
  );
}

export async function getMovieCredits(id: number): Promise<Credits> {
  return tmdbFetch<Credits>(
    `/movie/${id}/credits`,
    {},
    { next: { revalidate: 3600 } }
  );
}

export async function getGenres(): Promise<Genre[]> {
  const data = await tmdbFetch<{ genres: Genre[] }>(
    "/genre/movie/list",
    {},
    "force-cache"
  );
  return data.genres;
}