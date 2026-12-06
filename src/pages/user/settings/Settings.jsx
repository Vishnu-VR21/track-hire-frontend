import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  CalendarDays,
  Save,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  Send,
  Trash2,
  AlertTriangle,
  X,
  ShieldAlert,
} from "lucide-react";

import useAuth from "../../../hooks/useAuth";
import notificationService from "../../../services/notificationService";

function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getApiError(err, fallback) {
  const data = err.response?.data;

  if (typeof data === "string") return data;

  if (data && typeof data === "object") {
    return (
      Object.entries(data)
        .map(([field, value]) => {
          const message = Array.isArray(value)
            ? value.join(" ")
            : typeof value === "string"
              ? value
              : "";

          return message
            ? `${field === "detail" || field === "error" ? "" : `${field.replaceAll("_", " ")}: `}${message}`
            : "";
        })
        .filter(Boolean)
        .join(" ") || fallback
    );
  }

  return fallback;
}

export default function Settings() {
  const { user, updateProfile, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
  });

  const [saving, setSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState("");

  const [deletionReason, setDeletionReason] = useState("");
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletionError, setDeletionError] = useState("");

  useEffect(() => {
    if (!user) return;

    setFormData({
      username: user.username || "",
      first_name: user.first_name || "",
      last_name: user.last_name || "",
    });
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setProfileError("");
    setProfileSuccess("");
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || "",
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
    });

    setProfileError("");
    setProfileSuccess("");
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    setProfileError("");
    setProfileSuccess("");

    if (!formData.username.trim()) {
      setProfileError("Username is required.");
      return;
    }

    try {
      setSaving(true);

      const response = await updateProfile({
        username: formData.username.trim(),
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
      });

      setProfileSuccess(response.message || "Profile updated successfully.");
    } catch (err) {
      console.error("Profile update failed:", err);

      setProfileError(
        getApiError(err, "Unable to update your profile. Please try again."),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleFeedbackSubmit = async (event) => {
    event.preventDefault();

    setFeedbackError("");
    setFeedbackSuccess("");

    const message = feedbackMessage.trim();

    if (!message) {
      setFeedbackError("Please enter your feedback message.");
      return;
    }

    try {
      setSubmittingFeedback(true);

      const response = await notificationService.submitFeedback({
        message,
      });

      setFeedbackMessage("");

      setFeedbackSuccess(
        response.message || "Your feedback has been submitted successfully.",
      );
    } catch (err) {
      console.error("Feedback submission failed:", err);

      setFeedbackError(
        getApiError(err, "Unable to submit feedback. Please try again."),
      );
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setDeleting(true);
      setDeletionError("");

      await deleteAccount(deletionReason.trim());

      navigate("/", { replace: true });
    } catch (err) {
      console.error("Account deletion failed:", err);

      setDeletionError(
        getApiError(err, "Unable to delete your account. Please try again."),
      );

      setShowDeleteConfirmation(false);
      setDeleting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#28242A]/15 bg-white px-4 py-3 text-sm text-[#28242A] outline-none transition placeholder:text-[#A39C94] focus:border-[#C76B4A] focus:ring-2 focus:ring-[#C76B4A]/10";

  const labelClass = "text-sm font-semibold text-[#514B46]";

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-[#C76B4A]">
          Account preferences
        </p>

        <h1 className="mt-1 text-3xl font-semibold text-[#28242A]">Settings</h1>

        <p className="mt-2 text-sm text-[#85807A]">
          Manage your profile, share feedback and control your account.
        </p>
      </div>

      {/* Profile Information */}
      <section className="overflow-hidden rounded-2xl border border-[#28242A]/10 bg-white shadow-sm">
        <div className="border-b border-[#28242A]/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#C76B4A]">
              <UserRound size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-[#28242A]">
                Profile Information
              </h2>

              <p className="mt-1 text-xs text-[#85807A]">
                Update your personal account details.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-6 p-6">
          <div>
            <label htmlFor="username" className={labelClass}>
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="first_name" className={labelClass}>
                First Name
              </label>

              <input
                id="first_name"
                name="first_name"
                type="text"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Enter first name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="last_name" className={labelClass}>
                Last Name
              </label>

              <input
                id="last_name"
                name="last_name"
                type="text"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Enter last name"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>

            <div className="relative mt-2">
              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85807A]"
              />

              <input
                id="email"
                type="email"
                value={user?.email || ""}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-[#28242A]/10 bg-[#F4EFE6]/60 py-3 pl-11 pr-4 text-sm text-[#85807A] outline-none"
              />
            </div>

            <p className="mt-2 text-xs text-[#85807A]">
              Email address cannot currently be changed.
            </p>
          </div>

          <div>
            <label className={labelClass}>Account Created</label>

            <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#28242A]/10 bg-[#F4EFE6]/60 px-4 py-3">
              <CalendarDays size={17} className="text-[#85807A]" />

              <span className="text-sm text-[#716C68]">
                {formatDate(user?.date_joined)}
              </span>
            </div>
          </div>

          {profileError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p>{profileError}</p>
            </div>
          )}

          {profileSuccess && (
            <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              <p>{profileSuccess}</p>
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-[#28242A]/10 pt-5">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#28242A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#514B46] transition hover:bg-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw size={15} />
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </section>

      {/* Feedback */}
      <section className="overflow-hidden rounded-2xl border border-[#28242A]/10 bg-white shadow-sm">
        <div className="border-b border-[#28242A]/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#C76B4A]">
              <MessageSquare size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-[#28242A]">
                Share Your Feedback
              </h2>

              <p className="mt-1 text-xs text-[#85807A]">
                Report issues or tell us how we can improve TrackHire.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleFeedbackSubmit} className="space-y-5 p-6">
          <div>
            <label htmlFor="feedback" className={labelClass}>
              Your Feedback
            </label>

            <textarea
              id="feedback"
              value={feedbackMessage}
              onChange={(event) => {
                setFeedbackMessage(event.target.value);
                setFeedbackError("");
                setFeedbackSuccess("");
              }}
              placeholder="Share your suggestions, report a problem or tell us about your experience..."
              rows={5}
              maxLength={5000}
              required
              className={`${inputClass} resize-y`}
            />

            <p className="mt-2 text-right text-xs text-[#85807A]">
              {feedbackMessage.length}/5000 characters
            </p>
          </div>

          {feedbackError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p>{feedbackError}</p>
            </div>
          )}

          {feedbackSuccess && (
            <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              <p>{feedbackSuccess}</p>
            </div>
          )}

          <div className="flex justify-end border-t border-[#28242A]/10 pt-5">
            <button
              type="submit"
              disabled={submittingFeedback || !feedbackMessage.trim()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={15} />
              {submittingFeedback ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        </form>
      </section>

      {/* Delete Account */}
      <section className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
        <div className="border-b border-red-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-red-700">Delete Account</h2>

              <p className="mt-1 text-xs text-[#85807A]">
                Permanently remove your TrackHire account.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <ShieldAlert size={20} className="mt-0.5 shrink-0 text-red-600" />

            <div>
              <p className="text-sm font-semibold text-red-800">
                This action cannot be undone.
              </p>

              <p className="mt-1 text-sm leading-6 text-red-700">
                Your account and associated application data will be permanently
                deleted. You will be logged out immediately.
              </p>

              <p className="mt-2 text-sm leading-6 text-red-700">
                Feedback you previously submitted will be preserved, but your
                account association will be removed.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="deletionReason" className={labelClass}>
              Reason for leaving (Optional)
            </label>

            <textarea
              id="deletionReason"
              value={deletionReason}
              onChange={(event) => {
                setDeletionReason(event.target.value);
                setDeletionError("");
              }}
              placeholder="Tell us why you're leaving. Your feedback helps us improve."
              rows={3}
              maxLength={2000}
              className={`${inputClass} resize-y`}
            />

            <p className="mt-2 text-xs text-[#85807A]">
              {deletionReason.length}/2000 characters
            </p>
          </div>

          {deletionError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p>{deletionError}</p>
            </div>
          )}

          <div className="flex justify-end border-t border-red-100 pt-5">
            <button
              type="button"
              onClick={() => {
                setDeletionError("");
                setShowDeleteConfirmation(true);
              }}
              disabled={deleting}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={16} />
              Delete My Account
            </button>
          </div>
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <AlertTriangle size={23} />
              </div>

              <button
                type="button"
                onClick={() => setShowDeleteConfirmation(false)}
                disabled={deleting}
                aria-label="Close confirmation"
                className="cursor-pointer rounded-lg p-2 text-[#85807A] transition hover:bg-[#F4EFE6] disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            <h2
              id="delete-dialog-title"
              className="mt-5 text-xl font-semibold text-[#28242A]"
            >
              Permanently delete your account?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#716C68]">
              Are you absolutely sure? Your account and associated application
              data will be permanently deleted. This action cannot be reversed.
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirmation(false)}
                disabled={deleting}
                className="cursor-pointer rounded-xl border border-[#28242A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#514B46] transition hover:bg-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={15} />
                {deleting ? "Deleting..." : "Yes, Delete Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
