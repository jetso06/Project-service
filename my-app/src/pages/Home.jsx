import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const pages = [
    "U19",
    "U20",
    "U21",
    "U21B",
    "U22",
    "U23",
    "U25",
    "U26",
    "U27",
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">📱 Pages Navigation</h1>

      <div className="grid grid-cols-2 gap-4 w-[85%] max-w-md">
        {pages.map((page) => (
          <Link
            key={page}
            to={`/${page.toLowerCase()}`}
            className="bg-white text-gray-900 font-medium py-3 rounded-xl shadow-md text-center hover:bg-gray-100 transition"
          >
            {page}
          </Link>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Select a page to open its view
      </p>
    </div>
  );
}
