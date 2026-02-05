import React from "react"

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="flex items-center gap-3 text-gray-600">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-800" />
        <span className="text-sm">{text}</span>
      </div>
    </div>
  )
}

export default Loader
