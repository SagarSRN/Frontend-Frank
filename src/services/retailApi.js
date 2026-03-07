import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Projects
export const getRetailProjects = async () => {
  const response = await axios.get(`${API_BASE_URL}/projects/`, {
    params: { project_type: 'RETAIL' }
  });
  return response.data;
};

export const getProject = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/projects/${id}/`);
  return response.data;
};

export const createRetailProject = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/projects/`, {
    ...data,
    project_type: 'RETAIL'
  });
  return response.data;
};

// Upload
export const uploadDXF = async (projectId, file, scale = 'mm') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('project_id', projectId);
  formData.append('scale', scale);
  formData.append('file_type', 'dxf');

  const response = await axios.post(`${API_BASE_URL}/uploads/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const checkUploadStatus = async (projectId) => {
  const response = await axios.get(`${API_BASE_URL}/projects/${projectId}/upload-status/`);
  return response.data;
};

// Materials
export const getCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/retail/categories/`);
  return response.data;
};

export const getMaterials = async (categoryId = null) => {
  const params = categoryId ? { category: categoryId } : {};
  const response = await axios.get(`${API_BASE_URL}/retail/materials/`, { params });
  return response.data;
};

// Components
export const getComponents = async (projectId) => {
  const response = await axios.get(`${API_BASE_URL}/retail/components/`, {
    params: { project: projectId }
  });
  return response.data;
};

// Estimates
export const getRetailEstimate = async (projectId) => {
  const response = await axios.get(`${API_BASE_URL}/retail/estimates/`, {
    params: { project_id: projectId }
  });
  return response.data.length > 0 ? response.data[0] : null;
};

export const getEstimateByCategory = async (estimateId) => {
  const response = await axios.get(
    `${API_BASE_URL}/retail/estimates/${estimateId}/by_category/`
  );
  return response.data;
};

// Export
export const downloadPDF = async (estimateId) => {
  const response = await axios.get(
    `${API_BASE_URL}/retail/estimates/${estimateId}/download_pdf/`,
    { responseType: 'blob' }
  );
  
  // Create download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `estimate_${estimateId}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const downloadExcel = async (estimateId) => {
  const response = await axios.get(
    `${API_BASE_URL}/retail/estimates/${estimateId}/download_excel/`,
    { responseType: 'blob' }
  );
  
  // Create download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `estimate_${estimateId}.xlsx`);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export default {
  getRetailProjects,
  getProject,
  createRetailProject,
  uploadDXF,
  checkUploadStatus,
  getCategories,
  getMaterials,
  getComponents,
  getRetailEstimate,
  getEstimateByCategory,
  downloadPDF,
  downloadExcel,
};