import React from "react";

export default function BookingReceipt({
  date = "Jun 10, 2024",
  time = "9:41 AM",
  rows = [{ sl: 1, desc: "Bulb Change", qty: 1, price: 300 }],
  terms = "Valid up to 1 month",
  additional = ["Provide Ladder", "Bulb should be provided"],
}) {
  const grandTotal = rows.reduce((s, r) => s + r.qty * r.price, 0);

  return (
    <div className="w-[85%] mx-auto px-4">
      <div className="bg-white rounded-2xl shadow-md p-4 mt-4">
        <h3 className="text-sm font-medium mb-3">Appointment</h3>

        {/* date & time chips */}
        <div className="flex gap-3 mb-4">
          <div className="bg-gray-100 px-4 py-2 rounded-lg shadow-sm text-sm font-medium">
            {date}
          </div>
          <div className="bg-gray-100 px-4 py-2 rounded-lg shadow-sm text-sm font-medium">
            {time}
          </div>
        </div>

        {/* Invoice table */}
        <div className="bg-white rounded-md border border-gray-100 p-2">
          <div className="text-sm font-semibold text-gray-700 mb-2">Invoice</div>

          <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr className="text-left text-xs text-gray-500">
                <th className="pb-2">Sl.no</th>
                <th className="pb-2">Description</th>
                <th className="pb-2 text-center">Qty</th>
                <th className="pb-2 text-right">Price</th>
                <th className="pb-2 text-right">Total</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx} className="text-sm text-gray-700">
                  <td className="py-2">{r.sl}</td>
                  <td className="py-2">{r.desc}</td>
                  <td className="py-2 text-center">{r.qty}</td>
                  <td className="py-2 text-right">{r.price}</td>
                  <td className="py-2 text-right">{r.qty * r.price}</td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan="4" className="pt-3 text-right text-sm font-medium border-t border-gray-200">Grand Total</td>
                <td className="pt-3 text-right text-sm font-medium border-t border-gray-200">{grandTotal}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* terms */}
        <div className="mt-4 text-sm text-gray-600">
          <div className="font-medium">Terms and conditions</div>
          <div className="mt-1">{terms}</div>
        </div>

        {/* additional requirements */}
        <div className="mt-4 text-sm">
          <div className="flex items-center gap-2 text-red-600 font-medium">
            <div className="w-6 h-6 rounded-full flex items-center justify-center border border-red-400 text-red-500">!</div>
            <div>Additional Requirements</div>
          </div>

          <ul className="mt-2 ml-5 list-disc text-sm text-gray-700">
            {additional.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
