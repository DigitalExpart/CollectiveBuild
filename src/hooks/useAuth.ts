// React hook for authentication state management
import { useQuery } from "@tanstack/react-query";
import type { User } from "../../shared/schema";

interface AuthState {
  user: User | undefined;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export function useAuth(): AuthState {
  const { data: user, isLoading, error } = useQuery<User | null>({
    queryKey: ["/api/auth/user"],
    queryFn: async () => {
      const response = await fetch("/api/auth/user", {
        credentials: "include", // Important for session cookies
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          // User is not authenticated, return null
          return null;
        }
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      
      return response.json();
    },
    retry: false, // Don't retry auth requests
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
  });

  return {
    user: user || undefined,
    isLoading,
    isAuthenticated: !!user && !error?.message?.includes("401"),
  };
}