"use client"

import { cn, getRatingColor, getRatingBgColor } from "@/lib/utils"
import { Star } from "lucide-react"

interface RatingDisplayProps {
  rating: number | null
  size?: "sm" | "md" | "lg" | "xl"
  showLabel?: boolean
  className?: string
}

const sizeStyles = {
  sm: {
    container: "h-6 w-6",
    text: "text-xs",
    star: "w-3 h-3",
  },
  md: {
    container: "h-8 w-8",
    text: "text-sm",
    star: "w-4 h-4",
  },
  lg: {
    container: "h-12 w-12",
    text: "text-lg",
    star: "w-5 h-5",
  },
  xl: {
    container: "h-16 w-16",
    text: "text-2xl",
    star: "w-6 h-6",
  },
}

export function RatingDisplay({
  rating,
  size = "md",
  showLabel = false,
  className,
}: RatingDisplayProps) {
  if (rating === null) {
    return (
      <div className={cn("flex items-center gap-1", className)}>
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-zinc-800 text-zinc-500",
            sizeStyles[size].container
          )}
        >
          <Star className={cn(sizeStyles[size].star)} />
        </div>
        {showLabel && <span className="text-zinc-500 text-sm">Not rated</span>}
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full",
          sizeStyles[size].container,
          getRatingBgColor(rating)
        )}
      >
        <span className={cn("font-bold text-white", sizeStyles[size].text)}>
          {rating}
        </span>
      </div>
      {showLabel && (
        <span className={cn("font-medium", getRatingColor(rating), sizeStyles[size].text)}>
          {getRatingLabel(rating)}
        </span>
      )}
    </div>
  )
}

function getRatingLabel(rating: number): string {
  if (rating >= 9) return "Masterpiece"
  if (rating >= 8) return "Great"
  if (rating >= 7) return "Good"
  if (rating >= 6) return "Decent"
  if (rating >= 5) return "Mixed"
  if (rating >= 4) return "Poor"
  if (rating >= 3) return "Bad"
  return "Terrible"
}

interface RatingInputProps {
  value: number | null
  onChange: (value: number | null) => void
  className?: string
}

export function RatingInput({ value, onChange, className }: RatingInputProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onChange(value === num ? null : num)}
          className={cn(
            "w-8 h-8 rounded-md text-sm font-medium transition-all",
            value === num
              ? cn("text-white", getRatingBgColor(num))
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
          )}
        >
          {num}
        </button>
      ))}
    </div>
  )
}

interface RatingDistributionProps {
  distribution: Record<number, number>
  total: number
  className?: string
}

export function RatingDistribution({
  distribution,
  total,
  className,
}: RatingDistributionProps) {
  const maxCount = Math.max(...Object.values(distribution), 1)

  return (
    <div className={cn("space-y-1", className)}>
      {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((rating) => {
        const count = distribution[rating] || 0
        const percentage = total > 0 ? (count / total) * 100 : 0
        const barWidth = (count / maxCount) * 100

        return (
          <div key={rating} className="flex items-center gap-2 text-sm">
            <span className="w-6 text-right text-zinc-400">{rating}</span>
            <div className="flex-1 h-4 bg-zinc-800 rounded overflow-hidden">
              <div
                className={cn("h-full transition-all", getRatingBgColor(rating))}
                style={{ width: `${barWidth}%` }}
              />
            </div>
            <span className="w-12 text-right text-zinc-500 text-xs">
              {percentage.toFixed(0)}%
            </span>
          </div>
        )
      })}
    </div>
  )
}
