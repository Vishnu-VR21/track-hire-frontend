
import api from "./api";

const applicationService = {
  // Applications
  getAll: async (params = {}) => {
    const response = await api.get("/api/applications/", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/applications/${id}/`);
    return response.data;
  },

  create: async (applicationData) => {
    const response = await api.post("/api/applications/", applicationData);
    return response.data;
  },

  update: async (id, applicationData) => {
    const response = await api.patch(
      `/api/applications/${id}/`,
      applicationData
    );
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/applications/${id}/`);
    return response.data;
  },

  // Application status history
  getStatusHistory: async (applicationId) => {
    const response = await api.get(
      `/api/applications/${applicationId}/history/`
    );
    return response.data;
  },

  // Follow-ups
  getFollowUps: async (applicationId) => {
    const response = await api.get(
      `/api/applications/${applicationId}/followups/`
    );
    return response.data;
  },

  completeFollowUp: async (applicationId, followUpId, notes = "") => {
    const response = await api.post(
      `/api/applications/${applicationId}/followups/${followUpId}/complete/`,
      { notes }
    );
    return response.data;
  },

  generateFollowUpEmail: async (applicationId) => {
    const response = await api.post(
      `/api/applications/${applicationId}/generate-followup-email/`
    );
    return response.data;
  },

  generateInterviewFollowUpEmail: async (applicationId) => {
    const response = await api.post(
      `/api/applications/${applicationId}/generate-interview-followup-email/`
    );
    return response.data;
  },

  // HR contacts
  getHRContacts: async (applicationId) => {
    const response = await api.get(
      `/api/applications/${applicationId}/hr-contacts/`
    );
    return response.data;
  },

  createHRContact: async (applicationId, contactData) => {
    const response = await api.post(
      `/api/applications/${applicationId}/hr-contacts/`,
      contactData
    );
    return response.data;
  },

  updateHRContact: async (contactId, contactData) => {
    const response = await api.patch(
      `/api/applications/hr-contacts/${contactId}/`,
      contactData
    );
    return response.data;
  },

  deleteHRContact: async (contactId) => {
    const response = await api.delete(
      `/api/applications/hr-contacts/${contactId}/`
    );
    return response.data;
  },
};

export default applicationService;
