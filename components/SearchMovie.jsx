"use client";

import { useState } from "react";
import MovieCard from "./MovieCard";

export default function SearchMovie({ movies }) {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search your favorite Disney movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredMovies.length > 0 ? (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p style={{ color: "#a7b0c2" }}>
          Movie not found. Try another title.
        </p>
      )}
    </div>
  );
}
