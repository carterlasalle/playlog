"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn, formatRelativeTime, getInitials } from "@/lib/utils"
import type { List } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Bookmark, Lock, ListOrdered, Grid3X3 } from "lucide-react"

interface ListCardProps {
  list: List
  showAuthor?: boolean
  variant?: "default" | "compact"
  onLike?: () => Promise<void>
  className?: string
}

export function ListCard({
  list,
  showAuthor = true,
  variant = "default",
  onLike,
  className,
}: ListCardProps) {
  const [isLiked, setIsLiked] = useState(list.has_liked || false)
  const [likesCount, setLikesCount] = useState(list.likes_count)
  const [isLiking, setIsLiking] = useState(false)

  const handleLike = async () => {
    if (!onLike || isLiking) return
    setIsLiking(true)
    try {
      await onLike()
      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
    } finally {
      setIsLiking(false)
    }
  }

  const previewGames = list.preview_games || []
  const itemsCount = list.items_count || 0

  if (variant === "compact") {
    return (
      <Link
        href={`/lists/${list.id}`}
        className={cn(
          "block p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors",
          className
        )}
      >
        <div className="flex items-center gap-3">
          {/* Preview */}
          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
            {previewGames[0]?.cover_url ? (
              <Image
                src={previewGames[0].cover_url}
                alt=""
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <Grid3X3 className="w-5 h-5 text-zinc-600" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white truncate">{list.title}</h3>
              {!list.is_public && <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              {list.is_ranked && (
                <ListOrdered className="w-3.5 h-3.5 text-violet-400" />
              )}
            </div>
            <p className="text-sm text-zinc-500">{itemsCount} games</p>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div
      className={cn(
        "rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors overflow-hidden",
        className
      )}
    >
      {/* Cover Grid */}
      <Link href={`/lists/${list.id}`} className="block">
        <div className="relative aspect-[2/1] bg-zinc-800">
          <div className="absolute inset-0 grid grid-cols-4 gap-0.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="relative bg-zinc-800">
                {previewGames[i]?.cover_url ? (
                  <Image
                    src={previewGames[i].cover_url!}
                    alt=""
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-800" />
                )}
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-1">
              {!list.is_public && <Lock className="w-4 h-4 text-zinc-400" />}
              {list.is_ranked && (
                <Badge variant="default" className="text-[10px]">
                  Ranked
                </Badge>
              )}
            </div>
            <h3 className="font-bold text-white text-lg line-clamp-1">
              {list.title}
            </h3>
            <p className="text-sm text-zinc-400">{itemsCount} games</p>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Description */}
        {list.description && (
          <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
            {list.description}
          </p>
        )}

        {/* Author and actions */}
        <div className="flex items-center justify-between">
          {showAuthor && list.profile && (
            <Link
              href={`/@${list.profile.username}`}
              className="flex items-center gap-2"
            >
              <Avatar className="h-6 w-6">
                <AvatarImage src={list.profile.avatar_url || undefined} />
                <AvatarFallback className="text-[10px]">
                  {getInitials(list.profile.display_name || list.profile.username)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-zinc-400 hover:text-white transition-colors">
                {list.profile.display_name || list.profile.username}
              </span>
            </Link>
          )}

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 gap-1 px-2",
                isLiked && "text-red-500 hover:text-red-400"
              )}
              onClick={handleLike}
            >
              <Heart className={cn("w-3.5 h-3.5", isLiked && "fill-current")} />
              <span className="text-xs">{likesCount}</span>
            </Button>

            <Button variant="ghost" size="sm" className="h-7 gap-1 px-2">
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="text-xs">{list.comments_count}</span>
            </Button>

            <Button variant="ghost" size="sm" className="h-7 px-2">
              <Bookmark className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Updated time */}
        <p className="text-xs text-zinc-500 mt-2">
          Updated {formatRelativeTime(list.updated_at)}
        </p>
      </div>
    </div>
  )
}

export function ListCardSkeleton({ variant = "default" }: { variant?: "default" | "compact" }) {
  if (variant === "compact") {
    return (
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-zinc-800 animate-pulse" />
          <div className="flex-1">
            <div className="h-5 w-32 bg-zinc-800 rounded animate-pulse mb-1" />
            <div className="h-4 w-20 bg-zinc-800 rounded animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-zinc-900/50 border border-zinc-800 overflow-hidden">
      <div className="aspect-[2/1] bg-zinc-800 animate-pulse" />
      <div className="p-4">
        <div className="h-4 w-full bg-zinc-800 rounded animate-pulse mb-2" />
        <div className="h-4 w-2/3 bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 bg-zinc-800 rounded animate-pulse" />
          <div className="h-7 w-20 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}
