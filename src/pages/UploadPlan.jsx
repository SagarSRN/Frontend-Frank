import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

const UploadPlan = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState(null)
  const [scale, setScale] = useState("mm")
  const navigate = useNavigate()

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    
    console.log("📄 File selected:", file)
    
    if (!file) {
      setError("No file selected")
      return
    }

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.dxf')) {
      setError("Please select a .dxf file")
      setSelectedFile(null)
      return
    }

    console.log("✅ Valid DXF file:", file.name)
    setSelectedFile(file)
    setError(null)
  }

  const handleUpload = async () => {
    console.log("\n" + "=".repeat(60))
    console.log("🚀 UPLOAD STARTED")
    console.log("=".repeat(60))

    if (!selectedFile) {
      console.log("❌ No file selected!")
      setError("Please select a file first")
      return
    }

    console.log("📄 File to upload:", selectedFile.name)
    console.log("   Size:", selectedFile.size, "bytes")
    console.log("   Type:", selectedFile.type)
    console.log("📏 Scale:", scale)

    setUploading(true)
    setError(null)

    try {
      // Create FormData
      const formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('project_id', '2')  // Hardcoded for now
      formData.append('scale', scale)

      console.log("📦 FormData created:")
      for (let pair of formData.entries()) {
        console.log(`   ${pair[0]}:`, pair[1])
      }

      console.log("\n🌐 Sending request to: http://127.0.0.1:8000/api/uploads/")

      // Send request
      const response = await fetch('http://127.0.0.1:8000/api/uploads/', {
        method: 'POST',
        body: formData,
        // DON'T set Content-Type header - let browser set it with boundary
      })

      console.log("📥 Response received:")
      console.log("   Status:", response.status)
      console.log("   Status Text:", response.statusText)

      // Try to parse response
      let data
      const contentType = response.headers.get("content-type")
      
      if (contentType && contentType.includes("application/json")) {
        data = await response.json()
        console.log("   Response data:", data)
      } else {
        const text = await response.text()
        console.log("   Response text:", text)
        data = { error: text }
      }

      if (!response.ok) {
        console.log("❌ Upload failed with status:", response.status)
        throw new Error(data.error || `Upload failed: ${response.statusText}`)
      }

      console.log("✅ Upload successful!")
      console.log("=".repeat(60) + "\n")

      // Navigate to project summary
      navigate(`/projects/${data.project || 2}/summary`)

    } catch (err) {
      console.error("❌ Upload error:", err)
      console.log("=".repeat(60) + "\n")
      setError(err.message || "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Upload Floor Plan</h1>

      {/* File Input */}
      <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
        <input
          type="file"
          accept=".dxf"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer block"
        >
          <div className="text-gray-600">
            {selectedFile ? (
              <>
                <p className="text-lg font-semibold text-green-600">
                  ✓ {selectedFile.name}
                </p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </>
            ) : (
              <>
                <p className="text-lg font-semibold">
                  Click to select DXF file
                </p>
                <p className="text-sm text-gray-500">
                  or drag and drop
                </p>
              </>
            )}
          </div>
        </label>
      </div>

      {/* Scale Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Drawing Scale
        </label>
        <select
          value={scale}
          onChange={(e) => setScale(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="mm">Millimeters (mm)</option>
          <option value="m">Meters (m)</option>
          <option value="cm">Centimeters (cm)</option>
          <option value="auto">Auto-detect</option>
        </select>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!selectedFile || uploading}
        className={`w-full py-3 px-4 rounded-md font-semibold ${
          !selectedFile || uploading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {uploading ? 'Uploading...' : 'Upload and Process'}
      </button>

      {/* Debug Info */}
      <div className="mt-6 p-4 bg-gray-100 rounded text-xs">
        <p className="font-semibold mb-2">Debug Info:</p>
        <p>Backend URL: http://127.0.0.1:8000/api/uploads/</p>
        <p>Selected File: {selectedFile ? selectedFile.name : 'None'}</p>
        <p>Scale: {scale}</p>
        <p>Check browser console (F12) for detailed logs</p>
      </div>
    </div>
  )
}

export default UploadPlan