"use client";

import { useWatchlist } from "./WatchlistProvider";

export default function WatchlistButton({ id }) {
  const { ids, loaded, toggle } = useWatchlist();
  const saved = ids.includes(id);

  return (
    <button className="button" onClick={() => toggle(id)} disabled={!loaded}>
      {saved ? "✓ In watchlist (remove)" : "+ Add to watchlist"}
    </button>
  );
}
