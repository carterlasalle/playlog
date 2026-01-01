"use client"

import Image from "next/image"
import Link from "next/link"
import { cn, formatRelativeTime, getInitials } from "@/lib/utils"
import type { FeedItem, FeedItemType } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RatingDisplay } from "@/components/game/rating-display"
import { StatusBadge } from "@/components/game/status-select"
import {
  Calendar,
  Heart,
  MessageCircle,
  Trophy,
  UserPlus,
  Gamepad2,
  ListTodo,
  Star,
} from "lucide-react"
import type { DiaryEntry, Review, List, LibraryEntry, UserAchievement, GameStatus } from "@/types"

interface FeedItemCardProps {
  item: FeedItem
  className?: string
}

const typeIcons: Record<FeedItemType, typeof Calendar> = {
  diary_entry: Calendar,
  review: Star,
  list_update: ListTodo,
  status_change: Gamepad2,
  achievement_milestone: Trophy,
  follow: UserPlus,
}

export function FeedItemCard({ item, className }: FeedItemCardProps) {
  const Icon = typeIcons[item.type]

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Link href={`/@${item.actor.username}`}>
          <Avatar className="h-10 w-10">
            <AvatarImage src={item.actor.avatar_url || undefined} />
            <AvatarFallback>
              {getInitials(item.actor.display_name || item.actor.username)}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 min-w-0">
          <FeedItemHeader item={item} />
          <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
            <Icon className="w-3.5 h-3.5" />
            <span>{formatRelativeTime(item.created_at)}</span>
          </div>
        </div>

        {/* Game Cover */}
        {item.game && (
          <Link href={`/games/${item.game.slug}`} className="shrink-0">
            <div className="relative w-12 h-16 rounded-md overflow-hidden bg-zinc-800">
              <Image
                src={item.game.cover_url || "/images/placeholder-cover.jpg"}
                alt={item.game.title}
                fill
                className="object-cover"
              />
            </div>
          </Link>
        )}
      </div>

      {/* Content */}
      <FeedItemContent item={item} />
    </div>
  )
}

function FeedItemHeader({ item }: { item: FeedItem }) {
  const actorLink = (
    <Link
      href={`/@${item.actor.username}`}
      className="font-semibold text-white hover:text-violet-400 transition-colors"
    >
      {item.actor.display_name || item.actor.username}
    </Link>
  )

  const gameLink = item.game && (
    <Link
      href={`/games/${item.game.slug}`}
      className="font-semibold text-white hover:text-violet-400 transition-colors"
    >
      {item.game.title}
    </Link>
  )

  switch (item.type) {
    case "diary_entry":
      return (
        <p className="text-sm text-zinc-300">
          {actorLink}
          <span className="text-zinc-500"> logged </span>
          {gameLink}
        </p>
      )
    case "review":
      return (
        <p className="text-sm text-zinc-300">
          {actorLink}
          <span className="text-zinc-500"> reviewed </span>
          {gameLink}
        </p>
      )
    case "list_update":
      const list = item.data as List
      return (
        <p className="text-sm text-zinc-300">
          {actorLink}
          <span className="text-zinc-500"> updated list </span>
          <Link
            href={`/lists/${list.id}`}
            className="font-semibold text-white hover:text-violet-400 transition-colors"
          >
            {list.title}
          </Link>
        </p>
      )
    case "status_change":
      const entry = item.data as LibraryEntry
      return (
        <p className="text-sm text-zinc-300 flex items-center gap-2 flex-wrap">
          {actorLink}
          <span className="text-zinc-500">set</span>
          {gameLink}
          <span className="text-zinc-500">to</span>
          <StatusBadge status={entry.status as GameStatus} />
        </p>
      )
    case "achievement_milestone":
      return (
        <p className="text-sm text-zinc-300">
          {actorLink}
          <span className="text-zinc-500"> earned an achievement in </span>
          {gameLink}
        </p>
      )
    case "follow":
      return (
        <p className="text-sm text-zinc-300">
          {actorLink}
          <span className="text-zinc-500"> started following you</span>
        </p>
      )
    default:
      return null
  }
}

function FeedItemContent({ item }: { item: FeedItem }) {
  switch (item.type) {
    case "diary_entry": {
      const entry = item.data as DiaryEntry
      return entry.note ? (
        <p className="text-sm text-zinc-400 line-clamp-2 mt-2">{entry.note}</p>
      ) : null
    }
    case "review": {
      const review = item.data as Review
      return (
        <div className="mt-2">
          {review.rating && (
            <div className="flex items-center gap-2 mb-2">
              <RatingDisplay rating={review.rating} size="sm" showLabel />
            </div>
          )}
          <p className="text-sm text-zinc-300 line-clamp-3">{review.body}</p>
          <div className="flex items-center gap-4 mt-3">
            <Button variant="ghost" size="sm" className="h-7 gap-1.5">
              <Heart className="w-3.5 h-3.5" />
              <span className="text-xs">{review.likes_count}</span>
            </Button>
            <Button variant="ghost" size="sm" className="h-7 gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="text-xs">{review.comments_count}</span>
            </Button>
          </div>
        </div>
      )
    }
    case "achievement_milestone": {
      const achievement = item.data as UserAchievement
      return achievement.achievement ? (
        <div className="flex items-center gap-3 mt-2 p-3 rounded-lg bg-zinc-800/50">
          {achievement.achievement.icon_url && (
            <Image
              src={achievement.achievement.icon_url}
              alt=""
              width={40}
              height={40}
              className="rounded"
            />
          )}
          <div>
            <p className="font-medium text-white">{achievement.achievement.name}</p>
            {achievement.achievement.description && (
              <p className="text-xs text-zinc-400">{achievement.achievement.description}</p>
            )}
          </div>
          {achievement.achievement.is_rare && (
            <Badge variant="warning" className="ml-auto">
              Rare
            </Badge>
          )}
        </div>
      ) : null
    }
    default:
      return null
  }
}

export function FeedItemSkeleton() {
  return (
    <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-zinc-800 animate-pulse" />
        <div className="flex-1">
          <div className="h-4 w-48 bg-zinc-800 rounded animate-pulse mb-2" />
          <div className="h-3 w-24 bg-zinc-800 rounded animate-pulse" />
        </div>
        <div className="w-12 h-16 rounded-md bg-zinc-800 animate-pulse" />
      </div>
    </div>
  )
}
