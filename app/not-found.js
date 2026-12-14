import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <p>We could not find that page or movie.</p>
      <Link className="button" href="/movies">Browse movies</Link>
    </section>
  );
}
