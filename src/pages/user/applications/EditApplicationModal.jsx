import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import applicationService from "../../../services/applicationService";

const editableStatuses = [
  "APPLIED",
  "VIEWED",
  "ASSESSMENT",
  "NO_RESPONSE",
  "OFFER_RECEIVED",
  "ACCEPTED",
  "REJECTED",
];

const formatLabel = (value) =>
  value
    ? value
        .toLowerCase()
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "";

function Field({ label, name, value, onChange, type = "text", options }) {
  const inputClass =
    "w-full rounded-lg border border-[#28242A]/15 bg-white px-3 py-2.5 text-sm text-[#28242A] outline-none transition focus:border-[#C76B4A]";

  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-[#716C68]">
        {label}
      </span>

      {options ? (
        <select
          name={name}
          value={value ?? ""}
          onChange={onChange}
          className={inputClass}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          name={name}
          value={value ?? ""}
          onChange={onChange}
          rows={3}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value ?? ""}
          onChange={onChange}
          className={inputClass}
        />
      )}
    </label>
  );
}

export default function EditApplicationModal({
  application,
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState({ ...application });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm({ ...application });
  }, [application]);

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

    if (
      !form.company_name?.trim() ||
      !form.job_title?.trim() ||
      !form.location?.trim() ||
      !form.application_date
    ) {
      setError(
        "Company, job title, location, and application date are required.",
      );
      return;
    }

    if (form.hr_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.hr_email)) {
      setError("Enter a valid HR email address.");
      return;
    }

    const urlFields = [
      ["Job posting URL", form.job_url],
      ["HR profile URL", form.hr_url],
    ];

    for (const [label, value] of urlFields) {
      if (!value?.trim()) continue;

      try {
        const parsed = new URL(value);
        if (!["http:", "https:"].includes(parsed.protocol)) {
          throw new Error();
        }
      } catch {
        setError(`${label} must be a valid HTTP or HTTPS URL.`);
        return;
      }
    }

    const payload = {
      company_name: form.company_name.trim(),
      job_title: form.job_title.trim(),
      location: form.location.trim(),
      application_date: form.application_date,
      description: form.description || "",
      job_url: form.job_url || "",
      work_mode: form.work_mode || "",
      salary: form.salary || "",
      application_source: form.application_source || "",
      notes: form.notes || "",
      hr_name: form.hr_name || "",
      hr_email: form.hr_email || "",
      hr_url: form.hr_url || "",
      ...(application.status !== "ABANDONED" ? { status: form.status } : {}),
    };

    try {
      setSaving(true);

      const updated = await applicationService.update(application.id, payload);

      onSaved(updated);
    } catch (err) {
      console.error("Application update failed:", err);

      const data = err.response?.data;

      if (data && typeof data === "object") {
        setError(
          Object.entries(data)
            .map(([key, value]) => {
              const message = Array.isArray(value)
                ? value.join(", ")
                : typeof value === "string"
                  ? value
                  : JSON.stringify(value);

              return `${formatLabel(key)}: ${message}`;
            })
            .join(" "),
        );
      } else {
        setError("Unable to update application. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const canEditStatus = editableStatuses.includes(application.status);

  const statusOptions = [
    ...editableStatuses.map((status) => ({
      value: status,
      label: formatLabel(status),
    })),
  ];

  if (!canEditStatus) {
    statusOptions.unshift({
      value: application.status,
      label: `${formatLabel(application.status)} (managed)`,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#28242A]/55 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-application-title"
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#FFFCF7] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#28242A]/10 px-5 py-4 sm:px-6">
          <div>
            <h2 id="edit-application-title" className="text-lg font-semibold">
              Edit Application
            </h2>
            <p className="mt-1 text-xs text-[#85807A]">
              Update your application information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close edit modal"
            className="rounded-lg p-2 text-[#716C68] hover:bg-[#F4EFE6] disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
            {error && (
              <div className="rounded-lg bg-[#F3E0DB] px-4 py-3 text-sm text-[#A64F3A]">
                {error}
              </div>
            )}

            <section>
              <h3 className="mb-4 text-sm font-semibold">Basic Information</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Company name *"
                  name="company_name"
                  value={form.company_name}
                  onChange={handleChange}
                />

                <Field
                  label="Job title *"
                  name="job_title"
                  value={form.job_title}
                  onChange={handleChange}
                />

                <Field
                  label="Location *"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                />

                <Field
                  label="Application date *"
                  name="application_date"
                  type="date"
                  value={form.application_date}
                  onChange={handleChange}
                />

                <Field
                  label="Application status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  options={statusOptions}
                />

                <Field
                  label="Work mode"
                  name="work_mode"
                  value={form.work_mode}
                  onChange={handleChange}
                  options={[
                    { value: "", label: "Not specified" },
                    { value: "ONSITE", label: "Onsite" },
                    { value: "REMOTE", label: "Remote" },
                    { value: "HYBRID", label: "Hybrid" },
                  ]}
                />

                <Field
                  label="Salary"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                />

                <Field
                  label="Application source"
                  name="application_source"
                  value={form.application_source}
                  onChange={handleChange}
                />

                <div className="sm:col-span-2">
                  <Field
                    label="Job posting URL"
                    name="job_url"
                    value={form.job_url}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {!canEditStatus && (
                <p className="mt-3 text-xs text-[#85807A]">
                  This status is managed by the application lifecycle or
                  interview workflow and cannot be changed here.
                </p>
              )}
            </section>

            <section className="border-t border-[#28242A]/10 pt-5">
              <h3 className="mb-4 text-sm font-semibold">
                Description & Notes
              </h3>

              <div className="space-y-4">
                <Field
                  label="Job description"
                  name="description"
                  type="textarea"
                  value={form.description}
                  onChange={handleChange}
                />

                <Field
                  label="Personal notes"
                  name="notes"
                  type="textarea"
                  value={form.notes}
                  onChange={handleChange}
                />
              </div>
            </section>

            <section className="border-t border-[#28242A]/10 pt-5">
              <h3 className="mb-4 text-sm font-semibold">HR Contact</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="HR name"
                  name="hr_name"
                  value={form.hr_name}
                  onChange={handleChange}
                />

                <Field
                  label="HR email"
                  name="hr_email"
                  type="email"
                  value={form.hr_email}
                  onChange={handleChange}
                />

                <div className="sm:col-span-2">
                  <Field
                    label="HR profile URL"
                    name="hr_url"
                    value={form.hr_url}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#28242A]/10 bg-[#FFFCF7] px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-[#28242A]/15 px-4 py-2.5 text-sm font-medium text-[#716C68] hover:bg-[#F4EFE6] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C76B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B65C3D] disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
