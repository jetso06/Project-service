import React from "react";
import { Copy } from "lucide-react";

export default function ReceiptDetails() {
  return (
    <div className="w-[85%] mx-auto px-4 pb-10 bg-white">
      
      {/* Illustration */}
      <div className="flex justify-center mt-6">
        <img
          src="/images/payment_success.png"
          alt="success"
          className="w-32 h-auto"
        />
      </div>

      {/* Barcode */}
      <div className="flex flex-col items-center mt-6">
        <img
          src="/images/barcode.png"
          alt="barcode"
          className="w-[230px] h-auto"
        />
        <div className="text-[11px] text-gray-700 mt-2">
          25234567 &nbsp;&nbsp;&nbsp; 28646345
        </div>
      </div>

      {/* Info List */}
      <div className="mt-8 text-[14px]">
        
        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Name</span>
          <span className="text-gray-700">Scott R. Shoemake</span>
        </div>

        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Email ID</span>
          <span className="text-gray-700 truncate">
            shoemake.redial@gmail.com
          </span>
        </div>

        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Course</span>
          <span className="text-gray-700 truncate">
            3d Character Illustration Cre..
          </span>
        </div>

        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Category</span>
          <span className="text-gray-700">Web Development</span>
        </div>

        <div className="flex justify-between items-center py-2">
          <span className="font-semibold text-[#333]">TransactionID</span>
          <span className="text-gray-700 flex items-center gap-2">
            SK345680976
            <Copy size={16} className="text-gray-600" />
          </span>
        </div>

        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Price</span>
          <span className="text-gray-700">$55.00</span>
        </div>

        <div className="flex justify-between py-2">
          <span className="font-semibold text-[#333]">Date</span>
          <span className="text-gray-700">Nov 20, 202X / 15:45</span>
        </div>

        <div className="flex justify-between items-center py-2">
          <span className="font-semibold text-[#333]">Status</span>
          <span className="px-3 py-[2px] bg-[#0FA37F] text-white text-[12px] rounded-md">
            Paid
          </span>
        </div>

      </div>
    </div>
  );
}
