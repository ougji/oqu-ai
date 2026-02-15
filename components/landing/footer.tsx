import { GraduationCap } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20">
            <GraduationCap className="h-4 w-4 text-indigo-400" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white/60">
            OQU<span className="text-indigo-400/60">.ai</span>
          </span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-6">
          {["Features", "How It Works", "Testimonials"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs text-white/30 transition-colors hover:text-white/60"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-white/20">
          2026 OQU.ai. Built for Kazakhstan.
        </p>
      </div>
    </footer>
  )
}
