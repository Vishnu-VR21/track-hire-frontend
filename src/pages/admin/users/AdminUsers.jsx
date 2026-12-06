
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  Search,
  RefreshCw,
  CalendarDays,
  Mail,
  AlertCircle,
} from "lucide-react";

import adminService from "../../../services/adminService";

function formatDate(date) {
  if (!date) return "Unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getFullName(user) {
  const name = `${user.first_name || ""} ${user.last_name || ""}`.trim();
  return name || "Name not provided";
}

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
      setSearch("");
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
          "Unable to load users."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) => {
      const searchableText = [
        user.username,
        user.first_name,
        user.last_name,
        user.email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [users, search]);

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#C76B4A]">
          Administration
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-[#28242A]">
          User Management
        </h1>

        <p className="mt-2 text-sm text-[#817A76]">
          View and search registered TrackHire users.
        </p>
      </div>

      {/* User count and refresh */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm rounded-2xl border border-[#E5D8C7] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#817A76]">
                Total Registered Users
              </p>

              <p className="mt-2 text-4xl font-bold text-[#28242A]">
                {loading ? "—" : users.length}
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#C76B4A]">
              <Users size={23} />
            </div>
          </div>
        </div>

        <button
          onClick={() => fetchUsers(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#E5D8C7] bg-white px-5 py-3 text-sm font-semibold text-[#28242A] transition hover:bg-[#F8F3EC] disabled:cursor-not-allowed disabled:opacity-50 sm:self-center"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-[#E5D8C7] bg-white p-5 shadow-sm">
        <label
          htmlFor="user-search"
          className="mb-3 block text-sm font-semibold text-[#28242A]"
        >
          Search Users
        </label>

        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A91]"
          />

          <input
            id="user-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search username, name, or email..."
            className="w-full rounded-xl border border-[#E5D8C7] bg-[#FDFBF8] py-3 pl-12 pr-4 text-sm text-[#28242A] outline-none transition placeholder:text-[#A49A91] focus:border-[#C76B4A] focus:ring-2 focus:ring-[#C76B4A]/10"
          />
        </div>

        {!loading && !error && (
          <p className="mt-3 text-xs text-[#817A76]">
            Showing {filteredUsers.length} of {users.length} users
          </p>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />

          <div>
            <p className="font-semibold">Unable to load users</p>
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

      {/* Users table */}
      <section className="overflow-hidden rounded-2xl border border-[#E5D8C7] bg-white shadow-sm">
        <div className="border-b border-[#E5D8C7] p-5">
          <h2 className="font-bold text-[#28242A]">
            Registered Users
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-[#817A76]">
            Loading users...
          </div>
        ) : !error && filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <Users size={32} className="mx-auto text-[#B8AA9B]" />

            <p className="mt-3 font-semibold text-[#28242A]">
              {users.length === 0
                ? "No registered users"
                : "No matching users"}
            </p>

            <p className="mt-1 text-sm text-[#817A76]">
              {users.length === 0
                ? "Registered users will appear here."
                : "Try a different search term."}
            </p>
          </div>
        ) : !error ? (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-[#F8F3EC] text-xs uppercase tracking-wider text-[#817A76]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">User</th>
                    <th className="px-6 py-4 font-semibold">Username</th>
                    <th className="px-6 py-4 font-semibold">Email</th>
                    <th className="px-6 py-4 font-semibold">
                      Date Joined
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0E9DF]">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-[#FDFBF8]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE6] text-sm font-bold text-[#C76B4A]">
                            {(user.username || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <span className="text-sm font-semibold text-[#28242A]">
                            {getFullName(user)}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-[#625D61]">
                        @{user.username}
                      </td>

                      <td className="px-6 py-4 text-sm text-[#625D61]">
                        {user.email || "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-[#625D61]">
                        {formatDate(user.date_joined)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="divide-y divide-[#F0E9DF] md:hidden">
              {filteredUsers.map((user) => (
                <div key={user.id} className="space-y-3 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4EFE6] text-sm font-bold text-[#C76B4A]">
                      {(user.username || "U")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#28242A]">
                        {getFullName(user)}
                      </p>

                      <p className="truncate text-xs text-[#817A76]">
                        @{user.username}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pl-1">
                    <p className="flex items-center gap-2 break-all text-xs text-[#817A76]">
                      <Mail size={14} className="shrink-0" />
                      {user.email || "No email"}
                    </p>

                    <p className="flex items-center gap-2 text-xs text-[#817A76]">
                      <CalendarDays size={14} />
                      Joined {formatDate(user.date_joined)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}
