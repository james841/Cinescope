import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieDetail, getMovieCredits, getBackdropUrl, getPosterUrl } from "@/lib/tmdb";
import { formatRating, formatYear, formatRuntime, formatCurrency } from "@/lib/utils";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { SkeletonDetailHeader, SkeletonDetailContent, SkeletonCast } from "@/components/SkeletonCard/SkeletonDetail";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const p = await params;
    const movie = await getMovieDetail(Number(p.id));
    return {
      title: movie.title,
      description: movie.overview || `Details for ${movie.title}`,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [{ url: getBackdropUrl(movie.backdrop_path, "w780"), width: 780 }]
          : [],
      },
    };
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function MovieDetailPage({ params }: Props) {
  const p = await params;

  const id = Number(p.id);

  if (isNaN(id)) notFound();

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-bg)" }}>
      <Suspense fallback={<MovieDetailBackdropSkeleton />}>
        <MovieDetailContent movieId={id} />
      </Suspense>
    </div>
  );
}

function MovieDetailBackdropSkeleton() {
  return (
    <div style={{ minHeight: "100dvh", background: "linear-gradient(to bottom, rgba(24,24,27,0.9) 0%, rgba(9,9,11,0.95) 50%, #09090b 100%)" }} />
  );
}

async function MovieDetailContent({ movieId }: { movieId: number }) {
  let movie, credits;
  try {
    [movie, credits] = await Promise.all([
      getMovieDetail(movieId),
      getMovieCredits(movieId),
    ]);
  } catch {
    notFound();
  }

  const topCast = credits.cast.slice(0, 8);

  return (
    <>
      {movie.backdrop_path && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <Image
            src={getBackdropUrl(movie.backdrop_path, "w1280")}
            alt=""
            fill
            style={{ objectFit: "cover", opacity: 0.12 }}
            priority
            aria-hidden="true"
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(9,9,11,0.6) 0%, rgba(9,9,11,0.9) 40%, #09090b 80%)",
            }}
          />
        </div>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "24px 24px 80px",
        }}
      >
        <Suspense fallback={<SkeletonDetailHeader />}>
          <MovieDetailHeader movie={movie} />
        </Suspense>

        <Suspense fallback={<SkeletonDetailContent />}>
          <MovieDetailMain movie={movie} />
        </Suspense>

        {topCast.length > 0 && (
          <Suspense fallback={<SkeletonCast />}>
            <MovieDetailCast cast={topCast} />
          </Suspense>
        )}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: movie.title },
          ]}
        />

        <div style={{ marginTop: 64 }}>
          <Link
            href="/"
            style={{
              color: "var(--color-text-secondary)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: "0.9rem",
            }}
          >
            ← Back to all movies
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

async function MovieDetailHeader({ movie }: { movie: Awaited<ReturnType<typeof getMovieDetail>> }) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
        {movie.genres.map((g) => (
          <span
            key={g.id}
            style={{
              background: "var(--color-accent-dim)",
              color: "var(--color-accent)",
              padding: "4px 12px",
              borderRadius: "99px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {g.name}
          </span>
        ))}
      </div>

      <h1
        className="font-display"
        style={{
          fontSize: "clamp(2rem, 5vw, 4rem)",
          lineHeight: 1.05,
          marginBottom: 8,
        }}
      >
        {movie.title}
      </h1>

      {movie.tagline && (
        <p style={{ color: "var(--color-accent)", fontStyle: "italic", marginBottom: 20, fontSize: "1.05rem" }}>
          &ldquo;{movie.tagline}&rdquo;
        </p>
      )}
    </>
  );
}

async function MovieDetailMain({ movie }: { movie: Awaited<ReturnType<typeof getMovieDetail>> }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "clamp(180px, 25%, 280px) 1fr",
        gap: "48px",
        marginTop: 40,
        alignItems: "start",
      }}
      className="detail-grid"
    >
      <div
        style={{
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          boxShadow: "0 32px 64px rgba(0,0,0,0.6)",
          aspectRatio: "2/3",
          position: "relative",
        }}
      >
        <Image
          src={getPosterUrl(movie.poster_path, "w500")}
          alt={`${movie.title} poster`}
          fill
          style={{ objectFit: "cover" }}
          priority
          sizes="(max-width: 768px) 180px, 280px"
        />
      </div>

      <div>
        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            marginBottom: 24,
            color: "var(--color-text-secondary)",
            fontSize: "0.9rem",
          }}
        >
          <span>{formatYear(movie.release_date)}</span>
          <span>{formatRuntime(movie.runtime)}</span>
          <span style={{ color: "var(--color-accent)", fontWeight: 700 }}>
            ★ {formatRating(movie.vote_average)}
          </span>
          <span>{movie.vote_count.toLocaleString()} votes</span>
        </div>

        <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: 32, maxWidth: 620 }}>
          {movie.overview || "No overview available."}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 16,
            marginBottom: 40,
          }}
        >
          {[
            { label: "Status", value: movie.status },
            { label: "Budget", value: formatCurrency(movie.budget) },
            { label: "Revenue", value: formatCurrency(movie.revenue) },
            { label: "Language", value: movie.original_language.toUpperCase() },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                padding: "16px",
              }}
            >
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                {label}
              </p>
              <p style={{ fontWeight: 600, color: "var(--color-text-primary)" }}>{value}</p>
            </div>
          ))}
        </div>

        {movie.imdb_id && (
          <a
            href={`https://www.imdb.com/title/${movie.imdb_id}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#f5c518",
              color: "#000",
              padding: "10px 20px",
              borderRadius: "var(--radius-md)",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            View on IMDb ↗
          </a>
        )}
      </div>
    </div>
  );
}

async function MovieDetailCast({ cast }: { cast: Awaited<ReturnType<typeof getMovieCredits>>['cast'] }) {
  return (
    <section style={{ marginTop: 64 }}>
      <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: 24 }}>
        Top Cast
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
          gap: 16,
        }}
      >
        {cast.map((person) => (
          <div key={person.id} style={{ textAlign: "center" }}>
            <div
              style={{
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                aspectRatio: "2/3",
                position: "relative",
                marginBottom: 8,
                background: "var(--color-surface)",
              }}
            >
              {person.profile_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                  alt={person.name}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="120px"
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                  }}
                >
                  👤
                </div>
              )}
            </div>
            <p style={{ fontWeight: 600, fontSize: "0.8rem", color: "var(--color-text-primary)" }}>
              {person.name}
            </p>
            <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>
              {person.character}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}