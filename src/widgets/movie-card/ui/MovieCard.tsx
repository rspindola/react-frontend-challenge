import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, BookmarkCheck, Star } from "lucide-react";
import type { Movie } from "@/entities/movie/model/types";
import { ENV } from "@/shared/constants/env";
import { useWatchlistStore } from "@/features/watchlist/store/watchlist.store";
import { useGenres } from "@/entities/movie/hooks/useGenres";
import { Link } from "@tanstack/react-router";

interface MovieCardProps {
  movie: Movie;
  onWatchlistToggle?: (movie: Movie) => void;
}

export function MovieCard({ movie, onWatchlistToggle }: MovieCardProps) {
  const { isInWatchlist, addMovie, removeMovie } = useWatchlistStore();
  const { data: genresData } = useGenres();

  const inWatchlist = isInWatchlist(movie.id);
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  // Get genre names from genre_ids
  const movieGenres =
    genresData?.genres
      .filter((g) => movie.genre_ids.includes(g.id))
      .slice(0, 2) // Show max 2 genres
      .map((g) => g.name) || [];

  // Build poster URL or use fallback
  const posterUrl = movie.poster_path
    ? `${ENV.TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}`
    : null;

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if card is wrapped in Link

    if (inWatchlist) {
      removeMovie(movie.id);
    } else {
      // Map Movie to WatchlistMovie format
      addMovie({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
      });
    }

    onWatchlistToggle?.(movie);
  };

  return (
    <Card
      className="group overflow-hidden transition-all hover:shadow-lg h-full flex flex-col"
      data-testid="movie-card"
    >
      <Link
        to="/movie/$id"
        params={{ id: String(movie.id) }}
        className="flex-1 flex flex-col"
      >
        {/* Poster Image */}
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.title}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
              <span className="text-sm text-muted-foreground">Sem Imagem</span>
            </div>
          )}

          {/* Rating Badge - Top Right */}
          <Badge
            className="absolute top-2 right-2 bg-black/70 text-white backdrop-blur-sm"
            variant="secondary"
          >
            <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
            {movie.vote_average.toFixed(1)}
          </Badge>
        </div>

        {/* Card Content */}
        <CardContent className="flex-1 p-4">
          <h3 className="font-semibold text-base line-clamp-2 mb-1">
            {movie.title}
          </h3>

          <p className="text-sm text-muted-foreground mb-2">{year}</p>

          {/* Genres */}
          {movieGenres.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {movieGenres.map((genre) => (
                <Badge key={genre} variant="outline" className="text-xs">
                  {genre}
                </Badge>
              ))}
            </div>
          )}

          {/* Overview */}
          <p className="text-xs text-muted-foreground line-clamp-2">
            {movie.overview || "Sinopse não disponível."}
          </p>
        </CardContent>
      </Link>

      {/* Card Footer */}
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleWatchlistClick}
          variant={inWatchlist ? "secondary" : "default"}
          size="sm"
          className="w-full"
        >
          {inWatchlist ? (
            <>
              <BookmarkCheck className="mr-2 h-4 w-4" />
              Na Watchlist
            </>
          ) : (
            <>
              <BookmarkPlus className="mr-2 h-4 w-4" />
              Adicionar à Watchlist
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
