import React from "react";

export default function JobsTabSwitcher({ activeTab, setActiveTab }) {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="flex bg-[#E3E3E3] rounded-full p-1 w-[250px]">
        <button
          onClick={() => setActiveTab("ongoing")}
          className={`flex-1 py-2 rounded-full text-sm font-medium ${
            activeTab === "ongoing"
              ? "bg-white shadow text-[#1D1D1D]"
              : "text-[#6B6B6B]"
          }`}
        >
          Ongoing
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`flex-1 py-2 rounded-full text-sm font-medium ${
            activeTab === "completed"
              ? "bg-white shadow text-[#1D1D1D]"
              : "text-[#6B6B6B]"
          }`}
        >
          Completed
        </button>
      </div>
    </div>
  );
}
