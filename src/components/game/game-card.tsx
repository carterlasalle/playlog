"use client"

import Image from "next/image"
import Link from "next/link"
import { cn, getRatingColor } from "@/lib/utils"
import type { Game } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

interface GameCardProps {
  game: Game
  size?: "sm" | "md" | "lg"
  showRating?: boolean
  showStatus?: boolean
  className?: string
}

const sizeClasses = {
  sm: "w-24 sm:w-28",
  md: "w-32 sm:w-40",
  lg: "w-40 sm:w-48",
}

const aspectClasses = {
  sm: "aspect-[3/4]",
  md: "aspect-[3/4]",
  lg: "aspect-[3/4]",
}

export function GameCard({
  game,
  size = "md",
  showRating = true,
  showStatus = false,
  className,
}: GameCardProps) {
  const coverUrl = game.cover_url || "/images/placeholder-cover.jpg"

  return (
    <Link
      href={`/games/${game.slug}`}
      className={cn(
        "group relative block rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/10",
        sizeClasses[size],
        className
      )}
    >
      <div className={cn("relative bg-zinc-800", aspectClasses[size])}>
        <Image
          src={coverUrl}
          alt={game.title}
          fill
          className="object-cover transition-opacity group-hover:opacity-90"
          sizes={`(max-width: 640px) ${size === "sm" ? "96px" : size === "md" ? "128px" : "160px"}, ${size === "sm" ? "112px" : size === "md" ? "160px" : "192px"}`}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Rating badge */}
        {showRating && game.rating_average && (
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-md px-1.5 py-0.5">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className={cn("text-xs font-semibold", getRatingColor(game.rating_average))}>
              {game.rating_average.toFixed(1)}
            </span>
          </div>
        )}

        {/* Status badge */}
        {showStatus && game.user_status && (
          <div className="absolute top-2 left-2">
            <Badge variant={game.user_status} className="text-[10px] px-1.5 py-0">
              {game.user_status}
            </Badge>
          </div>
        )}

        {/* Title overlay on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <h3 className="text-white text-sm font-medium line-clamp-2 drop-shadow-lg">
            {game.title}
          </h3>
          {game.release_date && (
            <p className="text-zinc-400 text-xs mt-0.5">
              {new Date(game.release_date).getFullYear()}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}

export function GameCardSkeleton({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <div className={cn("rounded-lg overflow-hidden", sizeClasses[size])}>
      <div className={cn("bg-zinc-800 animate-pulse", aspectClasses[size])} />
    </div>
  )
}
