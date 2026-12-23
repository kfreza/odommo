"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { isAxiosError } from "axios";

// Holds the data loaded from the Express API
export const QueryProvider = ({ children }: { children: ReactNode }) => {
  // Created in state, so every visitor gets their own client
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            // A 4xx answer will not change by asking again; retry network and server errors twice
            retry: (failureCount, error) => {
              const status = isAxiosError(error) ? error.response?.status : undefined;
              return !(status && status < 500) && failureCount < 2;
            },
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
