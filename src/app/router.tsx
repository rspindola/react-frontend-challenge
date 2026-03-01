import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  Navigate,
} from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { LoginPage } from "@/pages/login/ui";
import { DashboardPage } from "@/pages/dashboard/ui";
import { WatchlistPage } from "@/pages/watchlist/ui";
import { MovieDetailPage } from "@/pages/movie-detail/ui";
import { ProtectedLayout } from "@/app/layouts";

// Root route component
const RootComponent = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

// Public layout component
const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
};

// Root route
const rootRoute = createRootRoute({
  component: RootComponent,
});

// Index component with redirect logic
const IndexComponent = () => {
  const { isAuthenticated } = useAuthStore();
  return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} />;
};

// Index route (redirect to dashboard or login)
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: IndexComponent,
});

// Login route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <PublicLayout>
      <LoginPage />
    </PublicLayout>
  ),
});

// Dashboard route
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedLayout>
      <DashboardPage />
    </ProtectedLayout>
  ),
});

// Watchlist route
const watchlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/watchlist",
  component: () => (
    <ProtectedLayout>
      <WatchlistPage />
    </ProtectedLayout>
  ),
});

// Movie detail route
const movieDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/movie/$id",
  component: () => (
    <ProtectedLayout>
      <MovieDetailPage />
    </ProtectedLayout>
  ),
});

// Route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  watchlistRoute,
  movieDetailRoute,
]);

// Create router instance
export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

// Register router for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
