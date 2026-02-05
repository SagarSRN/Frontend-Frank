import React from "react"

const estimateData = [
  {
    id: 1,
    item: "Brickwork",
    category: "Civil",
    quantity: "120",
    unit: "sqm",
    rate: "550",
    amount: "66,000",
  },
  {
    id: 2,
    item: "Plaster",
    category: "Civil",
    quantity: "240",
    unit: "sqm",
    rate: "180",
    amount: "43,200",
  },
  {
    id: 3,
    item: "Flooring",
    category: "Interior",
    quantity: "95",
    unit: "sqm",
    rate: "1,200",
    amount: "1,14,000",
  },
  {
    id: 4,
    item: "Painting",
    category: "Interior",
    quantity: "310",
    unit: "sqm",
    rate: "150",
    amount: "46,500",
  },
]

const Estimate = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Project Estimate
        </h1>

        <div className="flex gap-3">
          <button className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100">
            Download Excel
          </button>
          <button className="px-4 py-2 text-sm bg-gray-800 text-white rounded-md hover:bg-gray-700">
            Download PDF
          </button>
        </div>
      </div>

      {/* Estimate Table */}
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Item</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-right">Quantity</th>
              <th className="px-4 py-3 text-left">Unit</th>
              <th className="px-4 py-3 text-right">Rate (₹)</th>
              <th className="px-4 py-3 text-right">Amount (₹)</th>
            </tr>
          </thead>

          <tbody>
            {estimateData.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">
                  {row.item}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {row.category}
                </td>
                <td className="px-4 py-3 text-right">
                  {row.quantity}
                </td>
                <td className="px-4 py-3">
                  {row.unit}
                </td>
                <td className="px-4 py-3 text-right">
                  {row.rate}
                </td>
                <td className="px-4 py-3 text-right font-semibold">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Section */}
      <div className="flex justify-end">
        <div className="bg-white border rounded-lg shadow-sm p-4 w-full max-w-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span>₹ 2,69,700</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">GST (18%)</span>
            <span>₹ 48,546</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-2">
            <span>Total</span>
            <span>₹ 3,18,246</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Estimate
