import { useCallback, useEffect, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  RefreshCw,
  AlertCircle,
  Inbox,
  CalendarDays,
} from "lucide-react";
import notificationService from "../../../services/notificationService";

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatType(value) {
  if (!value) return "Notification";

  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function NotificationCard({ notification, onMarkAsRead, processingId }) {
  const isUnread = !notification.read_at;
  const isProcessing = processingId === notification.id;

  return (
    <article
      className={`rounded-2xl border p-5 transition ${
        isUnread
          ? "border-[#C76B4A]/30 bg-[#FFFCF7] shadow-sm"
          : "border-[#28242A]/10 bg-white"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            isUnread
              ? "bg-[#C76B4A]/10 text-[#B65C3D]"
              : "bg-[#F4EFE6] text-[#85866B]"
          }`}
        >
          <Bell size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-[#28242A]">
              {notification.title || "Notification"}
            </h3>

            {isUnread && (
              <span className="rounded-full bg-[#C76B4A]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#B65C3D]">
                New
              </span>
            )}
          </div>

          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-[#716C68]">
            {notification.message}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#85807A]">
              <span className="rounded-full bg-[#F4EFE6] px-2.5 py-1 font-medium">
                {formatType(notification.notification_type)}
              </span>

              <span className="flex items-center gap-1.5">
                <CalendarDays size={13} />
                {formatDate(notification.created_at)}
              </span>
            </div>

            {isUnread && (
              <button
                type="button"
                onClick={() => onMarkAsRead(notification)}
                disabled={isProcessing}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#28242A]/15 bg-white px-3 py-2 text-xs font-semibold text-[#514B46] shadow-sm transition hover:border-[#C76B4A] hover:bg-[#F4EFE6] hover:text-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check size={14} />
                {isProcessing ? "Updating..." : "Mark as Read"}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [markingAll, setMarkingAll] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchNotifications = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const data = await notificationService.getAll();

      setNotifications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
      setError("Unable to load notifications. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read_at,
  ).length;

  const handleMarkAsRead = async (notification) => {
    try {
      setProcessingId(notification.id);
      setError("");
      setSuccess("");

      await notificationService.markAsRead(notification.id);

      setNotifications((previous) =>
        previous.map((item) =>
          item.id === notification.id
            ? { ...item, read_at: new Date().toISOString() }
            : item,
        ),
      );

      setSuccess("Notification marked as read.");
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to update notification. Please try again.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0 || markingAll) return;

    try {
      setMarkingAll(true);
      setError("");
      setSuccess("");

      await notificationService.markAllAsRead();

      const readAt = new Date().toISOString();

      setNotifications((previous) =>
        previous.map((item) =>
          item.read_at ? item : { ...item, read_at: readAt },
        ),
      );

      setSuccess("All notifications marked as read.");
    } catch (err) {
      console.error("Failed to mark all notifications as read:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to update notifications. Please try again.",
      );
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#C76B4A]">Stay up to date</p>

          <h1 className="mt-1 text-3xl font-semibold text-[#28242A]">
            Notifications
          </h1>

          <p className="mt-2 text-xs text-[#85807A]">
            {loading
              ? "Loading notifications..."
              : error
                ? "Failed to load notifications"
                : `${notifications.length} notifications loaded`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fetchNotifications(true)}
            disabled={loading || refreshing || markingAll}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#28242A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#514B46] shadow-sm transition hover:border-[#C76B4A] hover:bg-[#FFFCF7] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0 || markingAll || loading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C76B4A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={16} />
            {markingAll ? "Updating..." : "Mark All as Read"}
          </button>
        </div>
      </div>

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} />
          {error}

          <button
            type="button"
            onClick={() => fetchNotifications(true)}
            className="ml-auto cursor-pointer font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="rounded-2xl border border-[#28242A]/10 bg-white p-10 text-center text-sm text-[#85807A]">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#28242A]/15 bg-white p-12 text-center">
            <Inbox size={34} className="mx-auto text-[#C76B4A]" />

            <h3 className="mt-4 font-semibold text-[#28242A]">
              You're all caught up
            </h3>

            <p className="mt-2 text-sm text-[#85807A]">
              You don't have any notifications yet. New updates will appear
              here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                processingId={processingId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
