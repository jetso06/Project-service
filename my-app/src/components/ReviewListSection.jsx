import React from "react";

export default function ReviewListSection({ selectedFilter }) {
  const reviews = [
    { name: "Heather S. McMullen", rating: 4.2, text: "The Course is Very Good dolor sit amet...", likes: 967, time: "2 Weeks Ago" },
    { name: "Natasha B. Lambert", rating: 4.0, text: "The Course is Very Good dolor veterm...", likes: 918, time: "2 Weeks Ago" },
    { name: "Marshall A. Lester", rating: 4.6, text: "The Course is Very Good dolor sit amet...", likes: 914, time: "2 Weeks Ago" },
  ];

  const filterMatch = (rating) => {
    switch (selectedFilter) {
      case "Excellent": return rating >= 4.5;
      case "Good": return rating >= 4.0 && rating < 4.5;
      case "Average": return rating >= 3.0 && rating < 4.0;
      case "Below Average": return rating < 3.0;
      default: return true;
    }
  };

  const filteredReviews = reviews.filter((r) => filterMatch(r.rating));

  return (
    <div className="relative pb-32">
      {filteredReviews.map((r, index) => (
        <div key={index} className="bg-white shadow rounded-xl p-4 mb-4 w-full">
          <div className="flex justify-between items-center mb-1">
            <p className="font-semibold text-sm text-[#1D1D1D]">{r.name}</p>
            <div className="text-xs px-2 py-1 rounded-full bg-[#E8F4FF] text-[#1D75B3]">
              {r.rating}
            </div>
          </div>
          <p className="text-xs text-[#444] leading-snug mb-3">{r.text}</p>
          <div className="flex gap-4 text-[10px] text-[#6B6B6B]">
            <span>❤️ {r.likes}</span>
            <span>{r.time}</span>
          </div>
        </div>
      ))}

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[600px] px-4">
        <button className="w-full bg-[#1C1B1F] text-white rounded-full py-4 text-center text-sm font-semibold shadow-lg">
          Write a Review
        </button>
      </div>
    </div>
  );
}
