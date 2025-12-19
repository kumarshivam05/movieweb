import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-4 md:px-6 py-12 shadow-md">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Logo */}
       <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
    ▶
  </div>
  <span className="text-red-500">
    Movie<span className="text-white">Zone</span>
  </span>
</Link>



         {/* Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 mx-8">
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full px-4 py-2 rounded-l-md text-black focus:outline-none"
          />
          <button className="bg-red-600 px-4 rounded-r-md hover:bg-red-700">
            Search
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-red-400">Home</Link>
          <Link to="/reviews" className="hover:text-red-400">Reviews</Link>
          <Link to="/top-rated" className="hover:text-red-400">Top Rated</Link>
          <Link to="/about" className="hover:text-red-400">About</Link>
        </div>

        {/* Hamburger Menu (Mobile) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4 bg-black px-4 pb-4">
          
          {/* Search Bar (Mobile) */}
          <div className="flex">
            <input
              type="text"
              placeholder="Search movies..."
              className="w-full px-4 py-2 rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-red-600 px-4 rounded-r-md">
              Go
            </button>
          </div>

          {/* Links */}
          <Link to="/" className="block hover:text-red-400">Home</Link>
          <Link to="/reviews" className="block hover:text-red-400">Reviews</Link>
          <Link to="/top-rated" className="block hover:text-red-400">Top Rated</Link>
          <Link to="/about" className="block hover:text-red-400">About</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
