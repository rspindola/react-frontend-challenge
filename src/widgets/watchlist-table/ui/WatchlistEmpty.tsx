import { Link } from "@tanstack/react-router";
import { Film, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function WatchlistEmpty() {
  return (
    <Card className="flex flex-col items-center justify-center p-12 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <Film className="h-10 w-10 text-muted-foreground" />
      </div>

      <h2 className="mb-2 text-2xl font-semibold">Sua watchlist está vazia</h2>

      <p className="mb-6 max-w-md text-muted-foreground">
        Start building your movie collection by adding films from the dashboard.
        Discover trending movies, search for your favorites, and keep track of
        what you want to watch!
      </p>

      <Button asChild size="lg">
        <Link to="/dashboard">
          <Plus className="mr-2 h-5 w-5" />
          Explorar Filmes
        </Link>
      </Button>
    </Card>
  );
}
