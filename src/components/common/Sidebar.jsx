import React from "react"
import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  FolderKanban,
  Upload,
  Calculator,
  FileText,
} from "lucide-react"

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition
     ${
       isActive
         ? "bg-gray-800 text-white"
         : "text-gray-700 hover:bg-gray-200"
     }`

  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <h1 className="text-xl font-bold mb-8">
        Franko & Julia
      </h1>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/projects" className={linkClass}>
          <FolderKanban size={18} />
          Projects
        </NavLink>

        <NavLink to="/upload-plan" className={linkClass}>
          <Upload size={18} />
          Upload Plan
        </NavLink>

        <NavLink to="/estimate" className={linkClass}>
          <Calculator size={18} />
          Estimate
        </NavLink>

        <NavLink to="/reports" className={linkClass}>
          <FileText size={18} />
          Reports
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
