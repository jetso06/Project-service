import React from "react";

export default function CourseItem() {
  return (
    <div className="w-[85%] mx-auto mt-4 bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
      <div className="w-16 h-16 bg-black rounded-xl"></div>

      <div className="flex flex-col">
        <p className="text-[#F28A1D] text-sm font-medium">Graphic Design</p>
        <p className="text-[#1C1B1F] text-base font-semibold leading-tight">
          Setup your Graphic Design
        </p>
      </div>
    </div>
  );
}

