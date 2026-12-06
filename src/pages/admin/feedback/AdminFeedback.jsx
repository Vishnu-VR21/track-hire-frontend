import { useCallback, useEffect, useState } from "react";
import {
  MessageSquare,
  RefreshCw,
  Send,
  Trash2,
  UserRound,
  CalendarDays,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import adminService from "../../../services/adminService";

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [replyInputs, setReplyInputs] = useState({});
  const [submittingId, setSubmittingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [accountDeletions, setAccountDeletions] = useState([]);

  const fetchFeedback = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");
      setSuccessMessage("");

      const data = await adminService.getAllFeedback();

      if (
        !data ||
        !Array.isArray(data.feedback) ||
        !Array.isArray(data.account_deletions)
      ) {
        throw new Error("Invalid feedback response from the server.");
      }

      setFeedback(data.feedback);
      setAccountDeletions(data.account_deletions);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          err.message ||
          "Failed to load feedback.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const handleReplyChange = (id, value) => {
    setReplyInputs((previous) => ({
      ...previous,
      [id]: value,
    }));
  };

  const handleReply = async (item) => {
    const reply = (replyInputs[item.id] || "").trim();

    if (!reply) {
      setError("Please enter a reply before submitting.");
      return;
    }

    try {
      setSubmittingId(item.id);
      setError("");
      setSuccessMessage("");

      const updatedFeedback = await adminService.replyToFeedback(
        item.id,
        reply,
      );

      setFeedback((previous) =>
        previous.map((entry) =>
          entry.id === item.id ? updatedFeedback : entry,
        ),
      );

      setReplyInputs((previous) => ({
        ...previous,
        [item.id]: "",
      }));

      setSuccessMessage("Reply submitted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Failed to submit reply.",
      );
    } finally {
      setSubmittingId(null);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete this feedback from ${item.submitter || "Unknown User"}?`,
    );

    if (!confirmed) return;

    try {
      setDeletingId(item.id);
      setError("");
      setSuccessMessage("");

      await adminService.deleteFeedback(item.id);

      setFeedback((previous) =>
        previous.filter((entry) => entry.id !== item.id),
      );

      setSuccessMessage("Feedback deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Failed to delete feedback.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#28242A]">
            Feedback Management
          </h1>
          <p className="mt-1 text-sm text-[#77716D]">
            Review user feedback and respond to submissions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchFeedback(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5D8C7] bg-white px-4 py-2.5 text-sm font-semibold text-[#28242A] transition hover:bg-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="rounded-2xl border border-[#E5D8C7] bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#F4EFE6] p-3 text-[#C76B4A]">
            <MessageSquare size={22} />
          </div>

          <div>
            <p className="text-sm text-[#77716D]">Total Feedback</p>
            <p className="text-2xl font-bold text-[#28242A]">
              {feedback.length}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {successMessage && (
        <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p>{successMessage}</p>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#E5D8C7] bg-white p-10 text-center">
          <RefreshCw
            size={24}
            className="mx-auto animate-spin text-[#C76B4A]"
          />
          <p className="mt-3 text-sm text-[#77716D]">Loading feedback...</p>
        </div>
      ) : feedback.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CABC] bg-white px-6 py-14 text-center">
          <MessageSquare size={34} className="mx-auto text-[#A59B91]" />
          <h3 className="mt-4 font-semibold text-[#28242A]">No feedback yet</h3>
          <p className="mt-1 text-sm text-[#77716D]">
            User submissions will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {feedback.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E5D8C7] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-2 font-semibold text-[#28242A]">
                      <UserRound size={16} className="text-[#85866B]" />
                      {item.submitter || "Unknown User"}
                    </div>

                    {item.admin_reply ? (
                      <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                        Replied
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                        Awaiting reply
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-xs text-[#8A817A]">
                    <CalendarDays size={14} />
                    {formatDate(item.created_at)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  disabled={deletingId === item.id}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={15} />
                  {deletingId === item.id ? "Deleting..." : "Delete"}
                </button>
              </div>

              <div className="mt-5 rounded-xl bg-[#F8F5F0] p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#85866B]">
                  User Feedback
                </p>

                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#403A3D]">
                  {item.message}
                </p>
              </div>

              {item.admin_reply ? (
                <div className="mt-4 rounded-xl border border-green-100 bg-green-50/60 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-green-700">
                    Admin Reply
                  </p>

                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#403A3D]">
                    {item.admin_reply}
                  </p>

                  {item.replied_at && (
                    <p className="mt-2 text-xs text-[#77716D]">
                      Replied on {formatDate(item.replied_at)}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mt-5">
                  <label
                    htmlFor={`reply-${item.id}`}
                    className="mb-2 block text-sm font-semibold text-[#28242A]"
                  >
                    Write a Reply
                  </label>

                  <textarea
                    id={`reply-${item.id}`}
                    rows={3}
                    maxLength={5000}
                    value={replyInputs[item.id] || ""}
                    onChange={(event) =>
                      handleReplyChange(item.id, event.target.value)
                    }
                    placeholder="Write your response to this feedback..."
                    className="w-full resize-y rounded-xl border border-[#E5D8C7] bg-white px-4 py-3 text-sm text-[#28242A] outline-none transition placeholder:text-[#A59B91] focus:border-[#C76B4A] focus:ring-2 focus:ring-[#C76B4A]/10"
                  />

                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleReply(item)}
                      disabled={submittingId === item.id}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#28242A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#403A3D] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={15} />
                      {submittingId === item.id ? "Sending..." : "Send Reply"}
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
