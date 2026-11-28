import movies from "../../../data/movies";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function MovieDetailPage({ params }) {
  const { id } = await params;

  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    notFound();
  }

  return (
    <main className="container">
      <section className="detail-layout">
        <img
          src={movie.image}
          alt={movie.title}
          className="detail-poster"
        />

        <div className="detail-info">
          <p className="hero-label">Movie Details</p>

          <h1>{movie.title}</h1>

          <p className="movie-meta">
            {movie.year} • {movie.genre}
          </p>

          <h3>Director</h3>
          <p>{movie.director}</p>

          <h3>Synopsis</h3>
          <p>{movie.description}</p>

          <Link href="/movies" className="btn-outline">
            ← Back to Movies
          </Link>
        </div>
      </section>
    </main>
  );
}
