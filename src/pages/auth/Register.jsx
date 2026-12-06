import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  UserRound,
  Mail,
  LockKeyhole,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      general: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = {};

    Object.entries(formData).forEach(([field, value]) => {
      if (!value.trim()) {
        newErrors[field] = "This field is required.";
      }
    });

    if (
      formData.password &&
      formData.confirm_password &&
      formData.password !== formData.confirm_password
    ) {
      newErrors.confirm_password = "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      await register(formData);

      navigate("/login", {
        replace: true,
        state: {
          message: "Registration successful. You can now sign in.",
        },
      });
    } catch (err) {
      const responseData = err.response?.data;

      if (responseData && typeof responseData === "object") {
        const backendErrors = {};

        Object.entries(responseData).forEach(([field, messages]) => {
          backendErrors[field] = Array.isArray(messages)
            ? messages.join(" ")
            : String(messages);
        });

        setErrors(backendErrors);
      } else {
        setErrors({
          general: "Registration failed. Please try again.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-[#A59B91] disabled:opacity-60";

  const fieldClass =
    "flex items-center rounded-xl border border-[#28242A]/15 bg-[#F4EFE6]/50 px-4 transition focus-within:border-[#C76B4A] focus-within:ring-2 focus-within:ring-[#C76B4A]/10";

  const renderError = (field) =>
    errors[field] ? (
      <p className="mt-1.5 text-xs text-red-600">{errors[field]}</p>
    ) : null;

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-14 sm:px-8">
      <div className="w-full max-w-lg">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C76B4A] text-white shadow-lg shadow-[#C76B4A]/20">
            <BriefcaseBusiness size={27} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76B4A]">
            Get started
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Create your account
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#77706D]">
            Start organizing your applications and managing your job search.
          </p>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-6 shadow-[0_15px_50px_rgba(40,36,42,0.06)] sm:p-8"
        >
          {/* General Error */}
          {errors.general && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errors.general}
            </div>
          )}

          {/* Name Fields */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="first_name"
              >
                First name
              </label>

              <div className={fieldClass}>
                <UserRound size={18} className="shrink-0 text-[#938B85]" />
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={formData.first_name}
                  onChange={handleChange}
                  disabled={loading}
                  className={inputClass}
                />
              </div>
              {renderError("first_name")}
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="last_name"
              >
                Last name
              </label>

              <div className={fieldClass}>
                <UserRound size={18} className="shrink-0 text-[#938B85]" />
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={formData.last_name}
                  onChange={handleChange}
                  disabled={loading}
                  className={inputClass}
                />
              </div>
              {renderError("last_name")}
            </div>
          </div>

          {/* Username */}
          <div className="mt-5">
            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="username"
            >
              Username
            </label>

            <div className={fieldClass}>
              <UserRound size={18} className="shrink-0 text-[#938B85]" />
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                disabled={loading}
                className={inputClass}
              />
            </div>
            {renderError("username")}
          </div>

          {/* Email */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold" htmlFor="email">
              Email address
            </label>

            <div className={fieldClass}>
              <Mail size={18} className="shrink-0 text-[#938B85]" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                className={inputClass}
              />
            </div>
            {renderError("email")}
          </div>

          {/* Password */}
          <div className="mt-5">
            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="password"
            >
              Password
            </label>

            <div className={fieldClass}>
              <LockKeyhole size={18} className="shrink-0 text-[#938B85]" />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                className={inputClass}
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
            {renderError("password")}
          </div>

          {/* Confirm Password */}
          <div className="mt-5">
            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="confirm_password"
            >
              Confirm password
            </label>

            <div className={fieldClass}>
              <LockKeyhole size={18} className="shrink-0 text-[#938B85]" />

              <input
                id="confirm_password"
                name="confirm_password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={formData.confirm_password}
                onChange={handleChange}
                disabled={loading}
                className={inputClass}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((previous) => !previous)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="shrink-0 text-[#938B85] transition hover:text-[#C76B4A]"
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {renderError("confirm_password")}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C76B4A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#AA5639] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              "Creating account..."
            ) : (
              <>
                Create account
                <ArrowRight size={17} />
              </>
            )}
          </button>

          <p className="mt-6 text-center text-sm text-[#77706D]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#C76B4A] transition hover:text-[#AA5639]"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
