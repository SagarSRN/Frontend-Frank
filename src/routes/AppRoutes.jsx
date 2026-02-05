import { Routes, Route } from "react-router-dom"
import React from "react"

import Dashboard from "../pages/Dashboard"
import Projects from "../pages/Projects"
import UploadPlan from "../pages/UploadPlan"
import Estimate from "../pages/Estimate"
import Reports from "../pages/Reports"
import ProjectSummary from "../pages/ProjectSummary"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id/summary" element={<ProjectSummary />} />
      <Route path="/upload-plan" element={<UploadPlan />} />
      <Route path="/estimate" element={<Estimate />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  )
}

export default AppRoutes
