import React, { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

const DXFAnalysis = () => {
  const { projectId } = useParams()
  const [analysisData, setAnalysisData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalysisData()
  }, [projectId])

  const fetchAnalysisData = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId || 2}/dxf-analysis/`
      )
      const data = await response.json()
      setAnalysisData(data)
    } catch (error) {
      console.error("Error fetching DXF analysis:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading DXF analysis...</div>
      </div>
    )
  }

  if (!analysisData) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">No DXF file found for this project</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">DXF File Analysis</h1>

      {/* File Information */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          📄 File Information
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-500">File Name</p>
            <p className="font-medium text-gray-800">{analysisData.file_info.file_name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">File Type</p>
            <p className="font-medium text-gray-800">{analysisData.file_info.file_type.toUpperCase()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Scale</p>
            <p className="font-medium text-gray-800">{analysisData.file_info.scale}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className={`font-medium ${analysisData.file_info.processed ? 'text-green-600' : 'text-yellow-600'}`}>
              {analysisData.file_info.processed ? '✓ Processed' : '⏳ Processing'}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t">
          <p className="text-sm text-gray-500">Uploaded</p>
          <p className="font-medium text-gray-800">
            {new Date(analysisData.file_info.uploaded_at).toLocaleString()}
          </p>
        </div>
      </div>

      {/* DXF Technical Details */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          🔧 DXF Technical Details
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">
              {analysisData.dxf_info.polylines}
            </div>
            <p className="text-sm text-gray-600 mt-1">Polylines/Boundaries</p>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600">
              {analysisData.dxf_info.text_labels}
            </div>
            <p className="text-sm text-gray-600 mt-1">Text Labels</p>
          </div>

          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">
              {analysisData.dxf_info.total_entities}
            </div>
            <p className="text-sm text-gray-600 mt-1">Total Entities</p>
          </div>

          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-3xl font-bold text-yellow-600">
              {analysisData.dxf_info.lines}
            </div>
            <p className="text-sm text-gray-600 mt-1">Lines</p>
          </div>

          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-3xl font-bold text-red-600">
              {analysisData.dxf_info.circles}
            </div>
            <p className="text-sm text-gray-600 mt-1">Circles</p>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600">DXF Version</div>
            <div className="text-xl font-bold text-gray-700 mt-1">
              {analysisData.dxf_info.version}
            </div>
          </div>
        </div>
      </div>

      {/* Detection Results */}
      <div className="bg-white border rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-700">
            🏠 Room Detection Results
          </h2>
          <div className="text-2xl font-bold text-green-600">
            {analysisData.detection_results.total_rooms_detected} Rooms Detected
          </div>
        </div>

        {analysisData.detection_results.rooms.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No rooms detected in the DXF file
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analysisData.detection_results.rooms.map((room, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800">{room.name}</h3>
                    <p className="text-2xl font-bold text-blue-600 mt-2">
                      {room.area.toFixed(2)} m²
                    </p>
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                    Room {index + 1}
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t">
                  <p className="text-xs text-gray-500">Position (CAD coordinates)</p>
                  <p className="text-sm text-gray-700 font-mono">
                    X: {room.position.x.toFixed(2)}, Y: {room.position.y.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Processing Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          ✅ Processing Summary
        </h2>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span>DXF file successfully uploaded and parsed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span>Found {analysisData.dxf_info.polylines} closed boundaries (potential rooms)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span>Found {analysisData.dxf_info.text_labels} text labels for room identification</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span>Successfully matched {analysisData.detection_results.total_rooms_detected} rooms with labels</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span>Cost estimates generated for all detected rooms</span>
          </div>
        </div>
      </div>

      {/* Helpful Tips */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-800 mb-2">💡 Tips for Better Detection</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Ensure all room boundaries are closed polylines</li>
          <li>• Add text labels inside each room for accurate identification</li>
          <li>• Use consistent units (mm or m) throughout the drawing</li>
          <li>• Avoid overlapping boundaries or duplicate text labels</li>
          <li>• Keep drawings clean - remove unnecessary layers or objects</li>
        </ul>
      </div>
    </div>
  )
}

export default DXFAnalysis
