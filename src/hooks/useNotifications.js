
import { useCallback, useEffect, useState } from "react";
import notificationService from "../services/notificationService";

function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async () => {
    try {
      setError(null);

      const data = await notificationService.getAll();

      setNotifications(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load notifications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markAsRead = async (notificationId) => {
    try {
      await notificationService.markAsRead(notificationId);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, read_at: new Date().toISOString() }
            : notification
        )
      );
    } catch (err) {
      throw err;
    }
  };

  const markAllAsRead = async () => {
    await notificationService.markAllAsRead();

    const now = new Date().toISOString();

    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read_at: notification.read_at || now,
      }))
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read_at
  ).length;

  return {
    notifications,
    loading,
    error,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
}

export default useNotifications;
