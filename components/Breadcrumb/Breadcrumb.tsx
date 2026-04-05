// ============================================================
// FILE: components/Breadcrumb/Breadcrumb.tsx
// PURPOSE: "Home / Movie Title" navigation trail on detail pages.
//
// Assessment requires breadcrumb navigation back to listing.
// Uses semantic <nav> and <ol> (ordered list) as recommended by
// WAI-ARIA breadcrumb pattern for accessibility.
// aria-current="page" marks the current (last) item.
// ============================================================
 
import Link from "next/link";
 
interface BreadcrumbItem {
  label: string;  // Display text
  href?: string;  // Optional link — last item has no href (it's the current page)
}
 
interface BreadcrumbProps {
  items: BreadcrumbItem[];
}
 
export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol style={{ display: "flex", alignItems: "center", gap: 8, listStyle: "none", flexWrap: "wrap" }}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {/* "/" separator between breadcrumb items (hidden from screen readers) */}
              {index > 0 && <span aria-hidden="true" style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>/</span>}
 
              {/* If it has an href AND it's not the last item → render as a link */}
              {item.href && !isLast ? (
                <Link href={item.href} style={{ color: "var(--color-text-secondary)", textDecoration: "none", fontSize: "0.875rem" }}>
                  {item.label}
                </Link>
              ) : (
                // Last item (current page) → render as text, not a link
                <span
                  aria-current={isLast ? "page" : undefined} // Marks current page for screen readers
                  style={{ color: isLast ? "var(--color-text-primary)" : "var(--color-text-secondary)", fontSize: "0.875rem", fontWeight: isLast ? 500 : 400, maxWidth: "30ch", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
 