import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, Eye, Trash2 } from "lucide-react";
import { type WatchlistMovie } from "@/features/watchlist/store/watchlist.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WatchlistTableProps {
  movies: WatchlistMovie[];
  onRemoveMovie: (movieId: number) => void;
}

export function WatchlistTable({ movies, onRemoveMovie }: WatchlistTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns: ColumnDef<WatchlistMovie>[] = [
    {
      accessorKey: "posterPath",
      header: "Poster",
      cell: ({ row }) => {
        const posterPath = row.original.posterPath;
        const title = row.original.title;

        return (
          <div className="flex items-center justify-center">
            {posterPath ? (
              <img
                src={`https://image.tmdb.org/t/p/w92${posterPath}`}
                alt={title}
                className="h-16 w-11 rounded object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-16 w-11 items-center justify-center rounded bg-muted text-xs text-muted-foreground">
                N/A
              </div>
            )}
          </div>
        );
      },
      enableSorting: false,
    },
    {
      accessorKey: "title",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-transparent"
          >
            Title
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const title = row.original.title;
        const year = row.original.releaseDate
          ? new Date(row.original.releaseDate).getFullYear()
          : "N/A";

        return (
          <div>
            <div className="font-medium">{title}</div>
            <div className="text-sm text-muted-foreground">{year}</div>
          </div>
        );
      },
    },
    {
      accessorKey: "releaseDate",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-transparent"
          >
            Release Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const releaseDate = row.original.releaseDate;
        if (!releaseDate)
          return <span className="text-muted-foreground">N/A</span>;

        return new Date(releaseDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      accessorKey: "voteAverage",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-transparent"
          >
            Rating
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const rating = row.original.voteAverage;

        return (
          <Badge variant="secondary" className="font-mono">
            {rating.toFixed(1)}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const movieId = row.original.id;

        return (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="h-8 w-8 p-0">
              <Link to="/movie/$id" params={{ id: String(movieId) }}>
                <Eye className="h-4 w-4" />
                <span className="sr-only">View Details</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRemoveMovie(movieId)}
              className="h-8 w-8 p-0 text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Remove from Watchlist</span>
            </Button>
          </div>
        );
      },
      enableSorting: false,
    },
  ];

  const table = useReactTable({
    data: movies,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b bg-muted/50">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="h-12 px-4 text-left align-middle font-medium text-muted-foreground"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-4 align-middle">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No movies in watchlist.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
