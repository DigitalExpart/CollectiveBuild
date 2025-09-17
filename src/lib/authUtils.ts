// Utility functions for handling authentication errors
export function isUnauthorizedError(error: Error): boolean {
  return /^401: .*Unauthorized/.test(error.message);
}

// API request helper with authentication error handling
export async function apiRequest<T = any>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    credentials: "include", // Include session cookies
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorMessage = `${response.status}: ${response.statusText}`;
    
    if (response.status === 401) {
      // Handle unauthorized errors consistently
      throw new Error(`401: Unauthorized`);
    }
    
    // Try to get error details from response body
    try {
      const errorData = await response.json();
      if (errorData.message) {
        throw new Error(`${response.status}: ${errorData.message}`);
      }
    } catch {
      // Fallback to generic error message
    }
    
    throw new Error(errorMessage);
  }

  // Handle empty responses
  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    return {} as T;
  }

  return response.json();
}

// Navigation helpers for authentication
export const redirectToLogin = () => {
  window.location.href = "/api/login";
};

export const redirectToLogout = () => {
  window.location.href = "/api/logout";
};