import React from "react";

export default function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex justify-center mt-6">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for a movie..."
        className="w-full md:w-1/2 p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
