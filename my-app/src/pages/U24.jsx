import React, { useState } from "react";
import HeaderBar from "../components/HeaderBar";
import ReceiptDetails from "../components/ReceiptDetails"; // your bottom details component
import ReceiptMenuDropdown from "../components/ReceiptMenuDropdown";

export default function U24() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex justify-center bg-white">
      <div className="w-full min-h-screen relative">

        {/* Header */}
        <HeaderBar
          title="E-RECEIPT"
          showBack={true}
          showMenu={true}
          onMenuClick={() => setMenuOpen((prev) => !prev)}
          showSearch={false}
          showFilter={false}
        />

        {/* Dropdown */}
        {menuOpen && (
          <ReceiptMenuDropdown onClose={() => setMenuOpen(false)} />
        )}

        {/* Receipt Details Component */}
        <div className="pt-6 pb-24">
          <ReceiptDetails />
        </div>

      </div>
    </div>
  );
}
