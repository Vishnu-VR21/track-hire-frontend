
import api from "./api";

const authService = {
  register: async (userData) => {
    const response = await api.post("/api/auth/register/", userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/api/auth/login/", credentials);

    const { token, user } = response.data;

    localStorage.setItem("trackhire_token", token);

    return { token, user };
  },

  logout: async () => {
    try {
      await api.post("/api/auth/logout/");
    } finally {
      localStorage.removeItem("trackhire_token");
    }
  },

  getCurrentUser: async () => {
    const response = await api.get("/api/auth/me/");
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.patch("/api/auth/me/", profileData);
    return response.data;
  },

  deleteAccount: async (reason = "") => {
    const response = await api.post("/api/auth/delete-account/", {
      reason,
    });

    localStorage.removeItem("trackhire_token");

    return response.data;
  },
};

export default authService;
