import api from "./api";

export const getProjectSummary = async (projectId) => {
  const res = await api.get(`projects/${projectId}/estimate/`);
  return res.data;
};
