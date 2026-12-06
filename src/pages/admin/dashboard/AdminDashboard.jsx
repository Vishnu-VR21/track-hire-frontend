import { useCallback, useEffect, useState } from "react";
import {
  Users,
  MessageSquare,
  Megaphone,
  ArrowUpRight,
  RefreshCw,
  UserPlus,
  CalendarDays,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

import adminService from "../../../services/adminService";

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getFullName(user) {
  const name = `${user.first_name || ""} ${user.last_name || ""}`.trim();
  return name || user.username;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const data = await adminService.getAllUsers();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected response received from the server.");
      }

      setUsers(data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          "Unable to load dashboard data.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const recentUsers = users.slice(0, 5);

  const quickActions = [
    {
      title: "Manage Users",
      description: "View registered users on TrackHire.",
      path: "/admin/users",
      icon: Users,
    },
    {
      title: "Manage Feedback",
      description: "Review and respond to user feedback.",
      path: "/admin/feedback",
      icon: MessageSquare,
    },
    {
      title: "Announcements",
      description: "Send announcements to all users.",
      path: "/admin/announcements",
      icon: Megaphone,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[#C76B4A]">
            Administration
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#28242A]">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-[#817A76]">
            Overview of your TrackHire platform.
          </p>
        </div>

        <button
          onClick={() => fetchUsers(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5D8C7] bg-white px-4 py-3 text-sm font-semibold text-[#28242A] transition hover:bg-[#F8F3EC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Unable to load dashboard</p>
            <p className="mt-1">{error}</p>
            <button
              onClick={() => fetchUsers()}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Registered users */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E5D8C7] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#C76B4A]">
              <Users size={23} />
            </div>

            <span className="text-xs font-medium text-[#85866B]">
              Platform users
            </span>
          </div>

          <p className="mt-6 text-sm font-medium text-[#817A76]">
            Total Registered Users
          </p>

          <p className="mt-2 text-4xl font-bold tracking-tight text-[#28242A]">
            {loading ? "—" : users.length}
          </p>

          <p className="mt-2 text-xs text-[#817A76]">
            Excludes staff and superuser accounts
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5D8C7] bg-white p-6 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#85866B]">
            <UserPlus size={23} />
          </div>

          <p className="mt-6 text-sm font-medium text-[#817A76]">
            Recent registrations
          </p>

          <p className="mt-2 text-4xl font-bold tracking-tight text-[#28242A]">
            {loading ? "—" : recentUsers.length}
          </p>

          <p className="mt-2 text-xs text-[#817A76]">
            Latest five registered users
          </p>
        </div>
      </div>

      {/* Recent registrations */}
      <section className="overflow-hidden rounded-2xl border border-[#E5D8C7] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E5D8C7] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#28242A]">
              Recent Registrations
            </h2>
            <p className="mt-1 text-sm text-[#817A76]">
              The newest users to join TrackHire.
            </p>
          </div>

          <Link
            to="/admin/users"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C76B4A] hover:text-[#A95035]"
          >
            View all users
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-[#817A76]">
            Loading registrations...
          </div>
        ) : recentUsers.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={30} className="mx-auto text-[#B8AA9B]" />
            <p className="mt-3 font-semibold text-[#28242A]">
              No registered users yet
            </p>
            <p className="mt-1 text-sm text-[#817A76]">
              New registrations will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#F0E9DF]">
            {recentUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-sm font-bold text-[#C76B4A]">
                    {(user.username || "U").charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#28242A]">
                      {getFullName(user)}
                    </p>
                    <p className="truncate text-xs text-[#817A76]">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="hidden shrink-0 items-center gap-2 text-xs text-[#817A76] sm:flex">
                  <CalendarDays size={14} />
                  {formatDate(user.date_joined)}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#28242A]">Quick Actions</h2>
          <p className="mt-1 text-sm text-[#817A76]">
            Common administration tasks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.path}
                to={action.path}
                className="group rounded-2xl border border-[#E5D8C7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#C76B4A]/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#C76B4A]">
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#B8AA9B] transition group-hover:text-[#C76B4A]"
                  />
                </div>

                <h3 className="mt-5 font-bold text-[#28242A]">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#817A76]">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
