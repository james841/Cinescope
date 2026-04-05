// ============================================================
// FILE: app/layout.tsx
// PURPOSE: The ROOT LAYOUT — wraps every single page in the app.
// This file runs on EVERY route. Think of it as the HTML shell.
// It sets up:
//   1. Google Fonts (loaded via next/font for performance)
//   2. Global metadata (site title, description)
//   3. The QueryProvider (TanStack Query context for client components)
// Next.js requires this file — it must export a default function
// that accepts a "children" prop and returns JSX with <html> and <body>.
// ============================================================

import type { Metadata } from "next"; // TypeScript type for the metadata export
import { Bebas_Neue, Inter } from "next/font/google"; // Font loader — no layout shift
import "./globals.css"; // Global CSS — only imported here, applies everywhere
import QueryProvider from "@/components/QueryProvider/QueryProvider"; // TanStack Query wrapper

// ── Font Configuration ─────────────────────────────────────
// next/font/google downloads fonts at BUILD TIME (not in the browser).
// This avoids a separate HTTP request for fonts, which improves performance.
// Each font is assigned a CSS variable so we can use it in globals.css.

// Bebas Neue = our DISPLAY font (headings, logo, hero text)
// It's a bold, cinematic all-caps typeface — perfect for a movie app
const bebasNeue = Bebas_Neue({
  weight: "400",          // Bebas Neue only has one weight
  subsets: ["latin"],     // Only load Latin characters (smaller file size)
  variable: "--font-display", // CSS variable name we use in globals.css
  display: "swap",        // Show fallback font first, swap when loaded (no FOIT)
});

// Inter = our BODY font (paragraphs, labels, UI text)
// Clean, readable sans-serif — industry standard for web UIs
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",  // CSS variable name
  display: "swap",
});

// ── Site-Wide Metadata ─────────────────────────────────────
// This is the DEFAULT metadata. Individual pages can OVERRIDE the title
// using the template: "%s | CineScope" → e.g. "Fight Club | CineScope"
export const metadata: Metadata = {
  title: {
    default: "CineScope — Discover Movies", // Used when a page has no title
    template: "%s | CineScope",             // %s = the page's title
  },
  description: "Discover, search, and explore thousands of movies. Powered by TMDB.",
  openGraph: {
    siteName: "CineScope", // Shown when URL is shared on social media
    type: "website",
  },
};

// ── Root Layout Component ──────────────────────────────────
// children = whatever page/component is currently being rendered
// e.g. if user is on /movies/550, children = the detail page component
export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // TypeScript type for "any valid JSX"
}) {
  return (
    // Attach both font CSS variables to the <html> element
    // This makes them available via var(--font-display) anywhere in the app
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body suppressHydrationWarning>
        {/*
          QueryProvider wraps everything so TanStack Query works in any
          client component. It must be here (not in a page) so it persists
          across navigations without resetting.
        */}
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}