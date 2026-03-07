import axios from "axios"

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache'
  }
})

/* -------------------------
   UPLOAD
------------------------- */
export const uploadPlan = (formData) => {
  // Store the project ID for later use
  const projectId = formData.get('project')
  if (projectId) {
    localStorage.setItem('currentProjectId', projectId)
    console.log(`Uploading to Project ID: ${projectId}`)
  }
  
  return api.post("uploads/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
}

/* -------------------------
   STATUS
------------------------- */
export const getUploadStatus = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/upload-status/?_t=${timestamp}`)
}

/* -------------------------
   ESTIMATE
------------------------- */
export const getEstimate = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/estimate/?_t=${timestamp}`)
}

/* -------------------------
   DETAILED ESTIMATE
------------------------- */
export const getEstimateDetailed = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/estimate-detailed/?_t=${timestamp}`)
}

/* -------------------------
   ESTIMATE BY CATEGORY
------------------------- */
export const getEstimateByCategory = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/estimate-by-category/?_t=${timestamp}`)
}

/* -------------------------
   PDF DOWNLOAD
------------------------- */
export const downloadEstimatePDF = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/estimate/download-pdf/?_t=${timestamp}`, {
    responseType: 'blob',
  })
}

/* -------------------------
   EXCEL DOWNLOAD
------------------------- */
export const downloadEstimateExcel = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/estimate/download-excel/?_t=${timestamp}`, {
    responseType: 'blob',
  })
}

/* -------------------------
   DXF ANALYSIS
------------------------- */
export const getDXFAnalysis = (projectId) => {
  const timestamp = new Date().getTime()
  return api.get(`projects/${projectId}/dxf-analysis/?_t=${timestamp}`)
}

/* -------------------------
   HELPER: Get Current Project ID
------------------------- */
export const getCurrentProjectId = () => {
  return localStorage.getItem('currentProjectId') || '2'
}

/* -------------------------
   HELPER: Set Current Project ID
------------------------- */
export const setCurrentProjectId = (projectId) => {
  localStorage.setItem('currentProjectId', projectId.toString())
  console.log(`Current Project ID set to: ${projectId}`)
}

export default api
