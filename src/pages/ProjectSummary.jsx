import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getUploadStatus, getEstimate } from "../services/api"

const ProjectSummary = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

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
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <p>Built-up Area: {project.builtup_area || 0} sqm</p>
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
