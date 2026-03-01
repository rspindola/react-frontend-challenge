import { useWatchlistStore } from "@/features/watchlist/store/watchlist.store";
import { WatchlistTable, WatchlistEmpty } from "@/widgets/watchlist-table/ui";
import { useToast } from "@/hooks/use-toast";

export function WatchlistPage() {
  const { movies, removeMovie } = useWatchlistStore();
  const { toast } = useToast();

  const handleRemoveMovie = (movieId: number) => {
    const movie = movies.find((m) => m.id === movieId);
    removeMovie(movieId);

    if (movie) {
      toast({
        title: "Removed from watchlist",
        description: `${movie.title} has been removed from your watchlist.`,
      });
    }
  };

  return (
    <div className="container mx-auto space-y-6 py-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Minha Watchlist</h1>
        <p className="text-muted-foreground">
          {movies.length > 0
            ? `Você tem ${movies.length} ${movies.length === 1 ? "filme" : "filmes"} na sua watchlist`
            : "Acompanhe os filmes que você deseja assistir"}
        </p>
      </div>

      {movies.length > 0 ? (
        <WatchlistTable movies={movies} onRemoveMovie={handleRemoveMovie} />
      ) : (
        <WatchlistEmpty />
      )}
    </div>
  );
}
