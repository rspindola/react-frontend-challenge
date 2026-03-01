import { Navigate } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { Navbar } from "@/widgets/navbar/ui";

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}
