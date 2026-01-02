import React, { useState } from "react";
import HeaderBar from "../components/HeaderBar";
import ReviewSummarySection from "../components/ReviewSummarySection";
import ReviewListSection from "../components/ReviewListSection";

export default function U26() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <div className="min-h-screen w-full bg-[#D9D9D9] flex flex-col">
      <HeaderBar
        title="REVIEWS"
        showBack={true}
        showMenu={false}
        showSearch={false}
        showFilter={false}
      />

      <div className="w-[85%] mx-auto px-4 sm:px-6 pt-4 pb-20">
        <ReviewSummarySection 
          selectedFilter={selectedFilter} 
          setSelectedFilter={setSelectedFilter} 
        />
        <ReviewListSection selectedFilter={selectedFilter} />
      </div>
    </div>
  );
}
