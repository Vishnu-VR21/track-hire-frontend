import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  Layers3,
  MoveUpRight,
  Sparkles,
  TrendingUp,
  Bell,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Every application, accounted for.",
    description:
      "Keep company details, job descriptions, contacts and application history together.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Interviews without the chaos.",
    description:
      "Organize interview rounds, dates and meeting details without losing track.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Follow up at the right time.",
    description: "Get useful reminders when applications need your attention.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "See your progress clearly.",
    description:
      "Understand your application journey through a simple progress dashboard.",
  },
];

const applications = [
  {
    company: "Linear",
    role: "Frontend Developer",
    status: "Interview",
    color: "#7772A8",
    initials: "L",
  },
  {
    company: "Notion",
    role: "React Developer",
    status: "Applied",
    color: "#777F68",
    initials: "N",
  },
  {
    company: "Figma",
    role: "UI Engineer",
    status: "Follow-up",
    color: "#C76B4A",
    initials: "F",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#F4EFE6] text-[#28242A]">

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#85866B]/30 bg-[#85866B]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#6D7458]">
              <Sparkles size={14} />A better way to job hunt
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Your next opportunity deserves
              <span className="font-serif italic font-normal text-[#C76B4A]">
                {" "}
                better organization.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#77706D]">
              Job searching is already challenging. Keep your applications,
              interviews and follow-ups organized in one thoughtful workspace.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C76B4A] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#AA5639]"
              >
                Start organizing
                <ArrowRight size={18} />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#28242A]/20 px-7 py-4 text-sm font-semibold transition hover:border-[#C76B4A] hover:text-[#C76B4A]"
              >
                Explore features
                <MoveUpRight size={17} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm text-[#77706D]">
              <div className="flex -space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F4EFE6] bg-[#85866B] text-xs font-bold text-white">
                  T
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F4EFE6] bg-[#C76B4A] text-xs font-bold text-white">
                  H
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F4EFE6] bg-[#7772A8] text-xs font-bold text-white">
                  J
                </div>
              </div>
              <span>A calmer way to manage your job search.</span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#D8BCA2]/40 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#85866B]/20 blur-3xl" />

            <div className="relative rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-5 shadow-[0_25px_80px_rgba(40,36,42,0.10)] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#28242A]/10 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#938B85]">
                    YOUR WORKSPACE
                  </p>
                  <h3 className="mt-1 text-lg font-bold">Overview</h3>
                </div>
                <div className="rounded-lg bg-[#85866B]/10 p-2 text-[#85866B]">
                  <Layers3 size={20} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 py-6 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F4EFE6] p-4">
                  <p className="text-xs text-[#77706D]">Applications</p>
                  <p className="mt-2 text-3xl font-semibold">24</p>
                  <p className="mt-1 text-xs text-[#85866B]">Total tracked</p>
                </div>

                <div className="rounded-xl bg-[#F4EFE6] p-4">
                  <p className="text-xs text-[#77706D]">Interviews</p>
                  <p className="mt-2 text-3xl font-semibold">06</p>
                  <p className="mt-1 text-xs text-[#C76B4A]">In progress</p>
                </div>

                <div className="col-span-2 rounded-xl bg-[#28242A] p-4 text-white sm:col-span-1">
                  <p className="text-xs text-white/60">Follow-ups</p>
                  <p className="mt-2 text-3xl font-semibold">03</p>
                  <p className="mt-1 text-xs text-[#E4B19C]">Need attention</p>
                </div>
              </div>

              <div className="flex items-center justify-between pb-4">
                <h4 className="text-sm font-bold">Recent applications</h4>
                <span className="text-xs font-semibold text-[#C76B4A]">
                  View all
                </span>
              </div>

              <div className="space-y-3">
                {applications.map((application) => (
                  <div
                    key={application.company}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#28242A]/10 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                        style={{ backgroundColor: application.color }}
                      >
                        {application.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {application.company}
                        </p>
                        <p className="truncate text-xs text-[#938B85]">
                          {application.role}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#F4EFE6] px-3 py-1.5 text-[10px] font-semibold text-[#6F6968]">
                      {application.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#85866B]/10 p-4">
                <div className="rounded-lg bg-[#85866B]/15 p-2 text-[#6D7458]">
                  <Clock3 size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold">Stay one step ahead</p>
                  <p className="mt-1 text-xs text-[#77706D]">
                    Your upcoming tasks, all in one place.
                  </p>
                </div>
                <CircleCheck className="ml-auto text-[#85866B]" size={20} />
              </div>
            </div>

            <div className="absolute -bottom-7 -right-3 hidden items-center gap-3 rounded-xl border border-[#28242A]/10 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-lg bg-[#C76B4A]/10 p-2 text-[#C76B4A]">
                <Check size={18} />
              </div>
              <div>
                <p className="text-xs font-bold">Nothing gets lost.</p>
                <p className="text-[10px] text-[#938B85]">
                  Keep everything organized.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="h-px bg-[#28242A]/15" />
        </div>

        {/* Features */}
        <section
          id="features"
          className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76B4A]">
                Everything in its place
              </p>
              <h2 className="mt-5 max-w-md text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Less juggling.
                <span className="font-serif italic font-normal text-[#85866B]">
                  {" "}
                  More moving forward.
                </span>
              </h2>
              <p className="mt-6 max-w-sm leading-8 text-[#77706D]">
                From the first application to the final interview, keep your
                entire job search journey organized.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.number}
                    className="group rounded-2xl border border-[#28242A]/10 bg-[#FFFCF7] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C76B4A]/50 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-[#C76B4A]/10 p-3 text-[#C76B4A]">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-semibold text-[#A59B91]">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-lg font-bold leading-snug">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#77706D]">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-[#28242A] text-[#F4EFE6]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99578]">
                Your journey, simplified
              </p>
              <h2 className="mt-5 max-w-lg text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                One workspace.
                <span className="font-serif italic font-normal text-[#D99578]">
                  {" "}
                  A clearer direction.
                </span>
              </h2>
            </div>

            <div className="space-y-6">
              {[
                [
                  "01",
                  "Add your applications",
                  "Save company, role and recruiter details.",
                ],
                [
                  "02",
                  "Keep track of every stage",
                  "Record progress, interviews and outcomes.",
                ],
                [
                  "03",
                  "Act when it matters",
                  "Use reminders to manage follow-ups and important dates.",
                ],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex gap-5 border-b border-white/15 pb-6"
                >
                  <span className="font-serif text-2xl italic text-[#D99578]">
                    {number}
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 py-24 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76B4A]">
              Make room for what matters
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Your next chapter starts with a little organization.
            </h2>
            <p className="mx-auto mt-5 max-w-lg leading-7 text-[#77706D]">
              Bring your job search into one place and spend more time focusing
              on the opportunities ahead.
            </p>

            <Link
              to="/register"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C76B4A] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#AA5639]"
            >
              Create your account
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
