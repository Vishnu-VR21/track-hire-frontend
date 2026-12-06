
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import authService from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(user);
  const isAdmin = Boolean(user?.is_staff || user?.is_superuser);

  // Restore the authenticated user when the app loads.
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("trackhire_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        localStorage.removeItem("trackhire_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);

    // Login response currently contains basic user fields.
    // Fetch the complete profile to obtain permission information.
    const currentUser = await authService.getCurrentUser();

    setUser(currentUser);

    return { ...response, user: currentUser };
  }, []);

  const register = useCallback(async (userData) => {
    return await authService.register(userData);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    const response = await authService.updateProfile(profileData);

    setUser(response.user);

    return response;
  }, []);

  const deleteAccount = useCallback(async (reason = "") => {
    try {
      return await authService.deleteAccount(reason);
    } finally {
      localStorage.removeItem("trackhire_token");
      setUser(null);
    }
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    updateProfile,
    deleteAccount,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
