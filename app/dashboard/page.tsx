"use client"

import { useState } from "react"
import { AppSidebar, type ActiveView } from "@/components/app-sidebar"
import { DashboardView } from "@/components/dashboard-view"
import { LibraryView } from "@/components/library-view"
import { FlashcardsView } from "@/components/flashcards-view"
import { MockExamsView } from "@/components/mock-exams-view"
import { Menu, X } from "lucide-react"

export default function DashboardPage() {
  const [activeView, setActiveView] = useState<ActiveView>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-[hsl(229,25%,6%)]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed z-40 transition-transform duration-300 lg:translate-x-0`}
      >
        <AppSidebar activeView={activeView} onNavigate={handleNavigate} />
      </div>

      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.06] bg-[hsl(229,25%,6%)]/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-white/60"
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        >
          {sidebarOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
        <h1 className="text-sm font-bold tracking-tight text-white">
          OQU<span className="text-indigo-400">.ai</span>
        </h1>
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500" />
      </header>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "library" && <LibraryView />}
          {activeView === "flashcards" && <FlashcardsView />}
          {activeView === "mock-exams" && <MockExamsView />}
        </div>
      </main>

      <div
        className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[600px] w-[800px] -translate-x-1/2 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, rgba(16,185,129,0.05) 50%, transparent 80%)",
        }}
        aria-hidden="true"
      />
    </div>
  )
}
