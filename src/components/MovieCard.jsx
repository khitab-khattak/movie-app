import React from "react";

const MovieCard = ({ movie }) => {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/src/assets/no-poster.png";

  return (
    <div className="bg-gray-800 text-white rounded-lg p-4 shadow-md hover:scale-105 hover:shadow-xl transform transition duration-200">
      <img
        src={poster}
        alt={movie.title}
        className="rounded-lg mb-2 w-full h-[300px] object-cover"
      />
      <h3 className="text-lg font-bold line-clamp-1">{movie.title}</h3>
      <p className="text-sm opacity-75">⭐ {movie.vote_average.toFixed(1)}</p>
    </div>
  );
};

export default MovieCard;
