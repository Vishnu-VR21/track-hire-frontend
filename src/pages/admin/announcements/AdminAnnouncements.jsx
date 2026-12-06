import { useState } from "react";
import {
  Megaphone,
  Send,
  AlertCircle,
  CheckCircle2,
  Users,
  Info,
} from "lucide-react";

import adminService from "../../../services/adminService";

export default function AdminAnnouncements() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedMessage = message.trim();

    if (!trimmedTitle || !trimmedMessage) {
      setError("Both title and message are required.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to send this announcement to all active accounts? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      setSending(true);
      setError("");
      setSuccess("");

      const response = await adminService.sendAnnouncement({
        title: trimmedTitle,
        message: trimmedMessage,
      });

      setSuccess(
        `${response.recipients_count} active accounts received the announcement.`,
      );

      setTitle("");
      setMessage("");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Failed to send announcement. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#28242A]">Announcements</h1>
        <p className="mt-1 text-sm text-[#77716D]">
          Send updates to all active accounts.
        </p>
      </div>

      {/* Announcement Form */}
      <div className="rounded-2xl border border-[#E5D8C7] bg-white p-5 sm:p-6">
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <p>{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="announcement-title"
              className="mb-2 block text-sm font-semibold text-[#28242A]"
            >
              Announcement Title
            </label>

            <input
              id="announcement-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={255}
              placeholder="Enter announcement title"
              disabled={sending}
              required
              className="w-full rounded-xl border border-[#E5D8C7] bg-white px-4 py-2.5 text-sm text-[#28242A] outline-none transition placeholder:text-[#A59B91] focus:border-[#C76B4A] focus:ring-2 focus:ring-[#C76B4A]/10 disabled:opacity-60"
            />

            <p className="mt-1 text-right text-xs text-[#8A817A]">
              {title.length}/255
            </p>
          </div>

          <div>
            <label
              htmlFor="announcement-message"
              className="mb-2 block text-sm font-semibold text-[#28242A]"
            >
              Announcement Message
            </label>

            <textarea
              id="announcement-message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your announcement here..."
              disabled={sending}
              required
              className="w-full resize-y rounded-xl border border-[#E5D8C7] bg-white px-4 py-3 text-sm leading-6 text-[#28242A] outline-none transition placeholder:text-[#A59B91] focus:border-[#C76B4A] focus:ring-2 focus:ring-[#C76B4A]/10 disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-[#EEE7DE] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#77716D]">
              <Users size={17} className="text-[#85866B]" />
              All active accounts
            </div>

            <button
              type="submit"
              disabled={sending || !title.trim() || !message.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#28242A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#403A3D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
              {sending ? "Sending..." : "Send Announcement"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
