import {
  Layers,
  FileCheck,
  Library,
  BarChart3,
  Sparkles,
  Clock,
} from "lucide-react"

const features = [
  {
    icon: Library,
    title: "Study Library",
    description:
      "Upload and organize your SOR and SOCH materials. Tag by subject, grade, and exam type for instant access.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: Layers,
    title: "Smart Flashcards",
    description:
      "Interactive flip cards with edit-in-place. Master key concepts with spaced repetition designed for the Kazakh curriculum.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: FileCheck,
    title: "Mock Exams",
    description:
      "Timed practice tests that mirror real SOR and SOCH formats. Get instant scoring and detailed feedback.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Visual dashboards showing your growth across every subject. Know exactly where to focus your study time.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Hints",
    description:
      "Stuck on a question? Get intelligent hints that guide you to the answer without giving it away.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: Clock,
    title: "Study Streaks",
    description:
      "Build daily habits with streak tracking. Stay motivated and consistent through the entire exam season.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative px-6 py-24">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2"
        style={{
          width: "300px",
          height: "500px",
          background:
            "radial-gradient(circle at center, rgba(16,185,129,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything you need to succeed
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/40">
            Purpose-built tools for Kazakhstani students, designed around the SOR and SOCH exam format.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`glass group rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.12]`}
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${feature.bg} border ${feature.border}`}
              >
                <feature.icon className={`h-5 w-5 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/40">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
