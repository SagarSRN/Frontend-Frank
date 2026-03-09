import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// ============================================================================
// PROJECTS
// ============================================================================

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
  try {
    const payload = {
      name: data.name,
      description: data.description || '',
      project_type: 'RETAIL',
      location: data.location || ''  // REQUIRED FIELD!
    };
    
    const response = await axios.post(`${API_BASE_URL}/projects/`, payload);
    return response.data;
  } catch (error) {
    console.error('Create project error:', error.response?.data);
    throw error;
  }
};

// ============================================================================
// UPLOAD
// ============================================================================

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

// ============================================================================
// MATERIALS & CATEGORIES
// ============================================================================

export const getCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/retail/categories/`);
  return response.data;
};

export const getMaterials = async (categoryId = null) => {
  const params = categoryId ? { category: categoryId } : {};
  const response = await axios.get(`${API_BASE_URL}/retail/materials/`, { params });
  return response.data;
};

// ============================================================================
// COMPONENTS
// ============================================================================

export const getComponents = async (projectId) => {
  const response = await axios.get(`${API_BASE_URL}/retail/components/`, {
    params: { project: projectId }
  });
  return response.data;
};

// ============================================================================
// ESTIMATES
// ============================================================================

export const getRetailEstimate = async (projectId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/retail/estimates/`, {
      params: { project_id: projectId }
    });
    return response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error('Error fetching estimate:', error);
    return null;
  }
};

export const getEstimateByCategory = async (estimateId) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/retail/estimates/${estimateId}/by_category/`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching category data:', error);
    return [];
  }
};

// ============================================================================
// EXPORT (PDF & EXCEL)
// ============================================================================

export const downloadPDF = async (estimateId) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/retail/estimates/${estimateId}/download_pdf/`,
      { responseType: 'blob' }
    );
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `estimate_${estimateId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('PDF download error:', error);
    throw error;
  }
};

export const downloadExcel = async (estimateId) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/retail/estimates/${estimateId}/download_excel/`,
      { responseType: 'blob' }
    );
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `estimate_${estimateId}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Excel download error:', error);
    throw error;
  }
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