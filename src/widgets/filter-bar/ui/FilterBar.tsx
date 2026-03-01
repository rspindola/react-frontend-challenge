import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Filter } from "lucide-react";
import { useGenres } from "@/entities/movie/hooks/useGenres";
import { useState, useEffect } from "react";

export interface MovieFilters {
  genres: number[];
  yearFrom: number | null;
  yearTo: number | null;
  minRating: number | null;
}

interface FilterBarProps {
  filters: MovieFilters;
  onChange: (filters: MovieFilters) => void;
  onClear: () => void;
}

export function FilterBar({ filters, onChange, onClear }: FilterBarProps) {
  const { data: genresData, isLoading: genresLoading } = useGenres();
  const [showGenreDropdown, setShowGenreDropdown] = useState(false);

  const currentYear = new Date().getFullYear();
  const startYear = 1900;
  const years = Array.from(
    { length: currentYear - startYear + 1 },
    (_, i) => currentYear - i,
  );

  // Handle genre selection
  const toggleGenre = (genreId: number) => {
    const newGenres = filters.genres.includes(genreId)
      ? filters.genres.filter((id) => id !== genreId)
      : [...filters.genres, genreId];

    onChange({ ...filters, genres: newGenres });
  };

  // Get selected genre names
  const selectedGenreNames =
    genresData?.genres
      .filter((g) => filters.genres.includes(g.id))
      .map((g) => g.name) || [];

  // Check if any filters are active
  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.yearFrom !== null ||
    filters.yearTo !== null ||
    filters.minRating !== null;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-genre-dropdown]")) {
        setShowGenreDropdown(false);
      }
    };

    if (showGenreDropdown) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [showGenreDropdown]);

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <h3 className="font-semibold">Filtros</h3>
        </div>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear} className="h-8">
            <X className="h-4 w-4 mr-1" />
            Limpar Filtros
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Genre Filter */}
        <div className="space-y-2" data-genre-dropdown>
          <label className="text-sm font-medium">Gêneros</label>
          <div className="relative">
            <Button
              variant="outline"
              role="combobox"
              aria-label="Genre filter"
              aria-expanded={showGenreDropdown}
              onClick={() => setShowGenreDropdown(!showGenreDropdown)}
              className="w-full justify-between"
              disabled={genresLoading}
            >
              <span className="truncate">
                {filters.genres.length > 0
                  ? `${filters.genres.length} selected`
                  : "Select genres"}
              </span>
              <span className="ml-2">▼</span>
            </Button>

            {showGenreDropdown && genresData && (
              <div className="absolute z-50 mt-1 w-full bg-popover border rounded-md shadow-md max-h-64 overflow-y-auto">
                {genresData.genres.map((genre) => (
                  <button
                    key={genre.id}
                    role="option"
                    aria-selected={filters.genres.includes(genre.id)}
                    onClick={() => toggleGenre(genre.id)}
                    className={`w-full text-left px-3 py-2 hover:bg-accent transition-colors flex items-center justify-between ${
                      filters.genres.includes(genre.id) ? "bg-accent" : ""
                    }`}
                  >
                    <span>{genre.name}</span>
                    {filters.genres.includes(genre.id) && (
                      <span className="text-primary">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selected genres badges */}
          {selectedGenreNames.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {selectedGenreNames.map((name) => (
                <Badge key={name} variant="secondary" className="text-xs">
                  {name}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Year From Filter */}
        <div className="space-y-2">
          <label htmlFor="year-from" className="text-sm font-medium">
            From Year
          </label>
          <select
            id="year-from"
            aria-label="From year filter"
            value={filters.yearFrom || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                yearFrom: e.target.value ? parseInt(e.target.value) : null,
              })
            }
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="">Any year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Year To Filter */}
        <div className="space-y-2">
          <label htmlFor="year-to" className="text-sm font-medium">
            To Year
          </label>
          <select
            id="year-to"
            aria-label="To year filter"
            value={filters.yearTo || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                yearTo: e.target.value ? parseInt(e.target.value) : null,
              })
            }
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="">Any year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Rating Filter */}
        <div className="space-y-2">
          <label htmlFor="min-rating" className="text-sm font-medium">
            Minimum Rating
          </label>
          <Input
            id="min-rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            aria-label="Minimum rating filter"
            placeholder="0.0"
            value={filters.minRating || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                minRating: e.target.value ? parseFloat(e.target.value) : null,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
