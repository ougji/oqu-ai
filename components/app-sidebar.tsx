"use client"

import {
  LayoutDashboard,
  Library,
  Layers,
  FileCheck,
  GraduationCap,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "library", label: "Library", icon: Library },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "mock-exams", label: "Mock Exams", icon: FileCheck },
] as const

export type ActiveView = (typeof navItems)[number]["id"]

interface AppSidebarProps {
  activeView: ActiveView
  onNavigate: (view: ActiveView) => void
}

export function AppSidebar({ activeView, onNavigate }: AppSidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/[0.06] bg-[hsl(229,25%,4%)]">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20">
          <GraduationCap className="h-5 w-5 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">
            OQU<span className="text-indigo-400">.ai</span>
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-widest text-white/30">
            Exam Prep
          </p>
        </div>
      </div>

      <div className="px-3 py-2">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-white/25">
          Menu
        </p>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "glass-strong text-white glow-indigo"
                    : "text-white/50 hover:bg-white/[0.04] hover:text-white/80"
                )}
              >
                <item.icon
                  className={cn(
                    "h-[18px] w-[18px] transition-colors",
                    isActive ? "text-indigo-400" : "text-white/30 group-hover:text-white/50"
                  )}
                />
                {item.label}
                {isActive && (
                  <Sparkles className="ml-auto h-3 w-3 text-indigo-400/60" />
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-6">
        <div className="glass rounded-xl p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500" />
            <div>
              <p className="text-sm font-medium text-white">Aisha K.</p>
              <p className="text-[11px] text-white/40">Grade 10</p>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-white/[0.04] px-3 py-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-white/40">Streak</span>
              <span className="font-mono text-xs font-bold text-emerald-400">12 days</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
