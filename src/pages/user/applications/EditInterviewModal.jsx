import { useEffect, useState } from "react";
import { X, Save, CalendarDays } from "lucide-react";
import interviewService from "../../../services/interviewService";

const initialForm = {
  round_type: "INITIAL",
  interview_date: "",
  interview_time: "",
  interview_mode: "ONLINE",
  interview_location: "",
  meeting_link: "",
  notes: "",
};

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#514B46]">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#28242A]/15 bg-white px-4 py-3 text-sm text-[#28242A] outline-none transition focus:border-[#C76B4A]";

export default function EditInterviewModal({
  applicationId,
  interview,
  onClose,
  onSaved,
}) {
  const isEditing = Boolean(interview);

  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (interview) {
      setForm({
        round_type: interview.round_type || "INITIAL",
        interview_date: interview.interview_date || "",
        interview_time: interview.interview_time?.slice(0, 5) || "",
        interview_mode: interview.interview_mode || "ONLINE",
        interview_location: interview.interview_location || "",
        meeting_link: interview.meeting_link || "",
        notes: interview.notes || "",
      });
    } else {
      setForm({ ...initialForm });
    }

    setError("");
  }, [interview]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.interview_date || !form.interview_time) {
      setError("Interview date and time are required.");
      return;
    }

    if (form.interview_mode === "ONLINE" && !form.meeting_link.trim()) {
      setError("Meeting link is required for online interviews.");
      return;
    }

    if (form.interview_mode === "OFFLINE" && !form.interview_location.trim()) {
      setError("Interview location is required for offline interviews.");
      return;
    }

    const payload = {
      round_type: form.round_type,
      interview_date: form.interview_date,
      interview_time: form.interview_time,
      interview_mode: form.interview_mode,
      interview_location: form.interview_location.trim(),
      meeting_link: form.meeting_link.trim(),
      notes: form.notes.trim(),
    };

    try {
      setSaving(true);

      const savedInterview = isEditing
        ? await interviewService.update(applicationId, interview.id, payload)
        : await interviewService.create(applicationId, payload);

      onSaved(savedInterview);
    } catch (err) {
      const data = err.response?.data;

      if (data && typeof data === "object") {
        const messages = Object.entries(data)
          .map(([field, value]) => {
            const message = Array.isArray(value)
              ? value.join(" ")
              : typeof value === "object"
                ? JSON.stringify(value)
                : String(value);

            return `${field}: ${message}`;
          })
          .join("\n");

        setError(
          messages || `Failed to ${isEditing ? "update" : "add"} interview.`,
        );
      } else {
        setError(
          `Failed to ${isEditing ? "update" : "add"} interview. Please try again.`,
        );
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#28242A]/55 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-interview-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F4EFE6] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#28242A]/10 bg-[#F4EFE6] px-6 py-5">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C76B4A]">
              <CalendarDays size={14} />
              Interview
            </div>

            <h2
              id="edit-interview-title"
              className="text-xl font-semibold text-[#28242A]"
            >
              {isEditing ? "Edit Interview Round" : "Add Interview Round"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-full p-2 text-[#716C68] transition hover:bg-[#28242A]/5 hover:text-[#28242A] disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Round Type">
              <select
                name="round_type"
                value={form.round_type}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="INITIAL">Initial</option>
                <option value="TECHNICAL">Technical</option>
                <option value="HR">HR</option>
                <option value="FINAL">Final</option>
                <option value="OTHER">Other</option>
              </select>
            </Field>

            <Field label="Interview Mode">
              <select
                name="interview_mode"
                value={form.interview_mode}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="ONLINE">Online</option>
                <option value="OFFLINE">Offline</option>
                <option value="PHONE">Phone</option>
              </select>
            </Field>

            <Field label="Interview Date">
              <input
                type="date"
                name="interview_date"
                value={form.interview_date}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Interview Time">
              <input
                type="time"
                name="interview_time"
                value={form.interview_time}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>
          </div>

          {form.interview_mode === "ONLINE" && (
            <Field label="Meeting Link">
              <input
                type="url"
                name="meeting_link"
                value={form.meeting_link}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
                required
              />
            </Field>
          )}

          {form.interview_mode === "OFFLINE" && (
            <Field label="Interview Location">
              <input
                type="text"
                name="interview_location"
                value={form.interview_location}
                onChange={handleChange}
                placeholder="Office address or location"
                className={inputClass}
                required
              />
            </Field>
          )}

          {form.interview_mode === "PHONE" && (
            <Field label="Location (Optional)">
              <input
                type="text"
                name="interview_location"
                value={form.interview_location}
                onChange={handleChange}
                placeholder="Optional"
                className={inputClass}
              />
            </Field>
          )}

          <Field label="Interview Notes">
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Add interview notes..."
              className={`${inputClass} resize-y`}
            />
          </Field>

          {error && (
            <div className="whitespace-pre-line rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-[#28242A]/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-[#28242A]/15 px-5 py-3 text-sm font-semibold text-[#514B46] transition hover:bg-white disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Add Interview"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
