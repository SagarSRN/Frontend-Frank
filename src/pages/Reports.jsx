import React, { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

const Reports = () => {
  const { projectId } = useParams()  // Or set a default
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchReportData()
  }, [projectId])

  const fetchReportData = async () => {
    try {
      // Fetch estimate details
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate-by-category/`
      )
      const categoryData = await response.json()

      // Fetch project details
      const projectResponse = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate-detailed/`
      )
      const projectData = await projectResponse.json()

      setReportData({
        ...categoryData,
        project: projectData.project
      })
    } catch (error) {
      console.error("Error fetching report:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate/download-pdf/`
      )
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `report_${reportData?.project?.name || 'project'}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
      alert("Failed to download PDF")
    }
  }

  const handleDownloadExcel = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate/download-excel/`
      )
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `report_${reportData?.project?.name || 'project'}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
      alert("Failed to download Excel")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading report...</div>
      </div>
    )
  }

  if (!reportData) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">No data available</p>
      </div>
    )
  }

  // Calculate percentages for each category
  const categoryPercentages = {}
  Object.entries(reportData.categories || {}).forEach(([key, value]) => {
    categoryPercentages[key] = ((value / reportData.subtotal) * 100).toFixed(1)
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Project Report
        </h1>

        <div className="flex gap-3">
          <button 
            onClick={handleDownloadExcel}
            className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100"
          >
            Download Excel
          </button>
          <button 
            onClick={handleDownloadPDF}
            className="px-4 py-2 text-sm bg-gray-800 text-white rounded-md hover:bg-gray-700"
          >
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
              {reportData.project?.name || 'N/A'}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Location</p>
            <p className="font-medium text-gray-800">
              {reportData.project?.location || 'N/A'}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Built-up Area</p>
            <p className="font-medium text-gray-800">
              {reportData.project?.builtup_area || 0} sqft
            </p>
          </div>
        </div>
      </div>

      {/* Category-wise Breakdown */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Cost Breakdown by Category
        </h2>

        <div className="space-y-4">
          {Object.entries(reportData.categories || {}).map(([category, cost]) => (
            <div key={category}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700 font-medium">{category}</span>
                <span className="text-gray-900 font-semibold">
                  ₹ {cost.toLocaleString()} ({categoryPercentages[category]}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${categoryPercentages[category]}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Summary */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Financial Summary
        </h2>

        <div className="space-y-3 text-sm">
          {Object.entries(reportData.categories || {}).map(([category, cost]) => (
            <div key={category} className="flex justify-between">
              <span className="text-gray-600">{category} Cost</span>
              <span className="font-medium">₹ {cost.toLocaleString()}</span>
            </div>
          ))}

          <div className="flex justify-between border-t pt-3">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹ {reportData.subtotal?.toLocaleString()}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">GST (18%)</span>
            <span className="font-medium">₹ {reportData.gst?.toLocaleString()}</span>
          </div>

          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total Project Cost</span>
            <span className="text-green-600">₹ {reportData.grand_total?.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Visual Cost Distribution */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Cost Distribution
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(reportData.categories || {}).map(([category, cost]) => (
            <div key={category} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 ${
                category === 'Civil' ? 'bg-blue-500' :
                category === 'Interior' ? 'bg-green-500' :
                category === 'Electrical' ? 'bg-yellow-500' :
                category === 'Painting' ? 'bg-purple-500' :
                category === 'Plumbing' ? 'bg-red-500' :
                'bg-gray-500'
              }`}>
                {categoryPercentages[category]}%
              </div>
              <p className="text-sm font-medium text-gray-700">{category}</p>
              <p className="text-xs text-gray-500">₹ {cost.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notes Section */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Important Notes
        </h2>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>• This estimate is generated based on the uploaded CAD drawings and standard rate cards.</li>
          <li>• Final costs may vary based on site conditions, material quality, and market fluctuations.</li>
          <li>• GST is calculated at 18% on the total cost.</li>
          <li>• Quantities are derived from automated DXF file analysis.</li>
          <li>• For detailed line item breakdown, please refer to the Estimate page.</li>
        </ul>
      </div>
    </div>
  )
}

export default Reports
