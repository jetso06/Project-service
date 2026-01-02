import React from "react";
import { Share2, Download, Printer } from "lucide-react";

export default function ReceiptMenuDropdown({ onClose }) {
  return (
    <div className="absolute top-14 right-4 z-50">
      <div className="bg-white w-40 rounded-xl shadow-xl py-2 border border-gray-200">
        
        {/* Share */}
        <button
          className="w-full flex items-center justify-between px-4 py-2 text-[14px] hover:bg-gray-100 transition"
          onClick={() => {
            console.log("Share clicked");
            onClose && onClose();
          }}
        >
          <span>Share</span>
          <Share2 size={16} />
        </button>

        {/* Download */}
        <button
          className="w-full flex items-center justify-between px-4 py-2 text-[14px] hover:bg-gray-100 transition"
          onClick={() => {
            console.log("Download clicked");
            onClose && onClose();
          }}
        >
          <span>Download</span>
          <Download size={18} />
        </button>

        {/* Print */}
        <button
          className="w-full flex items-center justify-between px-4 py-2 text-[14px] hover:bg-gray-100 transition"
          onClick={() => {
            console.log("Print clicked");
            onClose && onClose();
          }}
        >
          <span>Print</span>
          <Printer size={18} />
        </button>

      </div>
    </div>
  );
}
