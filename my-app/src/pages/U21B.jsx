import React from "react";
import HeaderBar from "../components/HeaderBar";
import AddCard from "../components/AddCard";

export default function U21B() {
  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col">

      {/* Full-width header always touching left edge */}
      <HeaderBar 
        title="ADD CARD" 
        showBack={true}
        showSearch={false}
        showFilter={false}
        showMenu={false}
      />

      {/* Scrollable content centered */}
      <div className="flex justify-center w-full px-4 pb-8">
        <div className="w-[85%]">
          <AddCard />
        </div>
      </div>

    </div>
  );
}
