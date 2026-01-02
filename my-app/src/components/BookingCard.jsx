import React from "react";
import { Calendar, Clock, AlertTriangle, X } from "lucide-react";

/**
 * BookingCard props:
 *  - variant: "waiting" | "scheduled"
 *  - leftColor: CSS color (string)
 *  - statusTextOverride?: string  // optional override for the small status text ("Booked"/"Scheduled")
 *  - actionTextOverride?: string  // optional override for the button label
 */
export default function BookingCard({
  variant = "waiting",
  leftColor = "#3F423F",
  statusTextOverride,
  actionTextOverride,
}) {
  const isWaiting = variant === "waiting";

  // default texts
  const statusText = statusTextOverride ?? (isWaiting ? "Booked" : "Scheduled");
  const actionText = actionTextOverride ?? (isWaiting ? "Waiting for Response" : "Accept and Pay Advance");

  return (
    <div className="mx-auto w-[85%] px-4">
      <div className="relative mt-4">
        {/* left strip */}
        <div
          className="absolute left-0 top-1 bottom-1 w-3 rounded-l-2xl"
          style={{ backgroundColor: leftColor }}
        />

        {/* card */}
        <div className="ml-4 bg-white rounded-2xl p-4 shadow-md overflow-hidden">
          {/* top row */}
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold text-[#222233]">Tap Repair</h2>
                <a className="text-xs text-sky-600">View</a>
              </div>

              {/* avatar dot + name */}
              <div className="flex items-center gap-2 mt-2">
                <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: "#B9B1FF" }} />
                <span className="text-sm text-gray-700">Keshavan</span>
              </div>

              <div className="text-sm text-gray-500 mt-1">{statusText}</div>
            </div>

            <button className="text-gray-400">
              <X size={18} />
            </button>
          </div>

          {/* date & time */}
          <div className="mt-3 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar size={16} className="text-red-500" />
              <span>March 20, 2021</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Clock size={16} className="text-yellow-500" />
              <span>09.00 - 10.00 AM</span>
            </div>
          </div>

          {/* scheduled-only details */}
          {!isWaiting && (
            <div className="mt-3">
              <div className="text-sm text-gray-700">Amount : 300 /-</div>
              <div className="mt-2 flex items-center gap-2 text-sm text-red-500">
                <AlertTriangle size={16} />
                <span>Additional Requirements</span>
              </div>
            </div>
          )}

          {/* action button */}
          <div className="mt-4">
            {isWaiting ? (
              <button className="w-full bg-[#111827] text-white rounded-full py-2 text-sm font-medium shadow">
                {actionText}
              </button>
            ) : (
              <button className="w-full bg-green-600 text-white rounded-full py-2 text-sm font-medium shadow flex items-center justify-center gap-3">
                <span>{actionText}</span>
                <span className="w-7 h-7 rounded-full bg-white text-green-700 flex items-center justify-center">→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
