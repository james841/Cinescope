export function formatRating(rating: number): string {
  return `${Math.round(rating * 10)}%`;
}

export function formatYear(dateStr: string): string {
  if (!dateStr) return "N/A";
  return dateStr.slice(0, 4);
}


export function formatRuntime(minutes: number | null): string {
  if (!minutes) return "N/A";
  const h = Math.floor(minutes / 60); 
  const m = minutes % 60;

  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}


export function formatCurrency(amount: number): string {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,  
  }).format(amount);
}


export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;  // Already short enough, no change
  return str.slice(0, maxLength).trimEnd() + "…";
}

export function buildQueryString(params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    // Only add the param if it exists AND is not just whitespace
    if (val && val.trim() !== "") sp.set(key, val.trim());
  });
  const str = sp.toString();
  return str ? `?${str}` : "";  
}

export function debounce<T extends (...args: Parameters<T>) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>; 
  return (...args: Parameters<T>) => {
    clearTimeout(timer);                      
    timer = setTimeout(() => fn(...args), delay); 
  };
}