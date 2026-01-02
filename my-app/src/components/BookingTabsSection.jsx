import React, { useState } from "react";
import BookingCard from "./BookingCard";

export default function BookingTabsSection() {
  const [tab, setTab] = useState("ongoing");

  return (
    <div className="px-4 pb-24">
      {/* Toggle */}
      <div className="flex bg-[#EFEFEF] rounded-full p-1 mt-4 mb-6 max-w-[350px] mx-auto">
        <button
          onClick={() => setTab("ongoing")}
          className={`flex-1 py-2 rounded-full text-sm font-medium ${
            tab === "ongoing" ? "bg-white shadow text-black" : "text-gray-500"
          }`}
        >
          Ongoing
        </button>

        <button
          onClick={() => setTab("completed")}
          className={`flex-1 py-2 rounded-full text-sm font-medium ${
            tab === "completed" ? "bg-white shadow text-black" : "text-gray-500"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Card Lists */}
      {tab === "ongoing" && (
        <>
          <BookingCard
            variant="scheduled"
            leftColor="#16A34A"
            statusTextOverride="Active"
            actionTextOverride="Complete Payment"
          />
          <BookingCard variant="scheduled" leftColor="#16A34A" />
        </>
      )}

      {tab === "completed" && (
        <>
          <BookingCard
            variant="waiting"
            leftColor="#16A34A"
            statusTextOverride="Completed"
            actionTextOverride="View Details"
          />
        </>
      )}
    </div>
  );
}
