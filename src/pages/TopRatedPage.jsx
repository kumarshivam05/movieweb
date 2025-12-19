import React from "react";
import { Link } from "react-router-dom";

const topRatedMovies = [
  {
    id: "the-godfather",
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    description:
      "A cinematic legend. Brilliant performances and storytelling that shaped the gangster genre.",
  },
  {
    id: "shawshank-redemption",
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    description:
      "An emotional masterpiece about hope, friendship, and freedom. Timeless and powerful.",
  },
  {
    id: "the-dark-knight",
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    description:
      "A groundbreaking superhero film with a legendary performance by Heath Ledger as Joker.",
  },
];

const TopRatedPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold text-red-500 mb-8 text-center">
        🌟 Top Rated Movies
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {topRatedMovies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded-lg p-4 shadow-lg">
            <h2 className="text-xl font-semibold mb-1">{movie.title}</h2>
            <p className="text-sm text-gray-400 mb-1">Released: {movie.year}</p>
            <p className="text-yellow-400 font-medium mb-2">
              ⭐ {movie.rating}/10
            </p>
            <p className="text-gray-300 mb-4">{movie.description}</p>
            <Link
              to={`/reviews/${movie.id}`}
              className="text-red-400 hover:underline"
            >
              Read Review →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedPage;
