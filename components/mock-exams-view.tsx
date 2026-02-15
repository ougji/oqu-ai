"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Trophy,
} from "lucide-react"

interface MockExam {
  id: string
  title: string
  subject: string
  type: "SOR" | "SOCH"
  questions: number
  duration: string
  status: "not_started" | "in_progress" | "completed"
  score?: number
  bestScore?: number
}

const initialExams: MockExam[] = [
  {
    id: "1",
    title: "SOR 3: Golden Horde to Kazakh Khanate",
    subject: "History of Kazakhstan",
    type: "SOR",
    questions: 15,
    duration: "40 min",
    status: "completed",
    score: 85,
    bestScore: 85,
  },
  {
    id: "2",
    title: "SOR 2: Quadratic Functions & Inequalities",
    subject: "Algebra",
    type: "SOR",
    questions: 12,
    duration: "35 min",
    status: "in_progress",
    score: 60,
  },
  {
    id: "3",
    title: "SOCH 1: Cell Biology & Genetics",
    subject: "Biology",
    type: "SOCH",
    questions: 25,
    duration: "60 min",
    status: "not_started",
  },
  {
    id: "4",
    title: "SOR 1: Mechanics & Motion",
    subject: "Physics",
    type: "SOR",
    questions: 10,
    duration: "30 min",
    status: "completed",
    score: 92,
    bestScore: 92,
  },
  {
    id: "5",
    title: "SOCH 1: Semester Review",
    subject: "Kazakh Language",
    type: "SOCH",
    questions: 20,
    duration: "50 min",
    status: "not_started",
  },
  {
    id: "6",
    title: "SOR 4: Modern Kazakhstan",
    subject: "History of Kazakhstan",
    type: "SOR",
    questions: 15,
    duration: "40 min",
    status: "not_started",
  },
]

const statusConfig = {
  not_started: {
    label: "Not Started",
    icon: AlertCircle,
    color: "text-white/40",
    bg: "bg-white/[0.05]",
    border: "border-white/10",
  },
  in_progress: {
    label: "In Progress",
    icon: Clock,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
}

export function MockExamsView() {
  const [exams, setExams] = useState<MockExam[]>(initialExams)
  const [filter, setFilter] = useState<"all" | "not_started" | "in_progress" | "completed">("all")

  const completedCount = exams.filter((e) => e.status === "completed").length
  const avgScore =
    exams
      .filter((e) => e.score !== undefined)
      .reduce((acc, e) => acc + (e.score ?? 0), 0) /
    (exams.filter((e) => e.score !== undefined).length || 1)

  const handleStart = (id: string) => {
    setExams((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              status: "completed" as const,
              score: Math.floor(Math.random() * 30 + 70),
              bestScore: e.bestScore
                ? Math.max(e.bestScore, Math.floor(Math.random() * 30 + 70))
                : Math.floor(Math.random() * 30 + 70),
            }
          : e
      )
    )
  }

  const handleRetry = (id: string) => {
    setExams((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e
        const newScore = Math.floor(Math.random() * 30 + 70)
        return {
          ...e,
          score: newScore,
          bestScore: Math.max(e.bestScore ?? 0, newScore),
        }
      })
    )
  }

  const filtered = exams.filter(
    (e) => filter === "all" || e.status === filter
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Mock Exams
          </h2>
          <p className="mt-1 text-sm text-white/40">
            {completedCount} of {exams.length} completed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15">
              <Trophy className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-white">
                {Math.round(avgScore)}%
              </p>
              <p className="text-[11px] text-white/40">Average Score</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-white">
                {completedCount}
              </p>
              <p className="text-[11px] text-white/40">Completed</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15">
              <AlertCircle className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-white">
                {exams.filter((e) => e.status === "not_started").length}
              </p>
              <p className="text-[11px] text-white/40">Remaining</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {(
          [
            { value: "all", label: "All" },
            { value: "not_started", label: "Not Started" },
            { value: "in_progress", label: "In Progress" },
            { value: "completed", label: "Completed" },
          ] as const
        ).map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              filter === f.value
                ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-300"
                : "border-white/10 bg-white/[0.03] text-white/40 hover:bg-white/[0.06]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((exam) => {
          const status = statusConfig[exam.status]
          const StatusIcon = status.icon
          return (
            <div
              key={exam.id}
              className="glass group rounded-xl p-5 transition-all duration-200 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-white">
                    {exam.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-white/40">{exam.subject}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`${status.bg} ${status.border} ${status.color}`}
                >
                  <StatusIcon className="mr-1 h-3 w-3" />
                  {status.label}
                </Badge>
              </div>

              <div className="mb-4 flex items-center gap-4 text-xs text-white/40">
                <span className="flex items-center gap-1">
                  <span className="font-mono text-white/60">
                    {exam.questions}
                  </span>{" "}
                  questions
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {exam.duration}
                </span>
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    exam.type === "SOR"
                      ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
                      : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  {exam.type}
                </Badge>
              </div>

              {exam.score !== undefined && (
                <div className="mb-4">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] text-white/40">
                      Last Score
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${
                        exam.score >= 80
                          ? "text-emerald-400"
                          : exam.score >= 60
                            ? "text-amber-400"
                            : "text-red-400"
                      }`}
                    >
                      {exam.score}%
                    </span>
                  </div>
                  <Progress
                    value={exam.score}
                    className="h-1.5 bg-white/[0.06]"
                  />
                  {exam.bestScore && (
                    <p className="mt-1 text-[10px] text-white/25">
                      Best: {exam.bestScore}%
                    </p>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                {exam.status === "not_started" && (
                  <Button
                    size="sm"
                    onClick={() => handleStart(exam.id)}
                    className="gap-1.5 bg-indigo-600 text-white hover:bg-indigo-500"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Start Exam
                  </Button>
                )}
                {exam.status === "in_progress" && (
                  <Button
                    size="sm"
                    onClick={() => handleStart(exam.id)}
                    className="gap-1.5 bg-amber-600 text-white hover:bg-amber-500"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Continue
                  </Button>
                )}
                {exam.status === "completed" && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRetry(exam.id)}
                    className="gap-1.5 text-white/50 hover:bg-white/[0.06] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retry
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
