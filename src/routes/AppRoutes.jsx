import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import pages - MAKE SURE THESE FILES EXIST!
// If any of these imports fail, comment them out temporarily

// Landing page
import Home from '../pages/Home';

// Residential pages (existing)
import Dashboard from '../pages/Dashboard';
import Projects from '../pages/Projects';
import UploadPlan from '../pages/UploadPlan';
import Estimate from '../pages/Estimate';
import Reports from '../pages/Reports';
import ProjectSummary from '../pages/ProjectSummary';

// Retail pages (new)
import RetailProjects from '../pages/retail/RetailProjects';
import RetailUpload from '../pages/retail/RetailUpload';
import RetailSummary from '../pages/retail/RetailSummary';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Home />} />
      
      {/* Residential Routes */}
      <Route path="/residential/dashboard" element={<Dashboard />} />
      <Route path="/residential/projects" element={<Projects />} />
      <Route path="/residential/projects/:id/summary" element={<ProjectSummary />} />
      <Route path="/residential/upload-plan" element={<UploadPlan />} />
      <Route path="/residential/estimate" element={<Estimate />} />
      <Route path="/residential/reports" element={<Reports />} />
      
      {/* Retail Routes */}
      <Route path="/retail/projects" element={<RetailProjects />} />
      <Route path="/retail/projects/:id/upload" element={<RetailUpload />} />
      <Route path="/retail/projects/:id/summary" element={<RetailSummary />} />
      
      {/* Legacy Routes (backward compatibility) */}
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id/summary" element={<ProjectSummary />} />
      <Route path="/upload-plan" element={<UploadPlan />} />
      <Route path="/estimate" element={<Estimate />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
};

export default AppRoutes;