"use client";

import { ReactNode } from "react";
import { HydrationBoundary, QueryClientProvider, DehydratedState } from "@tanstack/react-query";
import { getQueryClient } from "./get-query-client";

export function ReactQueryProvider({
  children,
  dehydratedState,
}: {
  children: ReactNode;
  dehydratedState?: DehydratedState | null;
}) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        {children}
      </HydrationBoundary>
    </QueryClientProvider>
  );
}
