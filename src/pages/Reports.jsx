import React from "react"

const Reports = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Reports
        </h1>

        <div className="flex gap-3">
  <button className="btn-outline">
    Download Excel
  </button>
  <button className="btn-primary">
    Download PDF
  </button>
</div>
      </div>

      {/* Project Summary */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Project Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Project Name</p>
            <p className="font-medium text-gray-800">
              Franko Villa – Mumbai
            </p>
          </div>

          <div>
            <p className="text-gray-500">Project Type</p>
            <p className="font-medium text-gray-800">
              Civil + Interior
            </p>
          </div>

          <div>
            <p className="text-gray-500">Prepared By</p>
            <p className="font-medium text-gray-800">
              Franko & Julia
            </p>
          </div>
        </div>
      </div>

      {/* Cost Summary */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Cost Summary
        </h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Civil Cost</span>
            <span className="font-medium">₹ 1,60,00,000</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Interior Cost</span>
            <span className="font-medium">₹ 80,00,000</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹ 2,40,00,000</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">GST (18%)</span>
            <span className="font-medium">₹ 43,20,000</span>
          </div>

          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total Project Cost</span>
            <span>₹ 2,83,20,000</span>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Notes
        </h2>
        <p className="text-sm text-gray-600">
          This estimate is generated based on the uploaded drawings and standard
          rate cards. Final costs may vary based on site conditions and material
          selections.
        </p>
      </div>
    </div>
  )
}

export default Reports
