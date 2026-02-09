import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getUploadStatus, getEstimate, downloadEstimatePDF } from "../services/api"

const ProjectSummary = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    let timer

    const pollStatus = async () => {
      try {
        const statusRes = await getUploadStatus(id)

        if (statusRes.data.status === "completed") {
          const estimateRes = await getEstimate(id)
          setData(estimateRes.data)
          setLoading(false)
          clearInterval(timer)
        }
      } catch (err) {
        console.error(err)
        clearInterval(timer)
        setLoading(false)
      }
    }

    pollStatus()
    timer = setInterval(pollStatus, 3000)

    return () => clearInterval(timer)
  }, [id])

  const handleDownloadPDF = async () => {
    try {
      setDownloading(true)
      const response = await downloadEstimatePDF(id)
      
      // Create a blob from the response
      const blob = new Blob([response.data], { type: 'application/pdf' })
      
      // Create a temporary URL for the blob
      const url = window.URL.createObjectURL(blob)
      
      // Create a temporary link and trigger download
      const link = document.createElement('a')
      link.href = url
      link.download = `estimate_${data?.project?.name || 'project'}.pdf`
      document.body.appendChild(link)
      link.click()
      
      // Cleanup
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("PDF download failed:", err)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-center">
        <p className="text-lg font-semibold">Processing plan… ⏳</p>
        <p className="text-gray-500">Reading DXF & generating estimate</p>
      </div>
    )
  }

  if (!data) {
    return <p className="p-6 text-red-500">No data found</p>
  }

  const { project, summary, rooms } = data

  return (
    <div className="p-6 space-y-8">
      <div className="bg-white p-6 rounded shadow flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <p>Built-up Area: {project.builtup_area || 0} sqm</p>
        </div>
        <button
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {downloading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              Downloading...
            </>
          ) : (
            <>
              📄 Download PDF
            </>
          )}
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Detected Rooms</h2>

        {rooms.length === 0 ? (
          <p>No rooms detected</p>
        ) : (
          <table className="w-full border text-sm">
            <thead>
              <tr>
                <th className="border p-2">Room</th>
                <th className="border p-2">Tiles sqm</th>
                <th className="border p-2">Cost</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r, i) => (
                <tr key={i}>
                  <td className="border p-2">{r.room}</td>
                  <td className="border p-2">{r.tiles_sqm}</td>
                  <td className="border p-2">₹ {r.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Tiles sqm" value={summary.total_tiles_sqm} />
        <Stat title="Paint sqm" value={summary.total_paint_sqm} />
        <Stat title="Cement Bags" value={summary.cement_bags} />
        <Stat title="Sand (tons)" value={summary.sand_tons} />
      </div>

      <div className="bg-green-50 p-6 text-center rounded">
        <p className="text-xl font-bold">
          Total Cost: ₹ {summary.total_cost}
        </p>
      </div>
    </div>
  )
}

const Stat = ({ title, value }) => (
  <div className="bg-white p-4 rounded shadow text-center">
    <p className="text-gray-500">{title}</p>
    <p className="text-xl font-bold">{value || 0}</p>
  </div>
)

export default ProjectSummary
