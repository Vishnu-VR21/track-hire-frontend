import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  UserRound,
  ChevronRight,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

export default function UserLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigation = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Applications",
      path: "/applications",
      icon: BriefcaseBusiness,
    },
    {
      name: "Interviews",
      path: "/interviews",
      icon: CalendarDays,
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: Bell,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/login", { replace: true });
      setLoggingOut(false);
    }
  };

  const getInitials = () => {
    const firstName = user?.first_name || "";
    const lastName = user?.last_name || "";

    if (firstName || lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    }

    return user?.username?.charAt(0).toUpperCase() || "U";
  };

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#28242A]">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#28242A]/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#28242A]/10 bg-[#FFFCF7] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#28242A]/10 px-7">
          <NavLink
            to="/dashboard"
            className="text-2xl font-bold tracking-tight"
          >
            track<span className="text-[#C76B4A]">hire</span>
            <span className="ml-1 text-[#C76B4A]">.</span>
          </NavLink>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-[#F4EFE6] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#85866B]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#C76B4A]/10 text-[#B65C3D]"
                        : "text-[#716C68] hover:bg-[#F4EFE6] hover:text-[#28242A]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {item.name}
                      </span>

                      {isActive && <ChevronRight size={16} />}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#28242A]/10 p-5">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#F4EFE6] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C76B4A] text-sm font-semibold text-white">
              {getInitials()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {user?.first_name || user?.username}
                {user?.last_name ? ` ${user.last_name}` : ""}
              </p>
              <p className="truncate text-xs text-[#85866B]">
                {user?.email || "TrackHire Member"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#A64F3A] transition hover:bg-[#C76B4A]/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={19} />
            {loggingOut ? "Logging out..." : "Log out"}
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#28242A]/10 bg-[#F4EFE6]/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#28242A]/10 bg-[#FFFCF7] p-2.5 hover:bg-[#E5D8C7] lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-sm font-semibold">Your workspace</p>
              <p className="hidden text-xs text-[#85866B] sm:block">
                Keep your job search organized.
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C76B4A]/20 bg-[#C76B4A]/10 text-sm font-semibold text-[#B65C3D]">
            {getInitials()}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
