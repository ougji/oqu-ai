import { UserPlus, Upload, Brain, Trophy } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create your profile",
    description: "Sign up and select your grade, subjects, and upcoming exam dates.",
  },
  {
    step: "02",
    icon: Upload,
    title: "Add your materials",
    description: "Upload SOR and SOCH study resources or use our curated library.",
  },
  {
    step: "03",
    icon: Brain,
    title: "Study with flashcards",
    description: "Master concepts with interactive cards designed for active recall.",
  },
  {
    step: "04",
    icon: Trophy,
    title: "Take mock exams",
    description: "Test yourself under real conditions and track your progress over time.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            From sign-up to top scores
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/40">
            Four simple steps to transform your exam preparation.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line (desktop) */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[72px] hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(99,102,241,0.3), rgba(16,185,129,0.3), transparent)",
            }}
            aria-hidden="true"
          />

          {steps.map((step, index) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              {/* Step number */}
              <div className="relative mb-6">
                <div className="glass-strong flex h-16 w-16 items-center justify-center rounded-2xl">
                  <step.icon className={`h-7 w-7 ${index % 2 === 0 ? "text-indigo-400" : "text-emerald-400"}`} />
                </div>
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white">
                  {step.step}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/40">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
