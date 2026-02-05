import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { uploadPlan } from "../services/api"

const UploadPlan = () => {
  const [file, setFile] = useState(null)
  const [unit, setUnit] = useState("mm")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const PROJECT_ID = 2 // 🔥 existing project

  const handleProcessPlan = async () => {
    if (!file) {
      alert("Please select a file")
      return
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("scale", unit)
    formData.append("project", PROJECT_ID)

    try {
      setLoading(true)

      await uploadPlan(formData)

      // ✅ Redirect immediately
      navigate(`/projects/${PROJECT_ID}/summary`)
    } catch (err) {
      console.error(err)
      alert("Upload failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Upload Plan</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <select value={unit} onChange={(e) => setUnit(e.target.value)}>
        <option value="mm">Millimeter</option>
        <option value="m">Meter</option>
      </select>

      <button
        onClick={handleProcessPlan}
        disabled={loading}
        className="px-4 py-2 bg-black text-white"
      >
        {loading ? "Uploading..." : "Process Plan"}
      </button>
    </div>
  )
}

export default UploadPlan
