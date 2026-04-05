"use client"; // This directive makes it a Client Component
 
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
 
export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // useState ensures we create ONE QueryClient per session (not on every render)
  // The arrow function () => new QueryClient(...) is called ONCE when component mounts
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, 
            retry: 1,            
          },
        },
      })
  );
 
 
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}