import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  RefreshCw,
  CalendarDays,
  MapPin,
  Video,
  ExternalLink,
  AlertCircle,
  Trash2,
  Plus,
} from "lucide-react";

import applicationService from "../../../services/applicationService";
import interviewService from "../../../services/interviewService";
import EditApplicationModal from "./EditApplicationModal";
import EditInterviewModal from "./EditInterviewModal";

const statusStyles = {
  APPLIED: "bg-[#E9E1D4] text-[#71634F]",
  VIEWED: "bg-[#E5E8DC] text-[#68724E]",
  ASSESSMENT: "bg-[#F3E9D5] text-[#92723D]",
  INTERVIEW_SCHEDULED: "bg-[#F3DFD5] text-[#B65C3D]",
  INTERVIEWED: "bg-[#E7E1EC] text-[#76618B]",
  NO_RESPONSE: "bg-[#F3E0DB] text-[#A64F3A]",
  OFFER_RECEIVED: "bg-[#E3E9D9] text-[#63734A]",
  ACCEPTED: "bg-[#DCE9DF] text-[#426C50]",
  REJECTED: "bg-[#EAE2DF] text-[#8B6258]",
  ABANDONED: "bg-[#E8E5E1] text-[#77716B]",
};

const formatLabel = (value) => {
  if (!value) return "—";

  return String(value)
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

function Detail({ label, value, link }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-[#85807A]">{label}</p>

      {link && value ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1 break-all text-sm font-medium text-[#B65C3D] hover:underline"
        >
          {value}
          <ExternalLink size={13} />
        </a>
      ) : (
        <p className="mt-1 break-words text-sm font-medium text-[#28242A]">
          {value || "—"}
        </p>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="border-b border-[#28242A]/10 py-6">
      <h2 className="mb-4 text-sm font-semibold text-[#28242A]">{title}</h2>
      {children}
    </section>
  );
}

function getArray(data) {
  if (Array.isArray(data)) return data;
  return data?.results || [];
}

export default function ApplicationDetails() {
  const { id } = useParams();

  const [application, setApplication] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [hrContacts, setHrContacts] = useState([]);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [showAddInterview, setShowAddInterview] = useState(false);
  const [success, setSuccess] = useState("");

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        applicationService.getById(id),
        interviewService.getAll(id),
        applicationService.getHRContacts(id),
        applicationService.getStatusHistory(id),
      ]);

      if (results[0].status === "rejected") {
        throw results[0].reason;
      }

      setApplication(results[0].value);

      setInterviews(
        results[1].status === "fulfilled" ? getArray(results[1].value) : [],
      );

      setHrContacts(
        results[2].status === "fulfilled" ? getArray(results[2].value) : [],
      );

      setHistory(
        results[3].status === "fulfilled" ? getArray(results[3].value) : [],
      );
    } catch (err) {
      console.error("Application details loading failed:", err);
      setError("Unable to load application details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const handleSaved = async (updatedApplication) => {
    setApplication(updatedApplication);
    setShowEditModal(false);
    setSuccess("Application updated successfully.");

    try {
      const updatedHistory = await applicationService.getStatusHistory(id);
      setHistory(getArray(updatedHistory));
    } catch (err) {
      console.error("Status history refresh failed:", err);
    }
  };

  const handleInterviewSaved = (savedInterview) => {
    setInterviews((previous) => {
      const exists = previous.some((item) => item.id === savedInterview.id);

      if (exists) {
        return previous.map((item) =>
          item.id === savedInterview.id ? savedInterview : item,
        );
      }

      return [...previous, savedInterview];
    });

    setSelectedInterview(null);
    setShowAddInterview(false);

    setSuccess("Interview details saved successfully.");
  };

  const handleDeleteInterview = async (interview) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove the ${formatLabel(
        interview.round_type,
      )} interview round? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await interviewService.delete(id, interview.id);

      setInterviews((previous) =>
        previous.filter((item) => item.id !== interview.id),
      );

      setSuccess("Interview round removed successfully.");
    } catch (err) {
      console.error("Interview deletion failed:", err);
      setError("Unable to remove interview round. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C76B4A] border-t-transparent" />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="py-16 text-center">
        <AlertCircle size={32} className="mx-auto mb-3 text-[#C76B4A]" />
        <p className="text-sm">{error || "Application not found."}</p>

        <button
          type="button"
          onClick={fetchDetails}
          className="mt-4 text-sm font-semibold text-[#B65C3D]"
        >
          Try again
        </button>

        <div>
          <Link
            to="/applications"
            className="mt-4 inline-block text-sm text-[#716C68] hover:underline"
          >
            Back to applications
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        to="/applications"
        className="inline-flex items-center gap-2 text-sm text-[#85807A] hover:text-[#B65C3D]"
      >
        <ArrowLeft size={16} />
        Applications
      </Link>

      <header className="flex flex-col justify-between gap-4 border-b border-[#28242A]/10 pb-6 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-medium tracking-wider text-[#85866B]">
            APPLICATION OVERVIEW
          </p>

          <h1 className="break-words text-3xl font-semibold tracking-tight">
            {application.job_title}
            <span className="text-[#C76B4A]">.</span>
          </h1>

          <p className="mt-1 text-[#716C68]">{application.company_name}</p>

          <span
            className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
              statusStyles[application.status] || "bg-[#E8E5E1] text-[#77716B]"
            }`}
          >
            {formatLabel(application.status)}
          </span>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={fetchDetails}
            className="inline-flex items-center gap-2 rounded-lg border border-[#28242A]/10 px-3 py-2.5 text-sm text-[#716C68] hover:bg-[#F4EFE6]"
          >
            <RefreshCw size={15} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setSuccess("");
              setShowEditModal(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#28242A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#403A40]"
          >
            <Pencil size={15} />
            Edit Application
          </button>
        </div>
      </header>

      {success && (
        <div className="flex items-center justify-between rounded-lg bg-[#E3E9D9] px-4 py-3 text-sm text-[#526341]">
          <span>{success}</span>
          <button
            type="button"
            onClick={() => setSuccess("")}
            className="text-xs font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="grid gap-x-8 gap-y-5 border-b border-[#28242A]/10 pb-6 sm:grid-cols-2 lg:grid-cols-3">
        <Detail label="Location" value={application.location} />
        <Detail
          label="Applied on"
          value={formatDate(application.application_date)}
        />
        <Detail label="Work mode" value={formatLabel(application.work_mode)} />
        <Detail label="Salary" value={application.salary} />
        <Detail
          label="Application source"
          value={application.application_source}
        />
        <Detail
          label="Job posting"
          value={application.job_url ? "Open job posting" : "—"}
          link={application.job_url}
        />
      </section>

      {(application.description || application.notes) && (
        <Section title="Description & Notes">
          <div className="space-y-4">
            {application.description && (
              <Detail label="Job description" value={application.description} />
            )}

            {application.notes && (
              <Detail label="Personal notes" value={application.notes} />
            )}
          </div>
        </Section>
      )}

      {(application.hr_name || application.hr_email || application.hr_url) && (
        <Section title="HR Contact">
          <div className="grid gap-5 sm:grid-cols-3">
            <Detail label="Name" value={application.hr_name} />
            <Detail label="Email" value={application.hr_email} />
            <Detail
              label="Profile"
              value={application.hr_url ? "Open profile" : "—"}
              link={application.hr_url}
            />
          </div>
        </Section>
      )}

      {hrContacts.length > 0 && (
        <Section title="Additional HR Contacts">
          <div className="grid gap-4 sm:grid-cols-2">
            {hrContacts.map((contact) => (
              <div key={contact.id} className="rounded-lg bg-[#F4EFE6] p-4">
                <p className="text-sm font-semibold">
                  {contact.hr_name || "Unnamed contact"}

                  {contact.is_primary && (
                    <span className="ml-2 text-xs font-normal text-[#85866B]">
                      Primary
                    </span>
                  )}
                </p>

                <p className="mt-1 text-xs text-[#716C68]">
                  {contact.hr_email || "No email"}
                </p>

                {contact.hr_profile_url && (
                  <a
                    href={contact.hr_profile_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-xs text-[#B65C3D] hover:underline"
                  >
                    View profile
                  </a>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title={`Interview Rounds (${interviews.length})`}>
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSuccess("");
                setSelectedInterview(null);
                setShowAddInterview(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C76B4A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B65C3D]"
            >
              <Plus size={14} />
              Add Interview
            </button>
          </div>

          {interviews.length === 0 ? (
            <p className="text-sm text-[#85807A]">No interview rounds added.</p>
          ) : (
            <div className="space-y-3">
              {interviews.map((interview, index) => (
                <div key={interview.id} className="rounded-lg bg-[#F4EFE6] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">
                      {index + 1}. {formatLabel(interview.round_type)}
                    </p>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#85866B]">
                        {formatLabel(interview.status)}
                      </span>

                      {interview.status === "SCHEDULED" && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSuccess("");
                              setSelectedInterview(interview);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#28242A]/10 px-3 py-1.5 text-xs font-semibold text-[#716C68] transition hover:border-[#C76B4A] hover:text-[#B65C3D]"
                          >
                            <Pencil size={12} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteInterview(interview)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 size={12} />
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#716C68]">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(interview.interview_date)}
                    </span>

                    <span>{interview.interview_time || "Time not set"}</span>

                    <span className="flex items-center gap-1">
                      <Video size={13} />
                      {formatLabel(interview.interview_mode)}
                    </span>

                    {interview.interview_location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} />
                        {interview.interview_location}
                      </span>
                    )}

                    {interview.meeting_link && (
                      <a
                        href={interview.meeting_link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#B65C3D] hover:underline"
                      >
                        Meeting link
                      </a>
                    )}
                  </div>

                  {interview.notes && (
                    <p className="mt-3 text-xs text-[#716C68]">
                      {interview.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section title="Status History">
        {history.length === 0 ? (
          <p className="text-sm text-[#85807A]">No status history available.</p>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-1 border-l-2 border-[#C76B4A]/40 pl-4 sm:flex-row"
              >
                <div>
                  <p className="text-sm font-medium">
                    {formatLabel(item.previous_status)} →{" "}
                    {formatLabel(item.new_status)}
                  </p>

                  <p className="mt-1 text-xs text-[#85807A]">
                    {item.reason || "Status updated"} ·{" "}
                    {item.changed_by_username || "System"}
                  </p>
                </div>

                <p className="text-xs text-[#85807A]">
                  {formatDateTime(item.changed_at)}
                </p>
              </div>
            ))}
          </div>
        )}
      </Section>

      {showEditModal && (
        <EditApplicationModal
          application={application}
          onClose={() => setShowEditModal(false)}
          onSaved={handleSaved}
        />
      )}

      {(selectedInterview || showAddInterview) && (
        <EditInterviewModal
          applicationId={id}
          interview={selectedInterview}
          onClose={() => {
            setSelectedInterview(null);
            setShowAddInterview(false);
          }}
          onSaved={handleInterviewSaved}
        />
      )}
    </div>
  );
}
