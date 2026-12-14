import Hero from "@/components/Hero";
import MovieGrid from "@/components/MovieGrid";
import { movies } from "@/data/movies";

export default function HomePage() {
  // Copy before sorting, because sort() changes the array it is called on.
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const newest = [...movies].sort((a, b) => b.year - a.year).slice(0, 4);

  return (
    <>
      <Hero movies={topRated} />
      <section>
        <h2>Top rated</h2>
        <MovieGrid movies={topRated} />
      </section>
      <section>
        <h2>New releases</h2>
        <MovieGrid movies={newest} />
      </section>
    </>
  );
}
