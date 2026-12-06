import api from "./api";

const adminService = {
  // Get registered users (excluding staff and superusers)
  getAllUsers: async () => {
    const response = await api.get("/api/auth/admin/users/");
    return response.data;
  },

  // Get feedback and account deletion records
  getAllFeedback: async () => {
    const response = await api.get("/api/notifications/admin/feedback/");
    return response.data;
  },

  // Reply to feedback
  replyToFeedback: async (feedbackId, adminReply) => {
    const response = await api.patch(
      `/api/notifications/admin/feedback/${feedbackId}/reply/`,
      { admin_reply: adminReply }
    );
    return response.data;
  },

  // Delete feedback
  deleteFeedback: async (feedbackId) => {
    const response = await api.delete(
      `/api/notifications/admin/feedback/${feedbackId}/`
    );
    return response.data;
  },

  // Send announcement to all active users
  sendAnnouncement: async (announcementData) => {
    const response = await api.post(
      "/api/notifications/admin/announcements/",
      announcementData
    );
    return response.data;
  },
};

export default adminService;