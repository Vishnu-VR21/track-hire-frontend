import { useEffect, useMemo, useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  SlidersHorizontal,
  RefreshCw,
  AlertCircle,
  Plus,
} from "lucide-react";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import applicationService from "../../../services/applicationService";

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [category, setCategory] = useState("ALL");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await applicationService.getAll();
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Applications loading failed:", err);
      setError("Unable to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const categories = [
    { label: "All Applications", value: "ALL" },
    { label: "Offer Received", value: "OFFERS" },
    { label: "Rejected / Abandoned", value: "CLOSED" },
  ];

  const getCategoryApplications = (items, selectedCategory) => {
    if (selectedCategory === "OFFERS") {
      return items.filter((app) => app.status === "OFFER_RECEIVED");
    }

    if (selectedCategory === "CLOSED") {
      return items.filter((app) =>
        ["REJECTED", "ABANDONED"].includes(app.status),
      );
    }

    return items.filter(
      (app) =>
        !["OFFER_RECEIVED", "REJECTED", "ABANDONED"].includes(app.status),
    );
  };

  const categoryCounts = useMemo(
    () => ({
      ALL: getCategoryApplications(applications, "ALL").length,
      OFFERS: getCategoryApplications(applications, "OFFERS").length,
      CLOSED: getCategoryApplications(applications, "CLOSED").length,
    }),
    [applications],
  );

  const filteredApplications = useMemo(() => {
    let result = getCategoryApplications(applications, category);

    if (statusFilter !== "ALL") {
      result = result.filter((app) => app.status === statusFilter);
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((app) =>
        [app.company_name, app.job_title, app.location].some((value) =>
          value?.toLowerCase().includes(query),
        ),
      );
    }

    return result;
  }, [applications, category, statusFilter, search]);

  const formatStatus = (status) => {
    return (status || "UNKNOWN")
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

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

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const availableStatuses = [
    "APPLIED",
    "VIEWED",
    "ASSESSMENT",
    "INTERVIEW_SCHEDULED",
    "INTERVIEWED",
    "NO_RESPONSE",
    "ACCEPTED",
    "OFFER_RECEIVED",
    "REJECTED",
    "ABANDONED",
  ];

  const handleDeleteApplication = async (application) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${application.job_title}" at "${application.company_name}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await applicationService.delete(application.id);

      setApplications((previous) =>
        previous.filter((item) => item.id !== application.id),
      );
    } catch (err) {
      console.error("Application deletion failed:", err);
      alert("Unable to delete application. Please try again.");
    }
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-[#85866B]">
            YOUR JOB SEARCH
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Applications<span className="text-[#C76B4A]">.</span>
          </h1>

          <p className="mt-2 text-sm text-[#85807A]">
            Keep every opportunity organized in one place.
          </p>
        </div>

        <Link
          to="/applications/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B65C3D]"
        >
          <Plus size={18} />
          Add Application
        </Link>
      </section>

      {/* Category tabs */}
      <section className="flex gap-2 overflow-x-auto border-b border-[#28242A]/10 pb-3">
        {categories.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => {
              setCategory(item.value);
              setStatusFilter("ALL");
            }}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              category === item.value
                ? "bg-[#28242A] text-white"
                : "text-[#716C68] hover:bg-[#FFFCF7]"
            }`}
          >
            {item.label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                category === item.value
                  ? "bg-white/15 text-white"
                  : "bg-[#E5D8C7] text-[#716C68]"
              }`}
            >
              {categoryCounts[item.value]}
            </span>
          </button>
        ))}
      </section>

      {/* Search and filters */}
      <section className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85807A]"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search company, job title or location..."
            className="w-full rounded-xl border border-[#28242A]/10 bg-[#FFFCF7] py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#A69D93] focus:border-[#C76B4A]"
          />
        </div>

        <div className="relative sm:w-56">
          <SlidersHorizontal
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#85807A]"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#28242A]/10 bg-[#FFFCF7] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#C76B4A]"
          >
            <option value="ALL">All statuses</option>

            {availableStatuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Application list */}
      <section className="overflow-hidden rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7]">
        <div className="flex items-center justify-between border-b border-[#28242A]/10 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-semibold">Your applications</h2>
            <p className="mt-1 text-xs text-[#85807A]">
              {filteredApplications.length} record
              {filteredApplications.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            aria-label="Refresh applications"
            className="rounded-lg border border-[#28242A]/10 p-2.5 text-[#716C68] transition hover:bg-[#F4EFE6] disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#C76B4A] border-t-transparent" />
              <p className="text-sm text-[#85807A]">Loading applications...</p>
            </div>
          </div>
        ) : error ? (
          <div className="px-5 py-16 text-center">
            <AlertCircle size={34} className="mx-auto mb-3 text-[#C76B4A]" />
            <p className="text-sm font-medium">{error}</p>
            <button
              type="button"
              onClick={fetchApplications}
              className="mt-4 text-sm font-semibold text-[#B65C3D] hover:underline"
            >
              Try again
            </button>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <BriefcaseBusiness
              size={36}
              className="mx-auto mb-3 text-[#B8AA98]"
            />
            <p className="font-semibold">No applications found</p>
            <p className="mt-1 text-sm text-[#85807A]">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#28242A]/10">
            {filteredApplications.map((app) => (
              <article
                key={app.id}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#F4EFE6]/50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{app.job_title}</h3>

                  <p className="mt-1 text-sm text-[#716C68]">
                    {app.company_name}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#85807A]">
                    {app.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} />
                        {app.location}
                      </span>
                    )}

                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      Applied {formatDate(app.application_date)}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <span
                    className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[app.status] || "bg-[#E8E5E1] text-[#77716B]"
                    }`}
                  >
                    {formatStatus(app.status)}
                  </span>

                  <Link
                    to={`/applications/${app.id}`}
                    className="rounded-lg border border-[#28242A]/10 px-3 py-2 text-xs font-semibold text-[#716C68] transition hover:border-[#C76B4A] hover:text-[#B65C3D]"
                  >
                    View Details
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDeleteApplication(app)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
