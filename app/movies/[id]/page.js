import Image from "next/image";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import WatchlistButton from "@/components/WatchlistButton";
import { movies, getMovie, getSimilar } from "@/data/movies";

// Tells Next.js which pages to build ahead of time.
export function generateStaticParams() {
  return movies.map((movie) => ({ id: movie.id }));
}

// Sets the browser tab title for each movie.
export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = getMovie(id);
  return { title: movie ? movie.title : "Movie not found" };
}

export default async function MoviePage({ params }) {
  const { id } = await params;
  const movie = getMovie(id);
  if (!movie) notFound();

  return (
    <>
      <div className="backdrop">
        <Image src={`/images/${movie.id}-backdrop.jpg`} alt="" fill preload sizes="100vw" />
      </div>
      <section className="details">
        <Image className="details-poster" src={`/images/${movie.id}-poster.jpg`}
          alt={`${movie.title} poster`} width={300} height={450} />
        <div>
          <h1>{movie.title}</h1>
          <p className="meta">
            {movie.year} · {movie.duration} min · ★ {movie.rating.toFixed(1)}
          </p>
          <p className="meta">{movie.genres.join(", ")}</p>
          <p>{movie.overview}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Cast:</strong> {movie.cast.join(", ")}</p>
          <WatchlistButton id={movie.id} />
        </div>
      </section>
      <section>
        <h2>You may also like</h2>
        <MovieGrid movies={getSimilar(movie)} />
      </section>
    </>
  );
}
