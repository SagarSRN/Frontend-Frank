import React, { useState, useEffect } from "react"
import { useParams, useSearchParams } from "react-router-dom"
import { downloadEstimatePDF } from "../services/api"

const Estimate = () => {
  // Try to get projectId from multiple sources
  const { projectId: routeProjectId } = useParams()
  const [searchParams] = useSearchParams()
  const queryProjectId = searchParams.get('projectId')
  
  // Use projectId from: 1) route params, 2) query string, 3) localStorage, 4) default to 2
  const getProjectId = () => {
    if (routeProjectId) return routeProjectId
    if (queryProjectId) return queryProjectId
    
    // Try to get from localStorage (set during upload)
    const storedProjectId = localStorage.getItem('currentProjectId')
    if (storedProjectId) return storedProjectId
    
    return 2 // Fallback
  }
  
  const projectId = getProjectId()
  
  const [estimateData, setEstimateData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [downloadingExcel, setDownloadingExcel] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchEstimateData()
  }, [projectId])

  const fetchEstimateData = async () => {
    setLoading(true)
    setError(null)
    
    try {
      console.log(`Fetching estimate for Project ID: ${projectId}`)
      
      // Add cache-busting timestamp
      const timestamp = new Date().getTime()
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId}/estimate-detailed/?_t=${timestamp}`,
        {
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        }
      )
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      console.log('Estimate data received:', data)
      setEstimateData(data)
    } catch (error) {
      console.error("Error fetching estimate:", error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    try {
      setDownloading(true)
      const response = await downloadEstimatePDF(projectId)
      
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `estimate_${estimateData?.project?.name || `project_${projectId}`}.pdf`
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
      const timestamp = new Date().getTime()
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId}/estimate/download-excel/?_t=${timestamp}`
      )
      
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `estimate_${estimateData?.project?.name || `project_${projectId}`}.xlsx`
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

  const handleRefresh = () => {
    fetchEstimateData()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-lg font-semibold">Loading estimate...</div>
          <div className="text-sm text-gray-500 mt-2">Project ID: {projectId}</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-red-800 font-semibold">Error Loading Estimate</h3>
          <p className="text-red-600 mt-2">{error}</p>
          <button 
            onClick={handleRefresh}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!estimateData || !estimateData.line_items || estimateData.line_items.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <p className="text-yellow-800 font-semibold">No estimate found for Project {projectId}</p>
          <p className="text-yellow-600 mt-2">Please upload a DXF file first.</p>
          <button 
            onClick={handleRefresh}
            className="mt-4 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
          >
            Refresh
          </button>
        </div>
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
          <p className="text-sm text-gray-500">Project ID: {projectId}</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleRefresh}
            className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100"
          >
            🔄 Refresh
          </button>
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
        <div className="flex gap-2 flex-wrap">
          <span className="font-medium text-gray-700 mr-2">Filter by Category:</span>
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
      {estimateData.summary?.category_wise && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(estimateData.summary.category_wise).map(([category, cost]) => (
            <div key={category} className="bg-white border rounded-lg shadow-sm p-4">
              <p className="text-sm text-gray-600">{category}</p>
              <p className="text-xl font-bold text-gray-800">₹ {cost.toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}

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
      {estimateData.materials && (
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
      )}
    </div>
  )
}

export default Estimate
