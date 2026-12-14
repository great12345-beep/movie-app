"use client";

import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext(null);
const STORAGE_KEY = "marquee-watchlist";

export function WatchlistProvider({ children }) {
  const [ids, setIds] = useState([]);          // saved movie ids
  const [loaded, setLoaded] = useState(false); // has the saved list been read?

  // Runs once in the browser. localStorage does not exist on the server.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setIds(saved);
    } catch {
      // Storage is blocked or the data is damaged: start with an empty list.
    }
    setLoaded(true);
  }, []);

  // Saves whenever the list changes, but never before it has been read.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Saving failed: the list still works until the page is closed.
    }
  }, [ids, loaded]);

  // Adds the id if it is missing, removes it if it is there.
  function toggle(id) {
    setIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );
  }

  return (
    <WatchlistContext.Provider value={{ ids, loaded, toggle }}>
      {children}
    </WatchlistContext.Provider>
  );
}

// A shortcut so components can write useWatchlist().
export function useWatchlist() {
  return useContext(WatchlistContext);
}
