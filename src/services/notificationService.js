import api from "./api";

const notificationService = {
  // User notifications
  getAll: async () => {
    const response = await api.get("/api/notifications/");
    return response.data;
  },

  markAsRead: async (notificationId) => {
    const response = await api.patch(
      `/api/notifications/${notificationId}/read/`
    );
    return response.data;
  },

  markAllAsRead: async () => {
    const response = await api.post(
      "/api/notifications/read-all/"
    );
    return response.data;
  },

  // User feedback
  submitFeedback: async (feedbackData) => {
    const response = await api.post(
      "/api/notifications/feedback/",
      feedbackData
    );
    return response.data;
  },

  // Admin feedback management
  getAllFeedback: async () => {
    const response = await api.get(
      "/api/notifications/admin/feedback/"
    );
    return response.data;
  },

  replyToFeedback: async (feedbackId, adminReply) => {
    const response = await api.patch(
      `/api/notifications/admin/feedback/${feedbackId}/reply/`,
      { admin_reply: adminReply }
    );
    return response.data;
  },

  deleteFeedback: async (feedbackId) => {
    const response = await api.delete(
      `/api/notifications/admin/feedback/${feedbackId}/`
    );
    return response.data;
  },

  // Admin announcements
  sendAnnouncement: async (announcementData) => {
    const response = await api.post(
      "/api/notifications/admin/announcements/",
      announcementData
    );
    return response.data;
  },
};

export default notificationService;