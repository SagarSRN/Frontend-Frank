import React, { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { downloadEstimatePDF } from "../services/api"

const Estimate = () => {
  const { projectId } = useParams()  // Get from URL if using route: /projects/:projectId/estimate
  const [estimateData, setEstimateData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [downloadingExcel, setDownloadingExcel] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    fetchEstimateData()
  }, [projectId])

  const fetchEstimateData = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate-detailed/`)
      const data = await response.json()
      setEstimateData(data)
    } catch (error) {
      console.error("Error fetching estimate:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    try {
      setDownloading(true)
      const response = await downloadEstimatePDF(projectId || 2)
      
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `estimate_${estimateData?.project?.name || 'project'}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("PDF download failed:", error)
      alert("Failed to download PDF")
    } finally {
      setDownloading(false)
    }
  }

  const handleDownloadExcel = async () => {
    try {
      setDownloadingExcel(true)
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/estimate/download-excel/`
      )
      
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `estimate_${estimateData?.project?.name || 'project'}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Excel download failed:", error)
      alert("Failed to download Excel")
    } finally {
      setDownloadingExcel(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading estimate...</div>
      </div>
    )
  }

  if (!estimateData) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">No estimate found. Please upload a DXF file first.</p>
      </div>
    )
  }

  // Filter items by category
  const filteredItems = selectedCategory === 'All' 
    ? estimateData.line_items
    : estimateData.line_items.filter(item => item.category === selectedCategory)

  // Get unique categories
  const categories = ['All', ...new Set(estimateData.line_items.map(item => item.category))]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Project Estimate
          </h1>
          <p className="text-gray-600">{estimateData.project.name}</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleDownloadExcel}
            disabled={downloadingExcel}
            className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100 disabled:opacity-50"
          >
            {downloadingExcel ? 'Downloading...' : 'Download Excel'}
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="px-4 py-2 text-sm bg-gray-800 text-white rounded-md hover:bg-gray-700 disabled:opacity-50"
          >
            {downloading ? 'Downloading...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border rounded-lg shadow-sm p-4">
        <div className="flex gap-2">
          <span className="font-medium text-gray-700">Filter by Category:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1 rounded-md text-sm ${
                selectedCategory === cat
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(estimateData.summary.category_wise).map(([category, cost]) => (
          <div key={category} className="bg-white border rounded-lg shadow-sm p-4">
            <p className="text-sm text-gray-600">{category}</p>
            <p className="text-xl font-bold text-gray-800">₹ {cost.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Estimate Table */}
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Item</th>
                <th className="px-4 py-3 text-left">Room</th>
                <th className="px-4 py-3 text-right">Quantity</th>
                <th className="px-4 py-3 text-left">Unit</th>
                <th className="px-4 py-3 text-right">Rate (₹)</th>
                <th className="px-4 py-3 text-right">Amount (₹)</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                    No items found for this category
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.category === 'Civil' ? 'bg-blue-100 text-blue-800' :
                        item.category === 'Interior' ? 'bg-green-100 text-green-800' :
                        item.category === 'Electrical' ? 'bg-yellow-100 text-yellow-800' :
                        item.category === 'Painting' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {item.item_name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {item.room || '-'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {item.quantity.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      {item.unit}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {item.rate.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ₹ {item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Total Section */}
      <div className="flex justify-end">
        <div className="bg-white border rounded-lg shadow-sm p-4 w-full max-w-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span>₹ {estimateData.summary.total_cost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">GST (18%)</span>
            <span>₹ {estimateData.summary.gst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-2">
            <span>Grand Total</span>
            <span>₹ {estimateData.summary.grand_total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Materials Summary */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Materials Required</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600">Floor Tiles</p>
            <p className="text-lg font-bold">{estimateData.materials.tiles_sqm} sqm</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Paint Area</p>
            <p className="text-lg font-bold">{estimateData.materials.paint_sqm} sqm</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Cement</p>
            <p className="text-lg font-bold">{estimateData.materials.cement_bags} bags</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Sand</p>
            <p className="text-lg font-bold">{estimateData.materials.sand_tons} tons</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Estimate
