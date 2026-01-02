import React from "react";
import { Plus, ArrowRight } from "lucide-react";

function PaymentSelection({ children }) {
  return (
    <div className="w-[85%] mx-auto min-h-screen bg-[#D9D9D9] pb-20 relative">

      <p className="w-[85%] mx-auto mt-4 text-sm text-[#454545]">
        Select the Payment Methods you Want to Use
      </p>

      {children}

      {/* Floating Add Button */}
      <button className="fixed right-6 bottom-28 w-14 h-14 rounded-full bg-[#1C1B1F] text-white flex items-center justify-center shadow-lg">
        <Plus size={24} />
      </button>

      {/* Bottom Enroll Button */}
      <div className="mx-auto fixed left-1/2 -translate-x-1/2 bottom-6 w-[85%]">
        <button className="w-full bg-[#1C1B1F] text-white rounded-full py-4 flex items-center justify-center text-sm font-semibold gap-3 shadow-md">
          Enroll Course - $55
          <span className="bg-white text-black w-8 h-8 rounded-full flex items-center justify-center">
            <ArrowRight size={18} />
          </span>
        </button>
      </div>
    </div>
  );
}

// Inner option row
PaymentSelection.Option = function PaymentOption({ name, label }) {
  return (
    <div className="w-[85%] mx-auto bg-white rounded-xl shadow p-4 flex items-center justify-between mt-3">
      <span className="text-[#1C1B1F] font-medium">{label}</span>
      <input type="radio" name={name} className="w-5 h-5" />
    </div>
  );
};

export default PaymentSelection;
