import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock3,
  CalendarDays,
  Trophy,
  ArrowUpRight,
  AlertCircle,
  RefreshCw,
  MapPin,
} from "lucide-react";

import applicationService from "../../../services/applicationService";

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setError("");
        const data = await applicationService.getAll();
        setApplications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Dashboard loading failed:", err);
        setError("Unable to load your applications. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const activeStatuses = [
    "APPLIED",
    "VIEWED",
    "ASSESSMENT",
    "INTERVIEW_SCHEDULED",
    "INTERVIEWED",
    "NO_RESPONSE",
  ];

  const activeApplications = applications.filter((app) =>
    activeStatuses.includes(app.status),
  );

  const scheduledInterviews = applications.filter(
    (app) => app.status === "INTERVIEW_SCHEDULED",
  );

  const offers = applications.filter((app) => app.status === "OFFER_RECEIVED");

  const needsAttention = applications.filter((app) =>
    ["NO_RESPONSE", "ASSESSMENT"].includes(app.status),
  );

  const recentApplications = applications.slice(0, 5);

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      description: "All your job applications",
      icon: BriefcaseBusiness,
      color: "bg-[#E9E1D4] text-[#71634F]",
    },
    {
      label: "Active Applications",
      value: activeApplications.length,
      description: "Currently in progress",
      icon: Clock3,
      color: "bg-[#E9E8DC] text-[#747653]",
    },
    {
      label: "Scheduled Interviews",
      value: scheduledInterviews.length,
      description: "Interviews awaiting completion",
      icon: CalendarDays,
      color: "bg-[#F3DFD5] text-[#B65C3D]",
    },
    {
      label: "Offers Received",
      value: offers.length,
      description: "Companies that made an offer",
      icon: Trophy,
      color: "bg-[#E8E2D8] text-[#81704D]",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getStatusStyle = (status) => {
    const styles = {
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

    return styles[status] || "bg-[#E8E5E1] text-[#77716B]";
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#C76B4A] border-t-transparent" />
          <p className="text-sm text-[#85866B]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <AlertCircle size={36} className="mb-3 text-[#C76B4A]" />
        <p className="font-semibold">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 flex items-center gap-2 rounded-xl bg-[#28242A] px-5 py-3 text-sm font-medium text-white hover:bg-[#403941]"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-[#85866B]">
            YOUR JOB SEARCH AT A GLANCE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Dashboard<span className="text-[#C76B4A]">.</span>
          </h1>

          <p className="mt-2 text-sm text-[#85807A]">
            Keep track of your applications and stay on top of every
            opportunity.
          </p>
        </div>

        <Link
          to="/applications"
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#C76B4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B65C3D] sm:self-auto"
        >
          View Applications
          <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#85807A]">
                  {stat.label}
                </p>

                <div className={`rounded-xl p-2.5 ${stat.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-5 text-3xl font-semibold tabular-nums">
                {stat.value}
              </p>

              <p className="mt-1 text-xs text-[#85807A]">{stat.description}</p>
            </div>
          );
        })}
      </section>

      {/* Main content */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent applications */}
        <div className="overflow-hidden rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] xl:col-span-2">
          <div className="flex items-center justify-between border-b border-[#28242A]/10 px-5 py-5 sm:px-6">
            <div>
              <h2 className="text-lg font-semibold">Recent Applications</h2>
              <p className="mt-1 text-xs text-[#85807A]">
                Your latest job application activity
              </p>
            </div>

            <Link
              to="/applications"
              className="text-sm font-semibold text-[#B65C3D] hover:underline"
            >
              View all
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <BriefcaseBusiness
                size={35}
                className="mx-auto mb-3 text-[#B8AA98]"
              />
              <p className="font-medium">No applications yet</p>
              <p className="mt-1 text-sm text-[#85807A]">
                Your job applications will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#28242A]/10">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col gap-3 px-5 py-4 transition hover:bg-[#F4EFE6]/60 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {app.job_title}
                    </h3>

                    <p className="mt-1 text-sm text-[#716C68]">
                      {app.company_name}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#85807A]">
                      {app.location && (
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {app.location}
                        </span>
                      )}

                      <span>Applied {formatDate(app.application_date)}</span>
                    </div>
                  </div>

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(app.status)}`}
                  >
                    {formatStatus(app.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Attention section */}
        <div className="rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7]">
          <div className="border-b border-[#28242A]/10 px-5 py-5">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-[#C76B4A]" />
              <h2 className="text-lg font-semibold">Needs Attention</h2>
            </div>

            <p className="mt-1 text-xs text-[#85807A]">
              Applications that may need your next step
            </p>
          </div>

          {needsAttention.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm font-medium">Nothing needs attention</p>
              <p className="mt-1 text-xs text-[#85807A]">
                You're all caught up for now.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#28242A]/10">
              {needsAttention.slice(0, 5).map((app) => (
                <div key={app.id} className="px-5 py-4">
                  <h3 className="text-sm font-semibold">{app.company_name}</h3>

                  <p className="mt-1 text-xs text-[#85807A]">{app.job_title}</p>

                  <div className="mt-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusStyle(app.status)}`}
                    >
                      {formatStatus(app.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#28242A]/10 p-5">
            <Link
              to="/applications"
              className="flex items-center justify-between text-sm font-semibold text-[#B65C3D] hover:underline"
            >
              Manage applications
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
