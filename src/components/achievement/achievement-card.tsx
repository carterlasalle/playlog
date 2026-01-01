"use client"

import Image from "next/image"
import { cn, formatRelativeTime } from "@/lib/utils"
import type { UserAchievement } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Lock, Star } from "lucide-react"

interface AchievementCardProps {
  achievement: UserAchievement
  showGame?: boolean
  className?: string
}

export function AchievementCard({
  achievement,
  showGame = false,
  className,
}: AchievementCardProps) {
  const isUnlocked = achievement.unlocked
  const achievementData = achievement.achievement

  if (!achievementData) return null

  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl transition-colors",
        isUnlocked
          ? "bg-zinc-900/50 border border-zinc-800"
          : "bg-zinc-900/30 border border-zinc-800/50 opacity-60",
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "relative w-14 h-14 rounded-lg overflow-hidden shrink-0",
          !isUnlocked && "grayscale"
        )}
      >
        {achievementData.icon_url ? (
          <Image
            src={achievementData.icon_url}
            alt={achievementData.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-zinc-800">
            {isUnlocked ? (
              <Trophy className="w-6 h-6 text-yellow-500" />
            ) : (
              <Lock className="w-6 h-6 text-zinc-600" />
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className={cn("font-semibold", isUnlocked ? "text-white" : "text-zinc-400")}>
            {achievementData.name}
          </h3>
          {achievementData.is_rare && (
            <Badge variant="warning" className="text-[10px]">
              <Star className="w-3 h-3 mr-0.5" />
              Rare
            </Badge>
          )}
        </div>

        {achievementData.description && (
          <p className="text-sm text-zinc-500 mt-0.5 line-clamp-1">
            {achievementData.description}
          </p>
        )}

        {/* Progress or unlock date */}
        <div className="mt-2">
          {isUnlocked && achievement.unlocked_at ? (
            <p className="text-xs text-zinc-500">
              Unlocked {formatRelativeTime(achievement.unlocked_at)}
            </p>
          ) : achievement.progress !== null && achievement.progress !== undefined ? (
            <div className="flex items-center gap-2">
              <Progress value={achievement.progress} className="h-1.5 flex-1" />
              <span className="text-xs text-zinc-500">{achievement.progress.toFixed(0)}%</span>
            </div>
          ) : (
            <p className="text-xs text-zinc-500">Locked</p>
          )}
        </div>
      </div>

      {/* Game preview */}
      {showGame && achievement.game && (
        <div className="hidden sm:block shrink-0">
          <div className="relative w-10 h-14 rounded overflow-hidden bg-zinc-800">
            {achievement.game.cover_url && (
              <Image
                src={achievement.game.cover_url}
                alt={achievement.game.title}
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

interface AchievementSummaryProps {
  total: number
  unlocked: number
  rareUnlocked?: number
  className?: string
}

export function AchievementSummary({
  total,
  unlocked,
  rareUnlocked,
  className,
}: AchievementSummaryProps) {
  const percentage = total > 0 ? (unlocked / total) * 100 : 0

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-zinc-900/50 border border-zinc-800",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span className="font-semibold text-white">Achievements</span>
        </div>
        <span className="text-2xl font-bold text-white">
          {unlocked}
          <span className="text-zinc-500">/{total}</span>
        </span>
      </div>

      <Progress value={percentage} className="h-2 mb-2" />

      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-400">{percentage.toFixed(0)}% Complete</span>
        {rareUnlocked !== undefined && rareUnlocked > 0 && (
          <span className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4" />
            {rareUnlocked} rare
          </span>
        )}
      </div>
    </div>
  )
}

export function AchievementCardSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
      <div className="w-14 h-14 rounded-lg bg-zinc-800 animate-pulse" />
      <div className="flex-1">
        <div className="h-5 w-32 bg-zinc-800 rounded animate-pulse mb-1" />
        <div className="h-4 w-48 bg-zinc-800 rounded animate-pulse mb-2" />
        <div className="h-3 w-20 bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  )
}
