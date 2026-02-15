import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Aisha Karimova",
    grade: "Grade 10, Almaty",
    quote:
      "OQU.ai helped me go from 68% to 94% on my History SOR in just three weeks. The flashcards are addictive.",
    avatar: "AK",
    gradient: "from-indigo-500 to-indigo-400",
  },
  {
    name: "Daniyar Suleimenov",
    grade: "Grade 11, Astana",
    quote:
      "The mock exams feel exactly like the real thing. I walked into my SOCH completely calm because I had already practiced so many times.",
    avatar: "DS",
    gradient: "from-emerald-500 to-emerald-400",
  },
  {
    name: "Madina Nurlan",
    grade: "Grade 9, Shymkent",
    quote:
      "I love being able to upload my own notes and turn them into study materials. The progress tracking keeps me motivated every day.",
    avatar: "MN",
    gradient: "from-indigo-500 to-emerald-400",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative px-6 py-24">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/3"
        style={{
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle at center, rgba(99,102,241,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Students love OQU.ai
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/40">
            Hear from students who transformed their exam results.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="glass group rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.06]"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed text-white/60">
                {`"${testimonial.quote}"`}
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.gradient}`}
                >
                  <span className="text-xs font-bold text-white">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-white/40">{testimonial.grade}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
