import React from "react";
import { ArrowLeft, Search, SlidersHorizontal, MoreVertical } from "lucide-react";

export default function HeaderBar({
  title = "BOOKINGS",
  showBack = true,
  showSearch = false,
  showFilter = false,
  showMenu = false,
}) {
  return (
    <header className="w-full bg-[#1C1B1F] text-white">
      <div className="w-full mx-auto flex items-center justify-between px-4 py-4">
        
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center bg-black/20">
              <ArrowLeft size={18} />
            </button>
          )}
          <h1 className="text-lg font-semibold tracking-wider">{title}</h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {showFilter && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center bg-black/10">
              <SlidersHorizontal size={18} />
            </button>
          )}

          {showSearch && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center bg-black/10">
              <Search size={18} />
            </button>
          )}

          {showMenu && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center bg-black/10">
              <MoreVertical size={18} />
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
