"use client"

import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Clock,
  TrendingUp,
  Zap,
  ChevronRight,
} from "lucide-react"

interface Subject {
  id: string
  name: string
  grade: string
  progress: number
  pendingSOR: number
  pendingSOCH: number
  color: "indigo" | "emerald" | "amber" | "rose"
  icon: string
}

const initialSubjects: Subject[] = [
  {
    id: "1",
    name: "History of Kazakhstan",
    grade: "10",
    progress: 72,
    pendingSOR: 2,
    pendingSOCH: 1,
    color: "indigo",
    icon: "🏛",
  },
  {
    id: "2",
    name: "Algebra",
    grade: "10",
    progress: 85,
    pendingSOR: 1,
    pendingSOCH: 0,
    color: "emerald",
    icon: "📐",
  },
  {
    id: "3",
    name: "Biology",
    grade: "10",
    progress: 60,
    pendingSOR: 3,
    pendingSOCH: 1,
    color: "amber",
    icon: "🧬",
  },
  {
    id: "4",
    name: "Physics",
    grade: "10",
    progress: 45,
    pendingSOR: 2,
    pendingSOCH: 2,
    color: "rose",
    icon: "⚡",
  },
  {
    id: "5",
    name: "Kazakh Language",
    grade: "10",
    progress: 90,
    pendingSOR: 0,
    pendingSOCH: 1,
    color: "emerald",
    icon: "📝",
  },
  {
    id: "6",
    name: "English",
    grade: "10",
    progress: 78,
    pendingSOR: 1,
    pendingSOCH: 0,
    color: "indigo",
    icon: "🌍",
  },
]

const colorMap = {
  indigo: {
    bar: "bg-indigo-500",
    badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]",
    dot: "bg-indigo-500",
  },
  emerald: {
    bar: "bg-emerald-500",
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]",
    dot: "bg-emerald-500",
  },
  amber: {
    bar: "bg-amber-500",
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.08)]",
    dot: "bg-amber-500",
  },
  rose: {
    bar: "bg-rose-500",
    badge: "bg-rose-500/15 text-rose-400 border-rose-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.08)]",
    dot: "bg-rose-500",
  },
}

const stats = [
  { label: "Subjects", value: "6", icon: BookOpen, color: "text-indigo-400" },
  { label: "Upcoming SORs", value: "9", icon: Clock, color: "text-amber-400" },
  { label: "Avg. Score", value: "78%", icon: TrendingUp, color: "text-emerald-400" },
  { label: "Study Streak", value: "12d", icon: Zap, color: "text-rose-400" },
]

export function DashboardView() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Welcome back, Aisha
        </h2>
        <p className="mt-1 text-sm text-white/40">
          {"You have 9 SORs and 5 SOCHs pending. Let's prepare!"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass group rounded-xl p-4 transition-all duration-300 hover:bg-white/[0.06]"
          >
            <div className="flex items-center justify-between">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <span className="font-mono text-2xl font-bold text-white">
                {stat.value}
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-white/40">{stat.label}</p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Your Subjects</h3>
          <span className="text-xs text-white/30">{initialSubjects.length} subjects</span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {initialSubjects.map((subject) => {
            const colors = colorMap[subject.color]
            const totalPending = subject.pendingSOR + subject.pendingSOCH
            return (
              <div
                key={subject.id}
                className={`glass group cursor-pointer rounded-xl p-5 transition-all duration-300 hover:bg-white/[0.06] ${colors.glow}`}
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-lg">
                      {subject.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {subject.name}
                      </h4>
                      <p className="text-xs text-white/30">
                        Grade {subject.grade}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/20 transition-transform group-hover:translate-x-0.5" />
                </div>

                <div className="mb-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] text-white/40">Progress</span>
                    <span className="font-mono text-xs font-semibold text-white/70">
                      {subject.progress}%
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full transition-all ${colors.bar}`}
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {subject.pendingSOR > 0 && (
                    <Badge
                      variant="outline"
                      className={`${colors.badge} text-[11px]`}
                    >
                      {subject.pendingSOR} SOR pending
                    </Badge>
                  )}
                  {subject.pendingSOCH > 0 && (
                    <Badge
                      variant="outline"
                      className="border-white/10 bg-white/[0.05] text-[11px] text-white/50"
                    >
                      {subject.pendingSOCH} SOCH
                    </Badge>
                  )}
                  {totalPending === 0 && (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/20 bg-emerald-500/10 text-[11px] text-emerald-400"
                    >
                      All caught up
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
