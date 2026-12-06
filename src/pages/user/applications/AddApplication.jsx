import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  UserRound,
  Video,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import applicationService from "../../../services/applicationService";
import interviewService from "../../../services/interviewService";

export default function AddApplication() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [interviewError, setInterviewError] = useState("");
  const [createdApplicationId, setCreatedApplicationId] = useState(null);
  const [showInterview, setShowInterview] = useState(false);

  const [form, setForm] = useState({
    company_name: "",
    job_title: "",
    location: "",
    application_date: new Date().toLocaleDateString("en-CA"),
    status: "APPLIED",
    description: "",
    job_url: "",
    work_mode: "",
    salary: "",
    application_source: "",
    notes: "",
    hr_name: "",
    hr_email: "",
    hr_url: "",
    interview_date: "",
    interview_time: "",
    round_type: "INITIAL",
    interview_mode: "",
    interview_location: "",
    meeting_link: "",
    interview_notes: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setInterviewError("");
  };

  const inputClass =
    "w-full rounded-xl border border-[#28242A]/10 bg-[#FFFCF7] px-4 py-3 text-sm text-[#28242A] outline-none transition placeholder:text-[#A69D93] focus:border-[#C76B4A]";

  const labelClass = "mb-2 block text-sm font-medium text-[#514B47]";

  const sectionClass =
    "rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-5 sm:p-7";

  const hasInterviewDetails = Boolean(
    form.interview_date ||
    form.interview_time ||
    form.interview_mode ||
    form.interview_location ||
    form.meeting_link ||
    form.interview_notes,
  );

  const validateForm = () => {
    const requiredFields = [
      ["company_name", "Company name"],
      ["job_title", "Job title"],
      ["location", "Location"],
      ["application_date", "Application date"],
      ["status", "Application status"],
    ];

    for (const [field, label] of requiredFields) {
      if (!form[field].trim()) {
        return `${label} is required.`;
      }
    }

    if (form.job_url && !/^https?:\/\//i.test(form.job_url)) {
      return "Job URL must start with http:// or https://.";
    }

    if (form.hr_url && !/^https?:\/\//i.test(form.hr_url)) {
      return "HR URL must start with http:// or https://.";
    }

    if (form.hr_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.hr_email)) {
      return "Enter a valid HR email address.";
    }

    if (hasInterviewDetails) {
      if (!form.interview_date) {
        return "Interview date is required when adding interview details.";
      }

      if (!form.interview_time) {
        return "Interview time is required.";
      }

      if (!form.interview_mode) {
        return "Please select an interview mode.";
      }

      if (form.interview_mode === "ONLINE" && !form.meeting_link.trim()) {
        return "Meeting link is required for online interviews.";
      }

      if (
        form.interview_mode === "ONLINE" &&
        !/^https?:\/\//i.test(form.meeting_link)
      ) {
        return "Meeting link must start with http:// or https://.";
      }

      if (
        form.interview_mode === "OFFLINE" &&
        !form.interview_location.trim()
      ) {
        return "Interview location is required for offline interviews.";
      }
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setInterviewError("");

    try {
      let applicationId = createdApplicationId;

      // Create the application only once.
      if (!applicationId) {
        const applicationData = {
          company_name: form.company_name.trim(),
          job_title: form.job_title.trim(),
          location: form.location.trim(),
          application_date: form.application_date,
          status: form.status,
          description: form.description,
          job_url: form.job_url,
          work_mode: form.work_mode,
          salary: form.salary.trim(),
          application_source: form.application_source,
          notes: form.notes,
          hr_name: form.hr_name,
          hr_email: form.hr_email,
          hr_url: form.hr_url,
        };

        const application = await applicationService.create(applicationData);

        applicationId = application.id;
        setCreatedApplicationId(applicationId);
      }

      // Create an interview separately if details were provided.
      if (hasInterviewDetails) {
        const interviewData = {
          round_type: form.round_type,
          interview_date: form.interview_date,
          interview_time: form.interview_time,
          interview_mode: form.interview_mode,
          interview_location: form.interview_location,
          meeting_link: form.meeting_link,
          notes: form.interview_notes,
        };

        try {
          await interviewService.create(applicationId, interviewData);
        } catch (err) {
          console.error("Interview creation failed:", err);

          setInterviewError(
            "Your application was saved, but the interview could not be created. Retry below without creating another application.",
          );

          return;
        }
      }

      navigate("/applications", {
        replace: true,
      });
    } catch (err) {
      console.error("Application creation failed:", err);

      const data = err.response?.data;

      setError(
        data?.message ||
          (data && typeof data === "object"
            ? Object.values(data).flat().join(" ")
            : null) ||
          "Unable to save the application. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const SectionHeading = ({ icon: Icon, title, description }) => (
    <div className="mb-6 flex items-start gap-3">
      <div className="rounded-xl bg-[#C76B4A]/10 p-2.5 text-[#B65C3D]">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-xs text-[#85807A]">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      {/* Heading */}
      <div>
        <Link
          to="/applications"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#85807A] transition hover:text-[#B65C3D]"
        >
          <ArrowLeft size={17} />
          Back to Applications
        </Link>

        <p className="mb-2 text-sm font-medium text-[#85866B]">
          YOUR JOB SEARCH
        </p>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Add Application<span className="text-[#C76B4A]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[#85807A]">
          Record a new opportunity and keep all its details organized.
        </p>
      </div>

      {createdApplicationId && interviewError && (
        <div className="flex gap-3 rounded-xl border border-[#C76B4A]/20 bg-[#F3DFD5] p-4 text-sm text-[#8D4935]">
          <AlertCircle size={20} className="shrink-0" />
          <p>{interviewError}</p>
        </div>
      )}

      {error && (
        <div className="flex gap-3 rounded-xl border border-[#C76B4A]/20 bg-[#F3DFD5] p-4 text-sm text-[#8D4935]">
          <AlertCircle size={20} className="shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className={sectionClass}>
          <SectionHeading
            icon={BriefcaseBusiness}
            title="Basic Information"
            description="Essential details about the job opportunity."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Company Name *</label>
              <input
                name="company_name"
                value={form.company_name}
                onChange={handleChange}
                placeholder="e.g. Google"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Job Title *</label>
              <input
                name="job_title"
                value={form.job_title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Location *</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Bengaluru, India"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Application Date *</label>
              <input
                type="date"
                name="application_date"
                value={form.application_date}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Application Status *</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="APPLIED">Applied</option>
                <option value="VIEWED">Viewed</option>
                <option value="ASSESSMENT">Assessment</option>
                <option value="NO_RESPONSE">No Response</option>
                <option value="REJECTED">Rejected</option>
                <option value="OFFER_RECEIVED">Offer Received</option>
                <option value="ACCEPTED">Accepted</option>
              </select>
            </div>
          </div>
        </section>

        {/* Job details */}
        <section className={sectionClass}>
          <SectionHeading
            icon={Building2}
            title="Job Details"
            description="Additional information about the position."
          />

          <div className="space-y-5">
            <div>
              <label className={labelClass}>Job Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe the role and its responsibilities..."
                className={`${inputClass} resize-y`}
              />
            </div>

            <div>
              <label className={labelClass}>Job Posting URL</label>
              <input
                type="url"
                name="job_url"
                value={form.job_url}
                onChange={handleChange}
                placeholder="https://company.com/jobs/..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Work Mode</label>
                <select
                  name="work_mode"
                  value={form.work_mode}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select work mode</option>
                  <option value="REMOTE">Remote</option>
                  <option value="HYBRID">Hybrid</option>
                  <option value="ONSITE">On-site</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Salary</label>
                <input
                  type="text"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="e.g. ₹8 LPA or Negotiable"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Application Source</label>
                <input
                  name="application_source"
                  value={form.application_source}
                  onChange={handleChange}
                  placeholder="e.g. LinkedIn, Company Website, Referral"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Any additional notes..."
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        </section>

        {/* HR details */}
        <section className={sectionClass}>
          <SectionHeading
            icon={UserRound}
            title="HR Contact Information"
            description="Contact details of the recruiter or HR representative."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>HR Name</label>
              <input
                name="hr_name"
                value={form.hr_name}
                onChange={handleChange}
                placeholder="Recruiter's name"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>HR Email</label>
              <input
                type="email"
                name="hr_email"
                value={form.hr_email}
                onChange={handleChange}
                placeholder="recruiter@company.com"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>HR Profile / Contact URL</label>
              <input
                type="url"
                name="hr_url"
                value={form.hr_url}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Interview details */}
        <section className={sectionClass}>
          <button
            type="button"
            onClick={() => setShowInterview(!showInterview)}
            className="flex w-full items-center justify-between text-left"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#C76B4A]/10 p-2.5 text-[#B65C3D]">
                <Video size={20} />
              </div>

              <div>
                <h2 className="font-semibold">Interview Details</h2>
                <p className="mt-1 text-xs text-[#85807A]">
                  Optional — add details if an interview is already scheduled.
                </p>
              </div>
            </div>

            <ChevronDown
              size={20}
              className={`text-[#85807A] transition-transform ${
                showInterview ? "rotate-180" : ""
              }`}
            />
          </button>

          {showInterview && (
            <div className="mt-7 space-y-5 border-t border-[#28242A]/10 pt-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Interview Round</label>
                  <select
                    name="round_type"
                    value={form.round_type}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="INITIAL">Initial Interview</option>
                    <option value="TECHNICAL">Technical Interview</option>
                    <option value="HR">HR Interview</option>
                    <option value="FINAL">Final Interview</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Interview Date</label>
                  <input
                    type="date"
                    name="interview_date"
                    value={form.interview_date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Interview Time</label>
                  <input
                    type="time"
                    name="interview_time"
                    value={form.interview_time}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Interview Mode</label>
                  <select
                    name="interview_mode"
                    value={form.interview_mode}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select interview mode</option>
                    <option value="ONLINE">Online</option>
                    <option value="OFFLINE">Offline</option>
                    <option value="PHONE">Phone</option>
                  </select>
                </div>

                {form.interview_mode === "ONLINE" && (
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Meeting Link *</label>
                    <input
                      type="url"
                      name="meeting_link"
                      value={form.meeting_link}
                      onChange={handleChange}
                      placeholder="https://meet.google.com/..."
                      className={inputClass}
                    />
                  </div>
                )}

                {form.interview_mode === "OFFLINE" && (
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Interview Location *</label>
                    <input
                      name="interview_location"
                      value={form.interview_location}
                      onChange={handleChange}
                      placeholder="Office address or interview venue"
                      className={inputClass}
                    />
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className={labelClass}>Interview Notes</label>
                  <textarea
                    name="interview_notes"
                    value={form.interview_notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Preparation notes or other details..."
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Submit */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/applications"
            className="rounded-xl border border-[#28242A]/15 px-6 py-3 text-center text-sm font-semibold text-[#716C68] transition hover:bg-[#FFFCF7]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C76B4A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Saving...
              </>
            ) : createdApplicationId ? (
              <>
                <CheckCircle2 size={17} />
                Retry Interview Creation
              </>
            ) : (
              <>
                <CalendarDays size={17} />
                Save Application
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
