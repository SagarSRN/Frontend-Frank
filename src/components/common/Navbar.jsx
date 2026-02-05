import React from "react"

const Navbar = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h2 className="text-lg font-semibold text-gray-800">
        Cost Estimation System
      </h2>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center text-sm">
          A
        </div>
        <span className="text-sm text-gray-600">
          Admin
        </span>
      </div>
    </header>
  )
}

export default Navbar
