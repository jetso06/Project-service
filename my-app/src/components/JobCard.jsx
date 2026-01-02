import React from "react";
import { Calendar, Clock, AlertTriangle, X } from "lucide-react";

export default function JobCard({
  leftColor = "#3F423F",
  jobTitle = "Tap Repair",
  workerName = "Keshavan",
  date = "March 20, 2021",
  time = "09.00 - 10.00 AM",
  price = "300 /-",
  statusText = "Active",        // NEW
  buttonLabel = "Complete Payment", // NEW
}) {
  return (
    <div className="mx-auto px-4">
      <div className="relative mt-4">

        {/* left strip */}
        <div
          className="absolute left-0 top-1 bottom-1 w-4 rounded-l-2xl"
          style={{ backgroundColor: leftColor }}
        />

        {/* card */}
        <div className="ml-4 bg-white rounded-2xl p-4 shadow-md overflow-hidden">
          <div className="flex justify-between items-start">
            <div>

              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold text-[#222233]">{jobTitle}</h2>
                <a className="text-xs text-sky-600">View</a>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#B9B1FF]" />
                <span className="text-sm text-gray-700">{workerName}</span>
              </div>

              <div className="text-sm text-green-600 mt-1">{statusText}</div>
            </div>

            <button className="text-gray-400">
              <X size={18} />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar size={16} className="text-red-500" />
              <span>{date}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Clock size={16} className="text-yellow-500" />
              <span>{time}</span>
            </div>
          </div>

          <div className="mt-3 text-sm text-gray-700">Amount : {price}</div>

          <div className="mt-2 flex items-center gap-2 text-sm text-red-500">
            <AlertTriangle size={16} />
            <span>Additional Requirements</span>
          </div>

          <div className="mt-4">
            <button className="w-full bg-green-600 text-white rounded-full py-2 text-sm font-medium shadow">
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
