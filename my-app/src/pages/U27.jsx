import React from "react";
import HeaderBar from "../components/HeaderBar"; 
import BookingTabsSection from "../components/BookingTabsSection";
import BottomNavBar from "../components/BottomNavBar"; // bottom navbar

export default function U27() {
  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full min-h-screen relative">
        <HeaderBar
          title="My Bookings"
          showBack={true}
          showSearch={false}
          showFilter={false}
          showMenu={false}
        />

        <BookingTabsSection />

        <BottomNavBar />
      </div>
    </div>
  );
}
