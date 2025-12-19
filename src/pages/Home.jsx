import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      {/* Hero Section */}
      <section className="text-center mt-10">
        <h1 className="text-4xl font-bold text-red-500 mb-4">
          🎬 Welcome to MovieZone
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Discover reviews, ratings, and the latest buzz from the world of cinema.
        </p>
        <Link
          to="/reviews"
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition"
        >
          Explore Reviews
        </Link>
      </section>

      {/* Featured Movies */}
      <section className="mt-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">
          ⭐ Featured Movies
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Inception", "Interstellar", "The Dark Knight"].map((title, index) => (
            <div key={index} className="bg-gray-800 p-4 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm mb-4">
                A mind-bending experience by Christopher Nolan.
              </p>
              <Link
                to={`/reviews/${title.toLowerCase().replace(/ /g, "-")}`}
                className="text-red-400 hover:underline"
              >
                Read Review →
              </Link>
            </div>
          ))}
        </div>
      </section>
      <ReviewsPage/>
      <TopRatedPage/>
      <AboutPage/>
    </div>
  );
};

export default HomePage;
 import { StrictMode } from "react";
import ReviewsPage from "./Reviewspage";import TopRatedPage from "./TopRatedPage";
import AboutPage from "./AboutPage";

