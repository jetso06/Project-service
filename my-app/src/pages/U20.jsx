import React from "react";
import HeaderBar from "../components/HeaderBar";
import BookingReceipt from "../components/BookingReceipt";
import BookingUserInfo from "../components/BookingUserInfo"; // <<< ADDED
import { Clock, Calendar, Camera } from "lucide-react";

export default function U20() {
  return (
    <div className="w-full min-h-screen flex justify-center bg-white text-black">
      <div className="w-full  min-h-screen">

        <HeaderBar title="BOOKING DETAILS" showBack={true} showFilter={true} showSearch={true} />

        <div className="w-[85%] mx-auto px-4">
          <div className="bg-gray-100 rounded-2xl p-4 mt-4 shadow-sm">

            {/* Component 24 (User Info) */}
            <BookingUserInfo name="Nazrul Islam" service="Electrification" />



            {/* Booking id */}
            <div className="text-xs text-gray-500 mt-3">Booking Id : 12aa21w</div>

            {/* Title input */}
            <div className="mt-3">
              <label className="text-xs text-gray-600">Title</label>
              <input className="w-full mt-2 p-3 rounded-lg border border-gray-200 bg-white text-sm" defaultValue="Change Bulb" />
            </div>

            {/* Description */}
            <div className="mt-3">
              <label className="text-xs text-gray-600">Description</label>
              <textarea className="w-full mt-2 p-3 rounded-lg border border-gray-200 bg-white text-sm h-24" defaultValue="Filled dffdfd sdfsdfsddfsd" />
            </div>

            {/* Images & Videos input (simple) */}
            <div className="mt-3">
              <label className="text-xs text-gray-600">Images & Videos</label>
              <div className="mt-2 flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center">
                  <Camera size={18} className="text-gray-500" />
                </div>
                <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center">
                  <Camera size={18} className="text-gray-500" />
                </div>
                <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center">
                  <Camera size={18} className="text-gray-500" />
                </div>
                <button className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-600">+</button>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Availability</div>
                <div className="text-sm text-gray-600">Edit</div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                {/* From */}
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-500">From</div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg w-full">
                      <Calendar size={16} className="text-gray-600" />
                      <input type="date" className="bg-transparent text-sm w-full outline-none" defaultValue="2024-06-10" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-500">Time</div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg w-full">
                      <Clock size={16} className="text-gray-600" />
                      <input type="time" className="bg-transparent text-sm w-full outline-none" defaultValue="09:41" />
                    </div>
                  </div>
                </div>

                {/* To */}
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-500">To</div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg w-full">
                      <Calendar size={16} className="text-gray-600" />
                      <input type="date" className="bg-transparent text-sm w-full outline-none" defaultValue="2024-06-10" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-500">Time</div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg w-full">
                      <Clock size={16} className="text-gray-600" />
                      <input type="time" className="bg-transparent text-sm w-full outline-none" defaultValue="09:41" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reschedule button */}
            <div className="mt-4">
              <button className="w-full bg-[#111827] text-white rounded-full py-3 text-sm font-medium shadow">Reschedule Appointment</button>
            </div>
          </div>
        </div>

        {/* Booking Receipt / Invoice component (exact) */}
        <div className="mx-auto px-4">
          <BookingReceipt />
        </div>

        {/* Bottom action: Accept & Pay Full */}
        <div className="w-[85%] mx-auto px-4 mt-6 pb-8">
          <div className="flex items-center gap-3">
            <button className="flex-1 bg-[#111827] text-white rounded-full py-3 text-sm font-medium flex items-center justify-center">
              Accept &amp; Pay Full&nbsp;&nbsp;
              <span className="w-8 h-8 rounded-full bg-white text-[#111827] flex items-center justify-center">→</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
