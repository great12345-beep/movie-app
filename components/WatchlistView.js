"use client";

import Link from "next/link";
import MovieGrid from "./MovieGrid";
import { useWatchlist } from "./WatchlistProvider";
import { movies } from "@/data/movies";

export default function WatchlistView() {
  const { ids, loaded } = useWatchlist();
  if (!loaded) return <p>Loading your list…</p>;

  const saved = movies.filter((m) => ids.includes(m.id));

  if (saved.length === 0) {
    return (
      <>
        <p>Your watchlist is empty. Open a movie and add it.</p>
        <Link className="button" href="/movies">Browse movies</Link>
      </>
    );
  }
  return <MovieGrid movies={saved} />;
}
