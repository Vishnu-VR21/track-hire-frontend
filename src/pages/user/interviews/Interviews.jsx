import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Video,
  MapPin,
  ExternalLink,
  Pencil,
  RefreshCw,
  BriefcaseBusiness,
  AlertCircle,
  CheckCircle2,
  Ban,
} from "lucide-react";
import { Link } from "react-router-dom";
import interviewService from "../../../services/interviewService";
import EditInterviewModal from "../applications/EditInterviewModal";

const tabs = [
  { label: "All Interviews", value: "ALL" },
  { label: "Upcoming", value: "UPCOMING" },
  { label: "Past Due", value: "PAST_DUE" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Cancelled", value: "CANCELLED" },
];

const statusStyles = {
  SCHEDULED: "bg-[#E9E8DD] text-[#777653]",
  COMPLETED: "bg-[#E1EBE2] text-[#527457]",
  CANCELLED: "bg-[#F2E4E1] text-[#A45D50]",
};

function formatLabel(value) {
  if (!value) return "Not specified";

  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDate(value) {
  if (!value) return "Date not set";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getLocalDateString() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function isPastDue(interview, todayString) {
  return (
    interview.status === "SCHEDULED" && interview.interview_date < todayString
  );
}

function InterviewCard({
  interview,
  onEdit,
  onComplete,
  onCancel,
  todayString,
  processingAction,
}) {
  const application = interview.application_details;
  const pastDue = isPastDue(interview, todayString);
  const isProcessing = processingAction?.startsWith(`${interview.id}-`);

  return (
    <article
      className={`rounded-2xl border bg-white p-5 transition ${
        pastDue
          ? "border-[#C76B4A]/40"
          : "border-[#28242A]/10 hover:border-[#C76B4A]/40"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#F4EFE6] px-3 py-1 text-xs font-semibold text-[#716C68]">
              {formatLabel(interview.round_type)}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                statusStyles[interview.status] || "bg-[#E8E5E1] text-[#77716B]"
              }`}
            >
              {formatLabel(interview.status)}
            </span>

            {pastDue && (
              <span className="rounded-full bg-[#F2E4E1] px-3 py-1 text-xs font-semibold text-[#A45D50]">
                Past Due
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-[#28242A]">
            {application?.job_title || "Untitled position"}
          </h3>

          <p className="mt-1 flex items-center gap-2 text-sm text-[#716C68]">
            <BriefcaseBusiness size={15} />
            {application?.company_name || "Unknown company"}
          </p>
        </div>

        {interview.status === "SCHEDULED" && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(interview)}
              disabled={isProcessing}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#28242A]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#514B46] shadow-sm transition hover:border-[#C76B4A] hover:bg-[#F4EFE6] hover:text-[#B65C3D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Pencil size={14} />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onComplete(interview)}
              disabled={isProcessing}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#527457]/30 bg-[#E1EBE2] px-3.5 py-2.5 text-xs font-semibold text-[#426448] shadow-sm transition hover:border-[#527457] hover:bg-[#D3E3D5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 size={14} />
              {processingAction === `${interview.id}-COMPLETE`
                ? "Completing..."
                : "Mark Completed"}
            </button>

            <button
              type="button"
              onClick={() => onCancel(interview)}
              disabled={isProcessing}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#A45D50]/30 bg-[#F2E4E1] px-3.5 py-2.5 text-xs font-semibold text-[#A45D50] shadow-sm transition hover:border-[#A45D50] hover:bg-[#EBD7D3] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Ban size={14} />
              {processingAction === `${interview.id}-CANCEL`
                ? "Cancelling..."
                : "Cancel Interview"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#28242A]/10 pt-4 text-xs text-[#716C68]">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} />
          {formatDate(interview.interview_date)}
        </span>

        <span className="flex items-center gap-1.5">
          <Clock3 size={14} />
          {interview.interview_time || "Time not set"}
        </span>

        <span className="flex items-center gap-1.5">
          <Video size={14} />
          {formatLabel(interview.interview_mode)}
        </span>

        {interview.interview_location && (
          <span className="flex items-center gap-1.5">
            <MapPin size={14} />
            {interview.interview_location}
          </span>
        )}

        {interview.meeting_link && (
          <a
            href={interview.meeting_link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-[#B65C3D] hover:underline"
          >
            <ExternalLink size={13} />
            Meeting Link
          </a>
        )}
      </div>

      {interview.notes && (
        <p className="mt-4 rounded-lg bg-[#F8F5F0] p-3 text-sm text-[#716C68]">
          {interview.notes}
        </p>
      )}

      {application?.id && (
        <div className="mt-4 border-t border-[#28242A]/10 pt-3">
          <Link
            to={`/applications/${application.id}`}
            className="text-xs font-semibold text-[#B65C3D] hover:underline"
          >
            View Application →
          </Link>
        </div>
      )}
    </article>
  );
}

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [activeTab, setActiveTab] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [processingAction, setProcessingAction] = useState(null);

  const todayString = getLocalDateString();

  const fetchInterviews = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const data = await interviewService.getAllInterviews();

      setInterviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch interviews:", err);
      setError("Unable to load interviews. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchInterviews();
  }, [fetchInterviews]);

  const filteredInterviews = useMemo(() => {
    switch (activeTab) {
      case "UPCOMING":
        return interviews.filter(
          (item) =>
            item.status === "SCHEDULED" && item.interview_date >= todayString,
        );

      case "PAST_DUE":
        return interviews.filter((item) => isPastDue(item, todayString));

      case "COMPLETED":
      case "CANCELLED":
        return interviews.filter((item) => item.status === activeTab);

      default:
        return interviews;
    }
  }, [interviews, activeTab, todayString]);

  const counts = useMemo(() => {
    const scheduled = interviews.filter((item) => item.status === "SCHEDULED");

    return {
      ALL: interviews.length,

      UPCOMING: scheduled.filter((item) => item.interview_date >= todayString)
        .length,

      PAST_DUE: scheduled.filter((item) => item.interview_date < todayString)
        .length,

      COMPLETED: interviews.filter((item) => item.status === "COMPLETED")
        .length,

      CANCELLED: interviews.filter((item) => item.status === "CANCELLED")
        .length,
    };
  }, [interviews, todayString]);

  const handleInterviewSaved = (updatedInterview) => {
    setInterviews((previous) =>
      previous.map((item) =>
        item.id === updatedInterview.id ? updatedInterview : item,
      ),
    );

    setSelectedInterview(null);
    setSuccess("Interview updated successfully.");
  };

  const handleInterviewAction = async (interview, action) => {
    const isComplete = action === "COMPLETE";

    const confirmed = window.confirm(
      isComplete
        ? "Mark this interview as completed?"
        : "Are you sure you want to cancel this interview?",
    );

    if (!confirmed) return;

    const actionKey = `${interview.id}-${action}`;

    try {
      setProcessingAction(actionKey);
      setError("");
      setSuccess("");

      if (isComplete) {
        await interviewService.complete(interview.application, interview.id);
      } else {
        await interviewService.cancel(interview.application, interview.id);
      }

      setSuccess(
        isComplete
          ? "Interview marked as completed."
          : "Interview cancelled successfully.",
      );

      await fetchInterviews(true);
    } catch (err) {
      console.error(
        `Failed to ${isComplete ? "complete" : "cancel"} interview:`,
        err,
      );

      setError(
        err.response?.data?.detail ||
          `Unable to ${isComplete ? "complete" : "cancel"} this interview. Please try again.`,
      );
    } finally {
      setProcessingAction(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#C76B4A]">
            Your interview schedule
          </p>

          <h1 className="mt-1 text-3xl font-semibold text-[#28242A]">
            Interviews
          </h1>

          <p className="mt-2 text-sm text-[#85807A]">
            Keep track of interview rounds across all your applications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchInterviews(true)}
          disabled={loading || refreshing || Boolean(processingAction)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#28242A]/10 bg-white px-4 py-2.5 text-sm font-semibold text-[#514B46] transition hover:border-[#C76B4A] disabled:opacity-50"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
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
            onClick={() => fetchInterviews(true)}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              aria-pressed={isActive}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                isActive
                  ? "border-[#C76B4A] bg-[#F4EFE6] shadow-sm"
                  : "border-[#28242A]/10 bg-white hover:border-[#C76B4A]/50"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-[#C76B4A]" />
              )}

              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-xs font-semibold ${
                    isActive ? "text-[#B65C3D]" : "text-[#85807A]"
                  }`}
                >
                  {tab.label}
                </p>

                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-[#C76B4A]" />
                )}
              </div>

              <p
                className={`mt-3 text-3xl font-semibold tracking-tight ${
                  isActive ? "text-[#28242A]" : "text-[#514B46]"
                }`}
              >
                {counts[tab.value]}
              </p>

              <p className="mt-1 text-[11px] text-[#85807A]">
                {tab.value === "ALL"
                  ? "Total rounds"
                  : tab.value === "UPCOMING"
                    ? "Scheduled ahead"
                    : tab.value === "PAST_DUE"
                      ? "Awaiting completion"
                      : tab.value === "COMPLETED"
                        ? "Finished rounds"
                        : "Cancelled rounds"}
              </p>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#28242A]">
            {tabs.find((tab) => tab.value === activeTab)?.label}
          </h2>

          <span className="text-xs text-[#85807A]">
            {filteredInterviews.length} interview
            {filteredInterviews.length !== 1 ? "s" : ""}
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#28242A]/10 bg-white p-10 text-center text-sm text-[#85807A]">
            Loading interviews...
          </div>
        ) : filteredInterviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#28242A]/15 bg-white p-10 text-center">
            <CalendarDays size={30} className="mx-auto text-[#C76B4A]" />

            <h3 className="mt-4 font-semibold text-[#28242A]">
              No interviews found
            </h3>

            <p className="mt-2 text-sm text-[#85807A]">
              {activeTab === "ALL"
                ? "Interview rounds added to your applications will appear here."
                : `You don't have any ${tabs
                    .find((tab) => tab.value === activeTab)
                    ?.label.toLowerCase()} interviews.`}
            </p>

            <Link
              to="/applications"
              className="mt-4 inline-block text-sm font-semibold text-[#B65C3D] hover:underline"
            >
              View Applications
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredInterviews.map((interview) => (
              <InterviewCard
                key={interview.id}
                interview={interview}
                onEdit={(item) => {
                  setSuccess("");
                  setSelectedInterview(item);
                }}
                onComplete={(item) => handleInterviewAction(item, "COMPLETE")}
                onCancel={(item) => handleInterviewAction(item, "CANCEL")}
                todayString={todayString}
                processingAction={processingAction}
              />
            ))}
          </div>
        )}
      </div>

      {selectedInterview && (
        <EditInterviewModal
          applicationId={selectedInterview.application}
          interview={selectedInterview}
          onClose={() => setSelectedInterview(null)}
          onSaved={handleInterviewSaved}
        />
      )}
    </div>
  );
}
