import React, { useState } from "react";
import HeaderBar from "../components/HeaderBar";
import BookingCard from "../components/BookingCard";
import BottomNavBar from "../components/BottomNavBar";

export default function U19() {
  const [tab, setTab] = useState("waiting");

  return (
    <div className="min-h-screen bg-[#e9e9ea] flex justify-center">
      <div className="w-full min-h-screen bg-transparent">
        {/* Header */}
        <HeaderBar
          title="BOOKINGS"
          showBack={true}
          showSearch={true}
          showFilter={true}
          showMenu={false}
        />

        {/* Booking Cards List: one waiting + one scheduled */}
        <div className="pt-4 pb-36">
          {/* Waiting variant */}
          <BookingCard variant="waiting" leftColor="#3F423F" />

          {/* Scheduled variant */}
          <BookingCard variant="scheduled" leftColor="#16A34A" />

          {/* Additional examples if you want repeats */}
          <BookingCard variant="waiting" leftColor="#3F423F" />
        </div>

        <BottomNavBar />
      </div>
    </div>
  );
}
