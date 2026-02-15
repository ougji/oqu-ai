"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Trash2, FileText, Search } from "lucide-react"

interface Material {
  id: string
  title: string
  subject: string
  type: "SOR" | "SOCH"
  createdAt: Date
}

const subjectOptions = [
  "History of Kazakhstan",
  "Algebra",
  "Biology",
  "Physics",
  "Kazakh Language",
  "English",
  "Chemistry",
  "Geography",
]

const initialMaterials: Material[] = [
  {
    id: "1",
    title: "Chapter 5: Independence Era",
    subject: "History of Kazakhstan",
    type: "SOR",
    createdAt: new Date(2026, 1, 10),
  },
  {
    id: "2",
    title: "Quadratic Equations Practice",
    subject: "Algebra",
    type: "SOR",
    createdAt: new Date(2026, 1, 12),
  },
  {
    id: "3",
    title: "Semester 1 Summary Review",
    subject: "Biology",
    type: "SOCH",
    createdAt: new Date(2026, 1, 8),
  },
  {
    id: "4",
    title: "Newton's Laws Worksheet",
    subject: "Physics",
    type: "SOR",
    createdAt: new Date(2026, 1, 13),
  },
  {
    id: "5",
    title: "Essay Writing Practice",
    subject: "English",
    type: "SOCH",
    createdAt: new Date(2026, 1, 11),
  },
]

export function LibraryView() {
  const [materials, setMaterials] = useState<Material[]>(initialMaterials)
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<"all" | "SOR" | "SOCH">("all")

  const [newTitle, setNewTitle] = useState("")
  const [newSubject, setNewSubject] = useState("")
  const [newType, setNewType] = useState<"SOR" | "SOCH">("SOR")

  const handleCreate = () => {
    if (!newTitle.trim() || !newSubject) return
    const material: Material = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      subject: newSubject,
      type: newType,
      createdAt: new Date(),
    }
    setMaterials((prev) => [material, ...prev])
    setNewTitle("")
    setNewSubject("")
    setNewType("SOR")
    setIsOpen(false)
  }

  const handleDelete = (id: string) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id))
  }

  const filtered = materials.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === "all" || m.type === filterType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Study Library
          </h2>
          <p className="mt-1 text-sm text-white/40">
            {materials.length} materials uploaded
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-indigo-600 text-white hover:bg-indigo-500">
              <Plus className="h-4 w-4" />
              Upload Material
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong border-white/10 bg-[hsl(230,20%,8%)]">
            <DialogHeader>
              <DialogTitle className="text-white">Upload New Material</DialogTitle>
              <DialogDescription className="text-white/40">
                Add study material for your SOR or SOCH preparation.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-white/60">
                  Title
                </label>
                <Input
                  placeholder="e.g. Chapter 5 Summary Notes"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus-visible:ring-indigo-500/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-white/60">
                  Subject
                </label>
                <Select value={newSubject} onValueChange={setNewSubject}>
                  <SelectTrigger className="border-white/10 bg-white/[0.04] text-white">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-[hsl(230,20%,10%)]">
                    {subjectOptions.map((subject) => (
                      <SelectItem
                        key={subject}
                        value={subject}
                        className="text-white/80 focus:bg-white/[0.08] focus:text-white"
                      >
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-white/60">
                  Type
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setNewType("SOR")}
                    className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                      newType === "SOR"
                        ? "border-indigo-500/50 bg-indigo-500/20 text-indigo-300"
                        : "border-white/10 bg-white/[0.03] text-white/40 hover:bg-white/[0.06]"
                    }`}
                  >
                    SOR
                  </button>
                  <button
                    onClick={() => setNewType("SOCH")}
                    className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                      newType === "SOCH"
                        ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                        : "border-white/10 bg-white/[0.03] text-white/40 hover:bg-white/[0.06]"
                    }`}
                  >
                    SOCH
                  </button>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreate}
                disabled={!newTitle.trim() || !newSubject}
                className="bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40"
              >
                Add Material
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
          <Input
            placeholder="Search materials..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-white/10 bg-white/[0.04] pl-10 text-white placeholder:text-white/25 focus-visible:ring-indigo-500/50"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "SOR", "SOCH"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`rounded-lg border px-4 py-2 text-xs font-medium transition-all ${
                filterType === type
                  ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-300"
                  : "border-white/10 bg-white/[0.03] text-white/40 hover:bg-white/[0.06]"
              }`}
            >
              {type === "all" ? "All" : type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <div className="glass flex flex-col items-center justify-center rounded-xl py-16">
            <FileText className="mb-3 h-10 w-10 text-white/15" />
            <p className="text-sm font-medium text-white/40">No materials found</p>
            <p className="mt-1 text-xs text-white/25">
              Try adjusting your search or add a new material.
            </p>
          </div>
        )}
        {filtered.map((material) => (
          <div
            key={material.id}
            className="glass group flex items-center gap-4 rounded-xl p-4 transition-all duration-200 hover:bg-white/[0.06]"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                material.type === "SOR"
                  ? "bg-indigo-500/15 text-indigo-400"
                  : "bg-emerald-500/15 text-emerald-400"
              }`}
            >
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-sm font-semibold text-white">
                {material.title}
              </h4>
              <p className="mt-0.5 text-xs text-white/40">{material.subject}</p>
            </div>
            <Badge
              variant="outline"
              className={`shrink-0 ${
                material.type === "SOR"
                  ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
                  : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              }`}
            >
              {material.type}
            </Badge>
            <span className="hidden shrink-0 text-xs text-white/25 sm:block">
              {material.createdAt.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(material.id)}
              className="h-8 w-8 shrink-0 text-white/20 opacity-0 transition-all hover:bg-destructive/20 hover:text-red-400 group-hover:opacity-100"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete {material.title}</span>
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
