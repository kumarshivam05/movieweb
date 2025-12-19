import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6 mt-0">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
        {/* Branding */}
        <div className="mb-4 sm:mb-0 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-red-500">🎬 MovieZone</h1>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MovieZone. All rights reserved.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-sm">
          <Link to="/" className="hover:text-red-400 transition">Home</Link>
          <Link to="/reviews" className="hover:text-red-400 transition">Reviews</Link>
          <Link to="/top-rated" className="hover:text-red-400 transition">Top Rated</Link>
          <Link to="/about" className="hover:text-red-400 transition">About</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
