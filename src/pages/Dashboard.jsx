import React from "react"

const stats = [
  { title: "Total Projects", value: "12" },
  { title: "Total Cost", value: "₹ 2.4 Cr" },
  { title: "Civil Cost", value: "₹ 1.6 Cr" },
  { title: "Interior Cost", value: "₹ 80 L" },
]

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm p-5 border"
          >
            <p className="text-sm text-gray-500">
              {item.title}
            </p>
            <p className="text-2xl font-semibold mt-2 text-gray-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Placeholder section */}
      <div className="bg-white rounded-lg p-6 border shadow-sm">
        <h2 className="text-lg font-semibold text-gray-700">
          Project Summary
        </h2>
        <p className="text-gray-500 mt-2">
          Project-wise estimation summary will appear here.
        </p>
      </div>
    </div>
  )
}

export default Dashboard
