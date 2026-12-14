"use client";

import { useState } from "react";
import MovieGrid from "./MovieGrid";
import { movies, genres } from "@/data/movies";

export default function MovieBrowser() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  // Recalculated on every render, so it always matches the three values above.
  const search = query.trim().toLowerCase();
  const results = movies
    .filter((m) => m.title.toLowerCase().includes(search))
    .filter((m) => genre === "All" || m.genres.includes(genre))
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return b[sortBy] - a[sortBy]; // "rating" or "year", highest first
    });

  return (
    <>
      <div className="filters">
        <input type="search" placeholder="Search by title" aria-label="Search by title"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="All">All genres</option>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>
        <select aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="rating">Highest rated</option>
          <option value="year">Newest</option>
          <option value="title">Title A to Z</option>
        </select>
      </div>
      {results.length > 0 ? (
        <MovieGrid movies={results} />
      ) : (
        <p>No movies match your search.</p>
      )}
    </>
  );
}
