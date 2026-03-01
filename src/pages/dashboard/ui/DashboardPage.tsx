import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/widgets/movie-card/ui";
import { MovieCardSkeleton } from "@/widgets/movie-card/ui";
import { FilterBar, type MovieFilters } from "@/widgets/filter-bar/ui";
import {
  useSearchMovies,
  useDiscoverMovies,
  useTrendingMovies,
} from "@/entities/movie/hooks/useMovies";
import { useDebounce } from "@/shared/utils/useDebounce";
import { useToast } from "@/hooks/use-toast";
import type { Movie } from "@/entities/movie/model/types";
import type { MovieFilters as ApiMovieFilters } from "@/entities/movie/api/movie.service";

const INITIAL_FILTERS: MovieFilters = {
  genres: [],
  yearFrom: null,
  yearTo: null,
  minRating: null,
};

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<MovieFilters>(INITIAL_FILTERS);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(searchQuery, 400);
  const { toast } = useToast();

  // Determine which query to use
  const hasSearch = debouncedSearch.trim().length > 0;
  const hasFilters =
    filters.genres.length > 0 ||
    filters.yearFrom !== null ||
    filters.yearTo !== null ||
    filters.minRating !== null;

  // Convert UI filters to API filters
  const apiFilters: ApiMovieFilters = {
    page,
    ...(filters.genres.length > 0 && { with_genres: filters.genres.join(",") }),
    ...(filters.yearFrom && { primary_release_year: filters.yearFrom }),
    ...(filters.minRating && { "vote_average.gte": filters.minRating }),
  };

  // Use search query if available
  const searchQuery_result = useSearchMovies(debouncedSearch, page, {
    enabled: hasSearch,
  });

  // Use discover query with filters if no search
  const discoverQuery = useDiscoverMovies(apiFilters, {
    enabled: !hasSearch && hasFilters,
  });

  // Use trending if no search or filters
  const trendingQuery = useTrendingMovies(page, {
    enabled: !hasSearch && !hasFilters,
  });

  // Select active query
  const activeQuery = hasSearch
    ? searchQuery_result
    : hasFilters
      ? discoverQuery
      : trendingQuery;
  const { data: moviesData, isLoading, isError, error } = activeQuery;

  // Show error toast when query fails
  if (isError && error) {
    toast({
      title: "Error loading movies",
      description:
        (error as Error).message || "Failed to fetch movies. Please try again.",
      variant: "destructive",
    });
  }

  // Reset page to 1 when filters or search change
  const handleFiltersChange = (newFilters: MovieFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  const handleWatchlistToggle = (movie: Movie) => {
    toast({
      title: "Watchlist updated",
      description: `"${movie.title}" has been ${
        filters ? "added to" : "removed from"
      } your watchlist.`,
    });
  };

  // Calculate pagination
  const totalPages = moviesData?.total_pages || 0;
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Descobrir Filmes</h1>
        <p className="text-muted-foreground">
          Navegue por filmes em alta e busque seus favoritos
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar filmes..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <FilterBar
        filters={filters}
        onChange={handleFiltersChange}
        onClear={handleClearFilters}
      />

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && moviesData?.results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold mb-2">
            Nenhum filme encontrado
          </h3>
          <p className="text-muted-foreground mb-4">
            Tente ajustar sua busca ou filtros para encontrar mais resultados.
          </p>
          <Button onClick={handleClearFilters} variant="outline">
            Limpar Filtros
          </Button>
        </div>
      )}

      {/* Movies Grid */}
      {!isLoading && moviesData && moviesData.results.length > 0 && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {moviesData.results.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onWatchlistToggle={handleWatchlistToggle}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => setPage((p) => p - 1)}
              disabled={!hasPrevPage}
              variant="outline"
            >
              Anterior
            </Button>

            <span className="text-sm text-muted-foreground">
              Página <span className="font-semibold">{page}</span> de{" "}
              <span className="font-semibold">{totalPages}</span>
            </span>

            <Button
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasNextPage}
              variant="outline"
            >
              Próxima
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
