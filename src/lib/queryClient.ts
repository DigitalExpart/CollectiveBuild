// React Query client configuration for API calls
import { QueryClient } from "@tanstack/react-query";
import { apiRequest } from "./authUtils";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey, signal }) => {
        const url = queryKey[0] as string;
        return apiRequest(url, { signal });
      },
      staleTime: 2 * 60 * 1000, // 2 minutes
      retry: (failureCount, error) => {
        // Don't retry on authentication errors
        if (error?.message?.includes("401")) {
          return false;
        }
        return failureCount < 3;
      },
    },
    mutations: {
      // Remove default mutationFn since each mutation should define its own
      // mutationFn: async ({ url, options }: { url: string; options?: RequestInit }) => {
      //   return apiRequest(url, options);
      // },
      retry: (failureCount, error) => {
        // Don't retry on authentication errors
        if (error?.message?.includes("401")) {
          return false;
        }
        return failureCount < 2;
      },
    },
  },
});

// Clear queries on authentication errors
queryClient.setQueryDefaults(["/api/auth/user"], {
  retry: false, // User endpoint should not retry
});