import { TrendingUp, Users, BookOpen, Award } from "lucide-react"

const stats = [
  {
    value: "12,000+",
    label: "Active Students",
    icon: Users,
    description: "across all regions of Kazakhstan",
  },
  {
    value: "94%",
    label: "Avg. Score Increase",
    icon: TrendingUp,
    description: "after 30 days of practice",
  },
  {
    value: "5,200+",
    label: "Study Materials",
    icon: BookOpen,
    description: "aligned to the national curriculum",
  },
  {
    value: "98%",
    label: "Satisfaction Rate",
    icon: Award,
    description: "from student surveys",
  },
]

export function StatsSection() {
  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass group rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                <stat.icon className="h-5 w-5 text-indigo-400" />
              </div>
              <p className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white/70">{stat.label}</p>
              <p className="mt-0.5 text-xs text-white/30">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
