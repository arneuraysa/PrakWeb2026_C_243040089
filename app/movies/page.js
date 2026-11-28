import movies from "../../data/movies";
import SearchMovie from "../../components/SearchMovie";

export default function MoviesPage() {
  return (
    <main>
      <section className="movies-header">
        <div className="container">
          <p className="hero-label">Explore the Magic</p>

          <h1 className="section-title">
            Disney Movie Collection
          </h1>

          <p className="section-description">
            Find your favorite stories, characters, and magical adventures.
          </p>
        </div>
      </section>

      <section className="section container">
        <SearchMovie movies={movies} />
      </section>

      <footer className="footer">
        Made with <span>✦</span> for Disney movie lovers.
      </footer>
    </main>
  );
}
