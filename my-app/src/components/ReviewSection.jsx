import React, { useState } from "react";

export default function ReviewSection() {
  const [review, setReview] = useState("");

  return (
    <div className="relative w-full mt-6 pb-36">
      {/* Upload Box */}
      <div className="mb-6">
        <p className="text-sm font-medium text-[#3F3F3F]">Add Photo (or) Video</p>
        <div className="mt-2 h-28 bg-white rounded-xl shadow flex items-center justify-center">
          <span className="text-[#8E8E8E] text-sm">Click here to Upload</span>
        </div>
      </div>

      {/* Review Input */}
      <div className="mb-6">
        <p className="text-sm font-medium text-[#3F3F3F]">Write your Review</p>
        <textarea
          className="w-full h-28 mt-2 rounded-xl bg-white shadow p-3 text-sm outline-none resize-none"
          placeholder="Would you like to write anything about this Product?"
          value={review}
          maxLength={250}
          onChange={(e) => setReview(e.target.value)}
        />
        <p className="text-right text-xs text-gray-500">{250 - review.length} characters remaining</p>
      </div>

      {/* ✅ Sticky Bottom Button */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[600px] px-4">
        <button className="w-full bg-[#1C1B1F] text-white rounded-full py-4 text-center text-sm font-semibold shadow-lg">
          Submit Review
        </button>
      </div>
    </div>
  );
}
