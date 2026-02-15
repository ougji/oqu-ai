"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Pencil,
  Check,
  X,
  Shuffle,
} from "lucide-react"

interface Flashcard {
  id: string
  front: string
  back: string
  subject: string
  mastered: boolean
}

const initialFlashcards: Flashcard[] = [
  {
    id: "1",
    front: "When did Kazakhstan declare independence?",
    back: "December 16, 1991. Kazakhstan was the last Soviet republic to declare independence.",
    subject: "History of Kazakhstan",
    mastered: false,
  },
  {
    id: "2",
    front: "What is the quadratic formula?",
    back: "x = (-b ± sqrt(b² - 4ac)) / 2a, where ax² + bx + c = 0",
    subject: "Algebra",
    mastered: true,
  },
  {
    id: "3",
    front: "What is mitosis?",
    back: "A type of cell division that results in two daughter cells with the same number of chromosomes as the parent cell.",
    subject: "Biology",
    mastered: false,
  },
  {
    id: "4",
    front: "State Newton's Second Law of Motion",
    back: "Force equals mass times acceleration (F = ma). The acceleration of an object is directly proportional to the net force acting on it.",
    subject: "Physics",
    mastered: false,
  },
  {
    id: "5",
    front: "Who was the first president of Kazakhstan?",
    back: "Nursultan Nazarbayev served as the first president from 1991 to 2019.",
    subject: "History of Kazakhstan",
    mastered: true,
  },
  {
    id: "6",
    front: "What is photosynthesis?",
    back: "The process by which green plants convert sunlight into chemical energy: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    subject: "Biology",
    mastered: false,
  },
]

export function FlashcardsView() {
  const [cards, setCards] = useState<Flashcard[]>(initialFlashcards)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editFront, setEditFront] = useState("")
  const [editBack, setEditBack] = useState("")

  const currentCard = cards[currentIndex]
  const masteredCount = cards.filter((c) => c.mastered).length

  const handleFlip = () => {
    if (!isEditing) setIsFlipped(!isFlipped)
  }

  const handleNext = () => {
    setIsFlipped(false)
    setIsEditing(false)
    setCurrentIndex((prev) => (prev + 1) % cards.length)
  }

  const handlePrev = () => {
    setIsFlipped(false)
    setIsEditing(false)
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length)
  }

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5)
    setCards(shuffled)
    setCurrentIndex(0)
    setIsFlipped(false)
    setIsEditing(false)
  }

  const handleStartEdit = () => {
    setEditFront(currentCard.front)
    setEditBack(currentCard.back)
    setIsEditing(true)
    setIsFlipped(false)
  }

  const handleSaveEdit = () => {
    if (!editFront.trim() || !editBack.trim()) return
    setCards((prev) =>
      prev.map((c) =>
        c.id === currentCard.id
          ? { ...c, front: editFront.trim(), back: editBack.trim() }
          : c
      )
    )
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
  }

  const handleToggleMastered = () => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === currentCard.id ? { ...c, mastered: !c.mastered } : c
      )
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Flashcards
          </h2>
          <p className="mt-1 text-sm text-white/40">
            {masteredCount} of {cards.length} mastered
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={handleShuffle}
            className="gap-2 text-white/50 hover:bg-white/[0.06] hover:text-white"
          >
            <Shuffle className="h-4 w-4" />
            Shuffle
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
          />
        </div>
        <span className="shrink-0 font-mono text-xs text-white/30">
          {currentIndex + 1}/{cards.length}
        </span>
      </div>

      <div className="flex flex-col items-center gap-6">
        {isEditing ? (
          <div className="glass-strong w-full max-w-2xl rounded-2xl p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white/60">Edit Card</h3>
              <Badge
                variant="outline"
                className="border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
              >
                {currentCard.subject}
              </Badge>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-white/50">
                  Front (Question)
                </label>
                <Input
                  value={editFront}
                  onChange={(e) => setEditFront(e.target.value)}
                  className="border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus-visible:ring-indigo-500/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-white/50">
                  Back (Answer)
                </label>
                <textarea
                  value={editBack}
                  onChange={(e) => setEditBack(e.target.value)}
                  rows={3}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancelEdit}
                  className="gap-1 text-white/50 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSaveEdit}
                  className="gap-1 bg-emerald-600 text-white hover:bg-emerald-500"
                >
                  <Check className="h-3.5 w-3.5" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="perspective-1000 w-full max-w-2xl cursor-pointer"
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleFlip() }}
            aria-label={isFlipped ? "Show question" : "Show answer"}
          >
            <div
              className={`preserve-3d relative transition-transform duration-500 ${
                isFlipped ? "rotate-y-180" : ""
              }`}
              style={{ minHeight: "280px" }}
            >
              {/* Front */}
              <div className="backface-hidden glass-strong absolute inset-0 flex flex-col rounded-2xl p-8 glow-indigo">
                <div className="mb-6 flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
                  >
                    {currentCard.subject}
                  </Badge>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-white/25">
                    Question
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-balance text-center text-lg font-medium leading-relaxed text-white">
                    {currentCard.front}
                  </p>
                </div>
                <p className="mt-4 text-center text-xs text-white/20">
                  Click to reveal answer
                </p>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 glass-strong absolute inset-0 flex flex-col rounded-2xl p-8 glow-emerald">
                <div className="mb-6 flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  >
                    {currentCard.subject}
                  </Badge>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-white/25">
                    Answer
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-balance text-center text-base leading-relaxed text-white/90">
                    {currentCard.back}
                  </p>
                </div>
                <p className="mt-4 text-center text-xs text-white/20">
                  Click to see question
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex w-full max-w-2xl items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrev}
            className="h-10 w-10 text-white/40 hover:bg-white/[0.06] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Previous card</span>
          </Button>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleStartEdit}
              className="gap-1.5 text-white/40 hover:bg-white/[0.06] hover:text-white"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleMastered}
              className={`gap-1.5 transition-all ${
                currentCard.mastered
                  ? "bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 hover:text-emerald-300"
                  : "text-white/40 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {currentCard.mastered ? "Mastered" : "Mark Mastered"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsFlipped(false)
              }}
              className="gap-1.5 text-white/40 hover:bg-white/[0.06] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleNext}
            className="h-10 w-10 text-white/40 hover:bg-white/[0.06] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Next card</span>
          </Button>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-white/50">All Cards</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => {
                setCurrentIndex(index)
                setIsFlipped(false)
                setIsEditing(false)
              }}
              className={`glass rounded-lg p-3 text-left transition-all ${
                index === currentIndex
                  ? "ring-1 ring-indigo-500/40 bg-white/[0.06]"
                  : "hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="line-clamp-2 text-xs font-medium text-white/70">
                  {card.front}
                </p>
                {card.mastered && (
                  <div className="shrink-0 rounded-full bg-emerald-500/20 p-0.5">
                    <Check className="h-3 w-3 text-emerald-400" />
                  </div>
                )}
              </div>
              <p className="mt-1.5 text-[11px] text-white/30">{card.subject}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
