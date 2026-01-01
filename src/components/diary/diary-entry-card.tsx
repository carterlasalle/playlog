"use client"

import Image from "next/image"
import Link from "next/link"
import { cn, formatDate, formatPlaytime, formatRelativeTime } from "@/lib/utils"
import type { DiaryEntry } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { getInitials } from "@/lib/utils"
import { Calendar, Clock, Gamepad2 } from "lucide-react"

interface DiaryEntryCardProps {
  entry: DiaryEntry
  showUser?: boolean
  showGame?: boolean
  className?: string
}

export function DiaryEntryCard({
  entry,
  showUser = true,
  showGame = true,
  className,
}: DiaryEntryCardProps) {
  return (
    <div
      className={cn(
        "flex gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors",
        className
      )}
    >
      {/* Game Cover */}
      {showGame && entry.game && (
        <Link href={`/games/${entry.game.slug}`} className="shrink-0">
          <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-zinc-800">
            <Image
              src={entry.game.cover_url || "/images/placeholder-cover.jpg"}
              alt={entry.game.title}
              fill
              className="object-cover"
            />
          </div>
        </Link>
      )}

      <div className="flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="min-w-0">
            {showGame && entry.game && (
              <Link
                href={`/games/${entry.game.slug}`}
                className="font-semibold text-white hover:text-violet-400 transition-colors line-clamp-1"
              >
                {entry.game.title}
              </Link>
            )}
            {showUser && entry.profile && (
              <Link
                href={`/@${entry.profile.username}`}
                className="flex items-center gap-2 mt-1"
              >
                <Avatar className="h-5 w-5">
                  <AvatarImage src={entry.profile.avatar_url || undefined} />
                  <AvatarFallback className="text-[10px]">
                    {getInitials(entry.profile.display_name || entry.profile.username)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-zinc-400 hover:text-white transition-colors">
                  {entry.profile.display_name || entry.profile.username}
                </span>
              </Link>
            )}
          </div>

          <span className="text-xs text-zinc-500 shrink-0">
            {formatRelativeTime(entry.created_at)}
          </span>
        </div>

        {/* Note */}
        {entry.note && (
          <p className="text-sm text-zinc-300 mb-3 line-clamp-2">{entry.note}</p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(entry.diary_date)}</span>
          </div>

          {entry.minutes_played && (
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatPlaytime(entry.minutes_played)}</span>
            </div>
          )}

          {entry.platform && (
            <div className="flex items-center gap-1">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>{entry.platform.name}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {entry.tags && entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {entry.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function DiaryEntryCardSkeleton() {
  return (
    <div className="flex gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
      <div className="w-16 h-20 rounded-lg bg-zinc-800 animate-pulse" />
      <div className="flex-1">
        <div className="h-5 w-32 bg-zinc-800 rounded animate-pulse mb-2" />
        <div className="h-4 w-48 bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="flex gap-3">
          <div className="h-3 w-20 bg-zinc-800 rounded animate-pulse" />
          <div className="h-3 w-16 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}
