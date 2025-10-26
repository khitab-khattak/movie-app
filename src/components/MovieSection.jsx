import React from "react";
import MovieCard from "./MovieCard";

export default function MovieSection({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="mt-10">
      {title && <h2 className="text-2xl font-semibold mb-4">{title}</h2>}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
