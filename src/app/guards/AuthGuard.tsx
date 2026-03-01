import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/store/auth.store";

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * AuthGuard component to protect routes that require authentication
 * Redirects unauthenticated users to /login
 * Redirects authenticated users from /login to /dashboard
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const currentPath = window.location.pathname;

  useEffect(() => {
    // Redirect unauthenticated users from protected routes to login
    if (!isAuthenticated && currentPath !== "/login") {
      router.navigate({ to: "/login" });
    }

    // Redirect authenticated users from login to dashboard
    if (isAuthenticated && currentPath === "/login") {
      router.navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, currentPath, router]);

  return <>{children}</>;
}
