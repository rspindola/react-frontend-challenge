import { useParams, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  BookmarkPlus,
  BookmarkCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMovie } from "@/entities/movie/hooks/useMovie";
import { useMovieCredits } from "@/entities/movie/hooks/useMovieCredits";
import { useMovieVideos } from "@/entities/movie/hooks/useMovieVideos";
import { useWatchlistStore } from "@/features/watchlist/store/watchlist.store";
import { useToast } from "@/hooks/use-toast";
import { ENV } from "@/shared/constants/env";

export function MovieDetailPage() {
  const { id } = useParams({ from: "/movie/$id" });
  const movieId = parseInt(id, 10);
  const { toast } = useToast();

  const {
    data: movie,
    isLoading: isLoadingMovie,
    isError: isMovieError,
  } = useMovie(movieId);
  const { data: credits, isLoading: isLoadingCredits } =
    useMovieCredits(movieId);
  const { data: videos, isLoading: isLoadingVideos } = useMovieVideos(movieId);

  const { isInWatchlist, addMovie, removeMovie } = useWatchlistStore();
  const inWatchlist = movie ? isInWatchlist(movie.id) : false;

  const handleWatchlistToggle = () => {
    if (!movie) return;

    if (inWatchlist) {
      removeMovie(movie.id);
      toast({
        title: "Removido da watchlist",
        description: `${movie.title} foi removido da sua watchlist.`,
      });
    } else {
      addMovie({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
      });
      toast({
        title: "Adicionado à watchlist",
        description: `${movie.title} foi adicionado à sua watchlist.`,
      });
    }
  };

  // Find YouTube trailer
  const trailer =
    videos?.results.find(
      (video) =>
        video.site === "YouTube" && video.type === "Trailer" && video.official,
    ) ||
    videos?.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );

  // Get top 8 cast members
  const mainCast = credits?.cast.slice(0, 8) || [];

  // Error state
  if (isMovieError) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-8">
        <Card className="max-w-md p-8 text-center">
          <h2 className="mb-2 text-2xl font-semibold">Filme Não Encontrado</h2>
          <p className="mb-6 text-muted-foreground">
            We couldn't find the movie you're looking for. It may have been
            removed or the ID is invalid.
          </p>
          <Button asChild>
            <Link to="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao Dashboard
            </Link>
          </Button>
        </Card>
      </div>
    );
  }

  // Loading state
  if (isLoadingMovie) {
    return (
      <div className="container mx-auto space-y-8 px-4 py-8">
        {/* Header skeleton */}
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-32" />
        </div>

        {/* Main content skeleton */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Poster */}
          <div className="lg:col-span-1">
            <Skeleton className="aspect-[2/3] w-full" />
          </div>

          {/* Details */}
          <div className="space-y-6 lg:col-span-2">
            <div className="space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
              </div>
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-10 w-40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `${ENV.TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}`
    : null;

  const backdropUrl = movie.backdrop_path
    ? `${ENV.TMDB_IMAGE_BASE_URL}/original${movie.backdrop_path}`
    : null;

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const formatRuntime = (minutes: number | null) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="min-h-screen">
      {/* Backdrop */}
      {backdropUrl && (
        <div className="relative h-[40vh] w-full">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>

        {/* Main content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Poster */}
          <div className="lg:col-span-1">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full rounded-lg shadow-lg"
              />
            ) : (
              <div className="flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-muted">
                <span className="text-muted-foreground">No Image</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6 lg:col-span-2">
            {/* Title and tagline */}
            <div>
              <h1 className="mb-2 text-4xl font-bold">{movie.title}</h1>
              {movie.tagline && (
                <p className="text-lg italic text-muted-foreground">
                  "{movie.tagline}"
                </p>
              )}
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">
                  {movie.vote_average.toFixed(1)}
                </span>
                <span className="text-sm">
                  ({movie.vote_count.toLocaleString()} votes)
                </span>
              </div>

              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{releaseYear}</span>
              </div>

              {movie.runtime && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Badge key={genre.id} variant="secondary">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Overview */}
            <div>
              <h2 className="mb-2 text-xl font-semibold">Sinopse</h2>
              <p className="text-muted-foreground leading-relaxed">
                {movie.overview || "No overview available."}
              </p>
            </div>

            {/* Watchlist button */}
            <Button
              onClick={handleWatchlistToggle}
              variant={inWatchlist ? "secondary" : "default"}
              size="lg"
              className="w-full sm:w-auto"
            >
              {inWatchlist ? (
                <>
                  <BookmarkCheck className="mr-2 h-5 w-5" />
                  Na Watchlist
                </>
              ) : (
                <>
                  <BookmarkPlus className="mr-2 h-5 w-5" />
                  Adicionar à Watchlist
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Cast section */}
        {mainCast.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-semibold">Elenco</h2>
            {isLoadingCredits ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="aspect-[2/3] w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
                {mainCast.map((actor) => (
                  <Card key={actor.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      {actor.profile_path ? (
                        <img
                          src={`${ENV.TMDB_IMAGE_BASE_URL}/w185${actor.profile_path}`}
                          alt={actor.name}
                          className="aspect-[2/3] w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-[2/3] w-full items-center justify-center bg-muted">
                          <span className="text-xs text-muted-foreground">
                            No Photo
                          </span>
                        </div>
                      )}
                      <div className="p-3">
                        <p className="text-sm font-semibold line-clamp-2">
                          {actor.name}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {actor.character}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Trailer section */}
        {trailer && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-semibold">Trailer</h2>
            {isLoadingVideos ? (
              <Skeleton className="aspect-video w-full" />
            ) : (
              <div className="aspect-video w-full overflow-hidden rounded-lg">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={trailer.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
