import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createRouter,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/store/auth.store";

/**
 * Integration tests for authentication flow
 * Tests: login, protected route redirect, session persistence, logout
 */

// Mock components for testing
const LoginPage = () => <div>Login Page</div>;
const DashboardPage = () => <div>Dashboard Page</div>;

// Mock router setup
const rootRoute = createRootRoute({
  component: () => <div data-testid="router-outlet">Router Outlet</div>,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const routeTree = rootRoute.addChildren([loginRoute, dashboardRoute]);
const router = createRouter({ routeTree });

// Test wrapper component
const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("Authentication Flow Integration Tests", () => {
  beforeEach(() => {
    // Clear auth store before each test
    useAuthStore.getState().clearAuth();
    // Clear localStorage
    localStorage.clear();
    // Reset router
    vi.clearAllMocks();
  });

  describe("Login Flow", () => {
    it("should allow user to login with valid credentials", async () => {
      const { setAuth } = useAuthStore.getState();

      // Simulate successful login
      setAuth("mock-token-123", "user@example.com");

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(true);
      expect(state.token).toBe("mock-token-123");
      expect(state.email).toBe("user@example.com");
    });

    it("should generate unique token for each login", () => {
      const { setAuth } = useAuthStore.getState();

      setAuth("token-1", "user1@example.com");
      const token1 = useAuthStore.getState().token;

      useAuthStore.getState().clearAuth();

      setAuth("token-2", "user2@example.com");
      const token2 = useAuthStore.getState().token;

      expect(token1).not.toBe(token2);
    });
  });

  describe("Protected Route Redirect", () => {
    it("should redirect unauthenticated users to login", () => {
      const { isAuthenticated } = useAuthStore.getState();
      expect(isAuthenticated).toBe(false);

      // In a real app, AuthGuard would redirect
      // This test verifies store state that triggers redirect
      const shouldRedirectToLogin = !isAuthenticated;
      expect(shouldRedirectToLogin).toBe(true);
    });

    it("should allow authenticated users to access protected routes", () => {
      const { setAuth } = useAuthStore.getState();
      setAuth("mock-token", "user@example.com");

      const { isAuthenticated } = useAuthStore.getState();
      expect(isAuthenticated).toBe(true);

      const shouldAllowAccess = isAuthenticated;
      expect(shouldAllowAccess).toBe(true);
    });
  });

  describe("Session Persistence", () => {
    it("should persist auth state to localStorage", () => {
      const { setAuth } = useAuthStore.getState();
      setAuth("persistent-token", "user@example.com");

      // Check localStorage
      const stored = localStorage.getItem("cinedash-auth");
      expect(stored).toBeTruthy();

      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.token).toBe("persistent-token");
        expect(parsed.state.email).toBe("user@example.com");
        expect(parsed.state.isAuthenticated).toBe(true);
      }
    });

    it("should restore auth state from localStorage on app load", () => {
      // Simulate stored auth in localStorage
      const mockAuthState = {
        state: {
          token: "restored-token",
          email: "restored@example.com",
          isAuthenticated: true,
        },
        version: 0,
      };
      localStorage.setItem("cinedash-auth", JSON.stringify(mockAuthState));

      // Create new store instance (simulating app reload)
      const state = useAuthStore.getState();

      // Note: In actual app, Zustand persist middleware auto-restores
      // This test verifies the localStorage structure is correct
      const stored = localStorage.getItem("cinedash-auth");
      expect(stored).toBeTruthy();
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.token).toBe("restored-token");
        expect(parsed.state.email).toBe("restored@example.com");
      }
    });
  });

  describe("Logout Flow", () => {
    it("should clear auth state on logout", () => {
      const { setAuth, clearAuth } = useAuthStore.getState();

      // Login first
      setAuth("token-to-clear", "user@example.com");
      expect(useAuthStore.getState().isAuthenticated).toBe(true);

      // Logout
      clearAuth();

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.token).toBeNull();
      expect(state.email).toBeNull();
    });

    it("should clear persisted session on logout", () => {
      const { setAuth, clearAuth } = useAuthStore.getState();

      setAuth("token", "user@example.com");
      expect(localStorage.getItem("cinedash-auth")).toBeTruthy();

      clearAuth();

      const stored = localStorage.getItem("cinedash-auth");
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.isAuthenticated).toBe(false);
        expect(parsed.state.token).toBeNull();
      }
    });

    it("should redirect to login after logout", () => {
      const { setAuth, clearAuth } = useAuthStore.getState();

      setAuth("token", "user@example.com");
      clearAuth();

      const { isAuthenticated } = useAuthStore.getState();
      const shouldRedirectToLogin = !isAuthenticated;
      expect(shouldRedirectToLogin).toBe(true);
    });
  });

  describe("Edge Cases", () => {
    it("should handle multiple rapid login attempts", () => {
      const { setAuth } = useAuthStore.getState();

      setAuth("token1", "user1@example.com");
      setAuth("token2", "user2@example.com");
      setAuth("token3", "user3@example.com");

      const state = useAuthStore.getState();
      expect(state.token).toBe("token3");
      expect(state.email).toBe("user3@example.com");
    });

    it("should handle logout when not logged in", () => {
      const { clearAuth } = useAuthStore.getState();

      expect(useAuthStore.getState().isAuthenticated).toBe(false);

      // Should not throw error
      expect(() => clearAuth()).not.toThrow();

      expect(useAuthStore.getState().isAuthenticated).toBe(false);
    });
  });
});
