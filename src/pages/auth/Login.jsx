import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  LockKeyhole,
  UserRound,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.username.trim() || !formData.password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await login({
        username: formData.username.trim(),
        password: formData.password,
      });

      const isAdmin = response.user.is_staff || response.user.is_superuser;

      navigate(isAdmin ? "/admin/dashboard" : "/dashboard", {
        replace: true,
      });
    } catch (err) {
      const responseData = err.response?.data;

      const message =
        responseData?.message ||
        responseData?.detail ||
        (typeof responseData === "object"
          ? Object.values(responseData).flat().join(" ")
          : null) ||
        "Unable to log in. Please check your credentials and try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-14 sm:px-8">
      <div className="w-full max-w-md">
        {/* Heading */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C76B4A] text-white shadow-lg shadow-[#C76B4A]/20">
            <BriefcaseBusiness size={27} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76B4A]">
            Welcome back
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Sign in to TrackHire
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#77706D]">
            Continue managing your applications and opportunities.
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-6 shadow-[0_15px_50px_rgba(40,36,42,0.06)] sm:p-8"
        >
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-semibold"
            >
              Username
            </label>

            <div className="flex items-center rounded-xl border border-[#28242A]/15 bg-[#F4EFE6]/50 px-4 transition focus-within:border-[#C76B4A] focus-within:ring-2 focus-within:ring-[#C76B4A]/10">
              <UserRound size={18} className="shrink-0 text-[#938B85]" />

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                disabled={loading}
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-[#A59B91] disabled:opacity-60"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mt-5">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold"
            >
              Password
            </label>

            <div className="flex items-center rounded-xl border border-[#28242A]/15 bg-[#F4EFE6]/50 px-4 transition focus-within:border-[#C76B4A] focus-within:ring-2 focus-within:ring-[#C76B4A]/10">
              <LockKeyhole size={18} className="shrink-0 text-[#938B85]" />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-[#A59B91] disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="shrink-0 text-[#938B85] transition hover:text-[#C76B4A]"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#AA5639] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              "Signing in..."
            ) : (
              <>
                Sign in
                <ArrowRight size={17} />
              </>
            )}
          </button>

          <p className="mt-6 text-center text-sm text-[#77706D]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#C76B4A] transition hover:text-[#AA5639]"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
