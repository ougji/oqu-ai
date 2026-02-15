"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      {/* Ambient glow effects */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "900px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, rgba(16,185,129,0.04) 45%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3"
        style={{
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle at center, rgba(16,185,129,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Pill badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span className="text-xs font-semibold tracking-wide text-indigo-300">
            AI-Powered Exam Preparation
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Ace your{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-indigo-300 bg-clip-text text-transparent">
            SOR
          </span>{" "}
          &{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
            SOCH
          </span>{" "}
          exams
        </h1>

        {/* Subheadline */}
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/50 sm:text-xl">
          The intelligent study platform built for Kazakhstani students. Flashcards, mock exams,
          and a personal study library — all tailored to the national curriculum.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group h-12 gap-2 bg-indigo-500 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400 hover:shadow-indigo-500/30"
            asChild
          >
            <Link href="/dashboard">
              Start Studying Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="h-12 px-8 text-base text-white/50 hover:bg-white/[0.06] hover:text-white"
            asChild
          >
            <a href="#features">See Features</a>
          </Button>
        </div>

        {/* Social proof line */}
        <p className="mt-12 text-sm text-white/30">
          Trusted by <span className="font-semibold text-white/50">12,000+</span> students across Kazakhstan
        </p>

        {/* Dashboard preview card */}
        <div className="relative mt-12 w-full max-w-3xl">
          <div className="glass-strong glow-indigo overflow-hidden rounded-2xl p-1">
            <div className="rounded-xl bg-[hsl(229,25%,8%)] p-6">
              {/* Mini dashboard mockup */}
              <div className="mb-4 flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/60" />
                <div className="ml-4 h-5 w-48 rounded-md bg-white/[0.06]" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {/* Stat cards */}
                {[
                  { label: "SOR Score", value: "87%", color: "from-indigo-500/20 to-indigo-500/5" },
                  { label: "SOCH Score", value: "92%", color: "from-emerald-500/20 to-emerald-500/5" },
                  { label: "Study Streak", value: "12d", color: "from-amber-500/20 to-amber-500/5" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-lg bg-gradient-to-br ${stat.color} border border-white/[0.06] p-4`}
                  >
                    <p className="text-[11px] font-medium text-white/40">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
              {/* Subject rows */}
              <div className="mt-4 space-y-2">
                {[
                  { name: "History of Kazakhstan", progress: 72, color: "bg-indigo-500" },
                  { name: "Algebra, Grade 10", progress: 85, color: "bg-emerald-500" },
                  { name: "Biology", progress: 45, color: "bg-amber-500" },
                ].map((subject) => (
                  <div
                    key={subject.name}
                    className="flex items-center gap-4 rounded-lg bg-white/[0.03] px-4 py-3"
                  >
                    <span className="flex-1 text-sm text-white/60">{subject.name}</span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={`h-full rounded-full ${subject.color}`}
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-white/40">{subject.progress}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Glow under card */}
          <div
            className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2"
            style={{
              width: "500px",
              height: "120px",
              background:
                "radial-gradient(ellipse at center, rgba(99,102,241,0.1) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
