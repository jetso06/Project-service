import React from "react";
import HeaderBar from "../components/HeaderBar";
import CourseItem from "../components/CourseItem";
import ReviewSection from "../components/ReviewSection";

export default function U25() {
  return (
    <div className="min-h-screen w-full bg-[#D9D9D9] flex flex-col">
      <HeaderBar
        title="REVIEW"
        showBack={true}
        showMenu={false}
        showSearch={false}
        showFilter={false}
      />

      <div className="flex-1 w-[85%] mx-auto px-4 sm:px-6 pt-4">
        <CourseItem />
        <ReviewSection />
      </div>
    </div>
  );
}
