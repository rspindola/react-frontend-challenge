import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Film,
  LayoutDashboard,
  BookmarkCheck,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/features/theme-toggle/ui";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useLogout } from "@/features/auth/hooks/useLogout";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { email } = useAuthStore();
  const { logout } = useLogout();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 mr-6">
          <Film className="h-6 w-6" />
          <span className="text-xl font-bold">CineDash</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          <Button
            variant={isActive("/dashboard") ? "secondary" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/dashboard">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </Button>

          <Button
            variant={isActive("/watchlist") ? "secondary" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/watchlist">
              <BookmarkCheck className="mr-2 h-4 w-4" />
              Watchlist
            </Link>
          </Button>
        </nav>

        {/* Desktop Right side actions */}
        <div className="hidden md:flex items-center gap-2">
          {email && (
            <span className="text-sm text-muted-foreground mr-2 hidden sm:inline">
              {email}
            </span>
          )}

          <ThemeToggle />

          <Separator orientation="vertical" className="h-6" />

          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>

        {/* Mobile Menu - Right side */}
        <div className="flex md:hidden items-center gap-2 ml-auto">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto flex flex-col py-4 px-4 space-y-2">
            <Button
              variant={isActive("/dashboard") ? "secondary" : "ghost"}
              size="sm"
              asChild
              className="justify-start"
              onClick={closeMobileMenu}
            >
              <Link to="/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Link>
            </Button>

            <Button
              variant={isActive("/watchlist") ? "secondary" : "ghost"}
              size="sm"
              asChild
              className="justify-start"
              onClick={closeMobileMenu}
            >
              <Link to="/watchlist">
                <BookmarkCheck className="mr-2 h-4 w-4" />
                Watchlist
              </Link>
            </Button>

            <Separator className="my-2" />

            {email && (
              <div className="text-sm text-muted-foreground px-2 py-1">
                {email}
              </div>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="justify-start"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
