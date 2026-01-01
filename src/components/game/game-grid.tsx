"use client"

import { cn } from "@/lib/utils"
import type { Game } from "@/types"
import { GameCard, GameCardSkeleton } from "./game-card"

interface GameGridProps {
  games: Game[]
  size?: "sm" | "md" | "lg"
  showRating?: boolean
  showStatus?: boolean
  className?: string
}

const gapClasses = {
  sm: "gap-2 sm:gap-3",
  md: "gap-3 sm:gap-4",
  lg: "gap-4 sm:gap-6",
}

export function GameGrid({
  games,
  size = "md",
  showRating = true,
  showStatus = false,
  className,
}: GameGridProps) {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-zinc-400">No games found</p>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex flex-wrap",
        gapClasses[size],
        className
      )}
    >
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          size={size}
          showRating={showRating}
          showStatus={showStatus}
        />
      ))}
    </div>
  )
}

export function GameGridSkeleton({
  count = 12,
  size = "md",
  className,
}: {
  count?: number
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap", gapClasses[size], className)}>
      {Array.from({ length: count }).map((_, i) => (
        <GameCardSkeleton key={i} size={size} />
      ))}
    </div>
  )
}
