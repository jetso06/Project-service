import React from "react";
import HeaderBar from "../components/HeaderBar";
import ReceiptDetails from "../components/ReceiptDetails";

export default function U23() {
  return (
    <div className="min-h-screen w-full flex justify-center bg-white">
      <div className="w-full min-h-screen bg-white mx-auto">
        
        <HeaderBar
          title="E-RECEIPT"
          showBack={true}
          showMenu={true}
          showSearch={false}
          showFilter={false}
        />

        <ReceiptDetails />
      </div>
    </div>
  );
}
