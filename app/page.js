import Link from "next/link";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

export default function Home() {
  const featuredMovies = movies.slice(0, 4);

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">A World of Magic & Stories</p>

          <h1>
            Where Every Story
            <br />
            <span className="gold-text">Feels Magical</span>
          </h1>

          <p>
            Discover timeless Disney movies, unforgettable characters,
            and magical stories that bring imagination to life.
          </p>

          <Link href="/movies" className="btn">
            Explore Movies ✦
          </Link>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Featured Movies</h2>

        <p className="section-description">
          Explore some of the most beloved Disney stories of all time.
        </p>

        <div className="movie-grid">
          {featuredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link href="/movies" className="btn-outline">
            View All Movies
          </Link>
        </div>
      </section>

      <footer className="footer">
        Made with <span>✦</span> for Disney movie lovers.
      </footer>
    </main>
  );
}
