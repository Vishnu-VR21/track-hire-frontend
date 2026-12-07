import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Menu, X } from "lucide-react";

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);
  return (
    <div className="flex min-h-screen flex-col bg-[#F4EFE6] text-[#28242A]">
      {/* Floating Navbar */}

      <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2">
        <nav className="relative flex items-center justify-between rounded-full border border-[#28242A]/10 bg-[#FFFCF7]/95 px-5 py-3 shadow-[0_8px_30px_rgba(40,36,42,0.08)] backdrop-blur-xl sm:px-7">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C76B4A] text-white">
              <BriefcaseBusiness size={19} />
            </div>

            <span className="text-lg font-bold tracking-tight">
              trackhire<span className="text-[#C76B4A]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-sm font-medium text-[#6F6968] md:flex">
            <Link to="/#features" className="transition hover:text-[#C76B4A]">
              Features
            </Link>

            <Link
              to="/#how-it-works"
              className="transition hover:text-[#C76B4A]"
            >
              How it works
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              to="/login"
              className="text-sm font-semibold transition hover:text-[#C76B4A]"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 rounded-full bg-[#28242A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C76B4A]"
            >
              Get started
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#28242A]/5 text-[#28242A] transition hover:bg-[#C76B4A]/10 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          {/* Mobile Dropdown */}
          {menuOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+12px)] rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-4 shadow-[0_15px_40px_rgba(40,36,42,0.12)] md:hidden">
              <div className="flex flex-col gap-1">
                <Link
                  to="/#features"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#6F6968] transition hover:bg-[#F4EFE6] hover:text-[#C76B4A]"
                >
                  Features
                </Link>

                <Link
                  to="/#how-it-works"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#6F6968] transition hover:bg-[#F4EFE6] hover:text-[#C76B4A]"
                >
                  How it works
                </Link>
              </div>

              <div className="my-3 border-t border-[#28242A]/10" />

              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-[#F4EFE6]"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#28242A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#C76B4A]"
                >
                  Get started
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Page Content */}
      <main className="flex-1 pt-24">
        <Outlet />
      </main>

      {/* Shared Footer */}
      <footer className="border-t border-[#28242A]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-sm text-[#77706D] sm:flex-row lg:px-10">
          <Link to="/" className="font-bold tracking-tight text-[#28242A]">
            trackhire<span className="text-[#C76B4A]">.</span>
          </Link>

          <p>
            © {new Date().getFullYear()} TrackHire. Built for your next
            opportunity.
          </p>

          <Link
            to="/login"
            className="font-medium transition hover:text-[#C76B4A]"
          >
            Sign in <ArrowUpRight className="inline" size={14} />
          </Link>
        </div>
      </footer>
    </div>
  );
}
