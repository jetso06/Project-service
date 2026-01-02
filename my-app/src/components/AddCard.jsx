import React from "react";

export default function AddCard() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-60px)] w-full mx-auto px-5 pb-28">
      
      {/* Card Preview */}
      <div className="mt-6">
        <div className="bg-[#1E1F22] text-white p-6 rounded-2xl shadow-[0_8px_18px_rgba(0,0,0,0.25)]">
          {/* chip / brand */}
          <div className="w-12 h-8 bg-[#3A3C42] rounded-md mb-6 flex items-center justify-center">
            <div className="w-6 h-3 bg-[#7B7D84] rounded-sm"></div>
          </div>

          <div className="tracking-[0.22em] text-lg font-semibold leading-relaxed">
            1234  5678  8765  0876
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-gray-300">
            <div>
              VALID THRU
              <div className="text-sm font-semibold text-white">12/28</div>
            </div>
            <div className="text-sm font-medium">
              TIMMY C. HERNANDEZ
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="mt-8 space-y-5">
        <div>
          <label className="text-sm text-gray-700 mb-2 block">Card Name*</label>
          <input
            className="w-full rounded-xl p-4 bg-white border border-gray-200 shadow-sm"
            defaultValue="Belinda C. Cullen"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 mb-2 block">Card Number*</label>
          <input
            className="w-full rounded-xl p-4 bg-white border border-gray-200 shadow-sm"
            defaultValue="**** **65  8765  3456"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-700 mb-2 block">Expiry Date*</label>
            <input
              className="w-full rounded-xl p-4 bg-white border border-gray-200 shadow-sm"
              defaultValue="12/28"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700 mb-2 block">CVV*</label>
            <input
              className="w-full rounded-xl p-4 bg-white border border-gray-200 shadow-sm"
              defaultValue="***"
            />
          </div>
        </div>
      </div>

      {/* Bottom Button - always sticks bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%]">
        <button className="w-full bg-[#1E1F22] text-white py-4 rounded-full flex items-center justify-between px-6 shadow-[0_8px_18px_rgba(0,0,0,0.25)]">
          <span className="text-base font-medium">Add New Card</span>
          <span className="w-10 h-10 rounded-full bg-white text-[#1E1F22] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="M12 5l7 7-7 7"/>
            </svg>
          </span>
        </button>
      </div>

    </div>
  );
}
