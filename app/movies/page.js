import MovieBrowser from "@/components/MovieBrowser";

export const metadata = { title: "Browse" };

export default function MoviesPage() {
  return (
    <section className="page">
      <h1>Browse movies</h1>
      <MovieBrowser />
    </section>
  );
}
