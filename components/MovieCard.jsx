import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <Link href={`/movies/${movie.id}`}>
        <img
          src={movie.image}
          alt={movie.title}
          className="movie-poster"
        />

        <div className="movie-card-content">
          <h3>{movie.title}</h3>

          <p className="movie-meta">
            {movie.year} • {movie.genre}
          </p>

          <span className="btn-outline">View Details</span>
        </div>
      </Link>
    </div>
  );
}
