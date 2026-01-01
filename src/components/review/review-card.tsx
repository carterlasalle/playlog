"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn, formatRelativeTime, getInitials, truncate } from "@/lib/utils"
import type { Review } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { RatingDisplay } from "@/components/game/rating-display"
import { Heart, MessageCircle, Share2, AlertTriangle, Eye, EyeOff } from "lucide-react"

interface ReviewCardProps {
  review: Review
  showGame?: boolean
  expanded?: boolean
  onLike?: () => Promise<void>
  className?: string
}

export function ReviewCard({
  review,
  showGame = true,
  expanded = false,
  onLike,
  className,
}: ReviewCardProps) {
  const [isLiked, setIsLiked] = useState(review.has_liked || false)
  const [likesCount, setLikesCount] = useState(review.likes_count)
  const [showSpoilers, setShowSpoilers] = useState(false)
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

  const shouldBlur = review.contains_spoilers && !showSpoilers && !expanded

  return (
    <article
      className={cn(
        "p-4 sm:p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start gap-3 sm:gap-4 mb-4">
        {/* User */}
        {review.profile && (
          <Link href={`/@${review.profile.username}`}>
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
              <AvatarImage src={review.profile.avatar_url || undefined} />
              <AvatarFallback>
                {getInitials(review.profile.display_name || review.profile.username)}
              </AvatarFallback>
            </Avatar>
          </Link>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {review.profile && (
              <Link
                href={`/@${review.profile.username}`}
                className="font-semibold text-white hover:text-violet-400 transition-colors"
              >
                {review.profile.display_name || review.profile.username}
              </Link>
            )}
            {showGame && review.game && (
              <>
                <span className="text-zinc-500">reviewed</span>
                <Link
                  href={`/games/${review.game.slug}`}
                  className="font-semibold text-white hover:text-violet-400 transition-colors"
                >
                  {review.game.title}
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1">
            {review.rating && <RatingDisplay rating={review.rating} size="sm" />}
            <span className="text-sm text-zinc-500">
              {formatRelativeTime(review.created_at)}
            </span>
          </div>
        </div>

        {/* Game Cover */}
        {showGame && review.game && (
          <Link href={`/games/${review.game.slug}`} className="hidden sm:block shrink-0">
            <div className="relative w-12 h-16 rounded-md overflow-hidden bg-zinc-800">
              <Image
                src={review.game.cover_url || "/images/placeholder-cover.jpg"}
                alt={review.game.title}
                fill
                className="object-cover"
              />
            </div>
          </Link>
        )}
      </div>

      {/* Spoiler Warning */}
      {review.contains_spoilers && !expanded && (
        <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
          <AlertTriangle className="w-4 h-4 text-yellow-500" />
          <span className="text-sm text-yellow-500">This review contains spoilers</span>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto h-7 text-xs"
            onClick={() => setShowSpoilers(!showSpoilers)}
          >
            {showSpoilers ? (
              <>
                <EyeOff className="w-3.5 h-3.5 mr-1" />
                Hide
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 mr-1" />
                Show
              </>
            )}
          </Button>
        </div>
      )}

      {/* Body */}
      <div
        className={cn(
          "prose prose-invert prose-sm max-w-none",
          shouldBlur && "blur-sm select-none"
        )}
      >
        <p className="text-zinc-300 whitespace-pre-wrap">
          {expanded ? review.body : truncate(review.body, 400)}
        </p>
      </div>

      {!expanded && review.body.length > 400 && (
        <Link
          href={`/reviews/${review.id}`}
          className="text-sm text-violet-400 hover:text-violet-300 mt-2 inline-block"
        >
          Read more...
        </Link>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-zinc-800">
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-8 gap-1.5",
            isLiked && "text-red-500 hover:text-red-400"
          )}
          onClick={handleLike}
        >
          <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
          <span>{likesCount}</span>
        </Button>

        <Link href={`/reviews/${review.id}`}>
          <Button variant="ghost" size="sm" className="h-8 gap-1.5">
            <MessageCircle className="w-4 h-4" />
            <span>{review.comments_count}</span>
          </Button>
        </Link>

        <Button variant="ghost" size="sm" className="h-8 ml-auto">
          <Share2 className="w-4 h-4" />
        </Button>
      </div>
    </article>
  )
}

export function ReviewCardSkeleton() {
  return (
    <div className="p-4 sm:p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-zinc-800 animate-pulse" />
        <div className="flex-1">
          <div className="h-5 w-32 bg-zinc-800 rounded animate-pulse mb-2" />
          <div className="h-4 w-24 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-zinc-800 rounded animate-pulse" />
        <div className="h-4 w-full bg-zinc-800 rounded animate-pulse" />
        <div className="h-4 w-3/4 bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  )
}
