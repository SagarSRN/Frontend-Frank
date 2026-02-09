import axios from "axios"

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
})

/* -------------------------
   UPLOAD
------------------------- */
export const uploadPlan = (formData) =>
  api.post("uploads/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })

/* -------------------------
   STATUS
------------------------- */
export const getUploadStatus = (projectId) =>
  api.get(`projects/${projectId}/upload-status/`)

/* -------------------------
   ESTIMATE
------------------------- */
export const getEstimate = (projectId) =>
  api.get(`projects/${projectId}/estimate/`)

/* -------------------------
   PDF DOWNLOAD
------------------------- */
export const downloadEstimatePDF = (projectId) => {
  return api.get(`projects/${projectId}/estimate/download-pdf/`, {
    responseType: 'blob', // Important for file download
  })
}

export default api
