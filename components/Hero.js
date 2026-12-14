"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ movies }) {
  const [index, setIndex] = useState(0); // which movie is featured
  const movie = movies[index];

  return (
    <div className="hero">
      <Image key={movie.id} src={`/images/${movie.id}-backdrop.jpg`} alt="" fill preload sizes="100vw" />
      <div className="hero-text">
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
        <Link className="button" href={`/movies/${movie.id}`}>View details</Link>
        <div className="dots">
          {movies.map((m, i) => (
            <button key={m.id} onClick={() => setIndex(i)}
              aria-label={`Show ${m.title}`} aria-pressed={i === index} />
          ))}
        </div>
      </div>
    </div>
  );
}
