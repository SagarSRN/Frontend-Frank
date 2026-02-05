import React from "react"
import Sidebar from "./components/common/Sidebar"
import Navbar from "./components/common/Navbar"
import AppRoutes from "./routes/AppRoutes"

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6">
          <AppRoutes />
        </main>
      </div>
    </div>
  )
}

export default App
