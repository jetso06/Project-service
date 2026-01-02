import React from "react";

export default function BookingUserInfo({
  name = "Nazrul Islam",
  service = "Electrification",
  imageUrl = null,
}) {
  return (
    <div className="w-[85%] flex items-center gap-3">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-300 flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt="User" className="w-full h-full object-cover" />
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-gray-600">
            <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" fill="#6B7280" />
            <path d="M4 20.5a8 8 0 0116 0" fill="#6B7280" />
          </svg>
        )}
      </div>

      <div>
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-xs text-gray-600">{service}</div>
      </div>
    </div>
  );
}
