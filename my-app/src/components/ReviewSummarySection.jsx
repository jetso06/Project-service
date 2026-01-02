import React from "react";

export default function ReviewSummarySection({ selectedFilter, setSelectedFilter }) {
  const filters = ["All", "Excellent", "Good", "Average", "Below Average"];

  return (
    <div className="w-full text-center pb-4">
      <h1 className="text-3xl font-semibold text-[#1D1D1D]">4.8</h1>
      <p className="text-sm text-[#6B6B6B] mt-1">Based on 448 Reviews</p>

      <div className="flex justify-center gap-1 mt-2">
        {[1,2,3,4,5].map((i) => (
          <span key={i} className="text-yellow-400 text-xl">★</span>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-4 overflow-x-auto">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-3 py-1 rounded-full text-xs whitespace-nowrap
            ${selectedFilter === filter 
              ? "bg-[#1C1B1F] text-white" 
              : "border border-gray-300 text-[#1D1D1D]"}`
            }
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
