import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="relative px-6 py-24">
      <div className="relative mx-auto max-w-3xl">
        {/* Glow background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, rgba(16,185,129,0.04) 40%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="glass-strong glow-indigo rounded-3xl p-10 text-center sm:p-16">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to ace your exams?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/45">
            Join thousands of Kazakhstani students already using OQU.ai
            to prepare smarter and score higher on SOR and SOCH.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group h-12 gap-2 bg-indigo-500 px-10 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400 hover:shadow-indigo-500/30"
              asChild
            >
              <Link href="/dashboard">
                Start Studying Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-xs text-white/25">
            No credit card required. Free for all students.
          </p>
        </div>
      </div>
    </section>
  )
}
