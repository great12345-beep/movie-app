import Image from "next/image";
import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movies/${movie.id}`} className="card">
      <Image src={`/images/${movie.id}-poster.jpg`} alt={`${movie.title} poster`}
        width={600} height={900} sizes="(max-width: 600px) 50vw, 260px" />
      <h3>{movie.title}</h3>
      <p>{movie.year} · ★ {movie.rating.toFixed(1)}</p>
    </Link>
  );
}
