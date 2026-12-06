import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import useAuth from "./hooks/useAuth";

import PublicLayout from "./layouts/PublicLayout";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import LandingPage from "./pages/landing/LandingPage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/user/dashboard/Dashboard";
import Applications from "./pages/user/applications/Applications";
import AddApplication from "./pages/user/applications/AddApplication";
import ApplicationDetails from "./pages/user/applications/ApplicationDetails";
import Interviews from "./pages/user/interviews/Interviews";
import Notifications from "./pages/user/notifications/Notifications";
import Settings from "./pages/user/settings/Settings";

import AdminDashboard from "./pages/admin/dashboard/AdminDashboard";
import AdminUsers from "./pages/admin/users/AdminUsers";
import AdminFeedback from "./pages/admin/feedback/AdminFeedback";
import AdminAnnouncements from "./pages/admin/announcements/AdminAnnouncements";

export default function App() {
  const { loading, isAuthenticated, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4EFE6] text-[#28242A]">
        Loading TrackHire...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate
                  to={isAdmin ? "/admin/dashboard" : "/dashboard"}
                  replace
                />
              ) : (
                <LandingPage />
              )
            }
          />

          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate
                  to={isAdmin ? "/admin/dashboard" : "/dashboard"}
                  replace
                />
              ) : (
                <Login />
              )
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated ? (
                <Navigate
                  to={isAdmin ? "/admin/dashboard" : "/dashboard"}
                  replace
                />
              ) : (
                <Register />
              )
            }
          />
        </Route>

        {/* User dashboard pages */}
        <Route
          element={
            !isAuthenticated ? (
              <Navigate to="/login" replace />
            ) : isAdmin ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <UserLayout />
            )
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/add" element={<AddApplication />} />
          <Route path="/applications/:id" element={<ApplicationDetails />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Admin dashboard pages */}
        <Route
          path="/admin"
          element={
            !isAuthenticated ? (
              <Navigate to="/login" replace />
            ) : !isAdmin ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AdminLayout />
            )
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />

          <Route path="users" element={<AdminUsers />} />

          <Route path="feedback" element={<AdminFeedback />} />

          <Route path="announcements" element={<AdminAnnouncements />} />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
