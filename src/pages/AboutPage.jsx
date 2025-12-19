import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <div className="max-w-3xl mx-auto mt-12">
        <h1 className="text-4xl font-bold text-red-500 mb-6 text-center">
          🎥 About MovieZone
        </h1>

        <p className="text-gray-300 mb-4 text-lg">
          MovieZone is your ultimate destination for honest, in-depth movie reviews. Whether you're a hardcore cinephile or just someone looking for a weekend watch, we've got you covered with ratings, summaries, and detailed thoughts from real movie lovers.
        </p>

        <p className="text-gray-400 mb-4">
          We cover a wide range of genres — from timeless classics to the latest blockbusters. Our mission is to help audiences discover great films and avoid the disappointments.
        </p>

        <p className="text-gray-400 mb-4">
          This platform was built using modern web technologies like <span className="text-red-400">React</span> and <span className="text-red-400">Tailwind CSS</span>. It’s fast, responsive, and crafted for a smooth user experience.
        </p>

        <p className="text-gray-400">
          Thank you for visiting MovieZone. 🎬 Keep watching, keep reviewing!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
