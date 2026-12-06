
import api from "./api";

const interviewService = {
  getAllInterviews: async (params = {}) => {
    const response = await api.get("/api/applications/interviews/", {
      params,
    });
    return response.data;
  },

  getAll: async (applicationId) => {
    const response = await api.get(
      `/api/applications/${applicationId}/interviews/`
    );
    return response.data;
  },

  getById: async (applicationId, interviewId) => {
    const response = await api.get(
      `/api/applications/${applicationId}/interviews/${interviewId}/`
    );
    return response.data;
  },

  create: async (applicationId, interviewData) => {
    const response = await api.post(
      `/api/applications/${applicationId}/interviews/`,
      interviewData
    );
    return response.data;
  },

  update: async (applicationId, interviewId, interviewData) => {
    const response = await api.patch(
      `/api/applications/${applicationId}/interviews/${interviewId}/`,
      interviewData
    );
    return response.data;
  },

  delete: async (applicationId, interviewId) => {
    const response = await api.delete(
      `/api/applications/${applicationId}/interviews/${interviewId}/`
    );
    return response.data;
  },

  complete: async (applicationId, interviewId) => {
    const response = await api.post(
      `/api/applications/${applicationId}/interviews/${interviewId}/complete/`
    );
    return response.data;
  },

  cancel: async (applicationId, interviewId) => {
    const response = await api.post(
      `/api/applications/${applicationId}/interviews/${interviewId}/cancel/`
    );
    return response.data;
  },
};

export default interviewService;
