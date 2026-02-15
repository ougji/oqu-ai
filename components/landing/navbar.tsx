"use client"

import { useState } from "react"
import Link from "next/link"
import { GraduationCap, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="glass border-b border-white/[0.06] bg-[hsl(229,25%,6%)]/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20">
              <GraduationCap className="h-4.5 w-4.5 text-indigo-400" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              OQU<span className="text-indigo-400">.ai</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/50 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <Button
              variant="ghost"
              className="text-sm text-white/60 hover:bg-white/[0.06] hover:text-white"
              asChild
            >
              <Link href="/dashboard">Log in</Link>
            </Button>
            <Button
              className="bg-indigo-500 text-sm font-semibold text-white hover:bg-indigo-400"
              asChild
            >
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-white/60 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-white/[0.06] px-6 pb-6 pt-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2">
                <Button
                  variant="ghost"
                  className="justify-start text-white/60 hover:bg-white/[0.06] hover:text-white"
                  asChild
                >
                  <Link href="/dashboard">Log in</Link>
                </Button>
                <Button
                  className="bg-indigo-500 font-semibold text-white hover:bg-indigo-400"
                  asChild
                >
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
