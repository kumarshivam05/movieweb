import React from "react";
import { Link } from "react-router-dom";

const reviews = [
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    rating: 9.2,
    review:
      "A cinematic masterpiece that dives deep into the mind of a conflicted genius. Nolan delivers yet again!",
  },
  {
    id: "dune-part-2",
    title: "Dune: Part Two",
    rating: 8.8,
    review:
      "Visually stunning and narratively powerful. A worthy continuation of the epic saga.",
  },
  {
    id: "joker",
    title: "Joker",
    rating: 9.0,
    review:
      "Dark, gripping, and deeply psychological. Joaquin Phoenix’s performance is unforgettable.",
  },
];

const ReviewsPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold text-red-500 mb-8 text-center">
        🎥 Latest Movie Reviews
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded-lg p-4 shadow-lg">
            <h2 className="text-xl font-semibold mb-2">{movie.title}</h2>
            <p className="text-yellow-400 mb-2">⭐ {movie.rating}/10</p>
            <p className="text-gray-300 mb-4">{movie.review}</p>
            <Link
              to={`/reviews/${movie.id}`}
              className="text-red-400 hover:underline"
            >
              Read Full Review →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsPage;
//import React from "react";