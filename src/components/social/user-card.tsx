"use client"

import { useState } from "react"
import Link from "next/link"
import { cn, getInitials } from "@/lib/utils"
import type { Profile } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { UserPlus, UserMinus, Lock } from "lucide-react"

interface UserCardProps {
  user: Profile
  isFollowing?: boolean
  showFollowButton?: boolean
  onFollow?: () => Promise<void>
  variant?: "default" | "compact"
  className?: string
}

export function UserCard({
  user,
  isFollowing = false,
  showFollowButton = true,
  onFollow,
  variant = "default",
  className,
}: UserCardProps) {
  const [following, setFollowing] = useState(isFollowing)
  const [isLoading, setIsLoading] = useState(false)

  const handleFollow = async () => {
    if (!onFollow || isLoading) return
    setIsLoading(true)
    try {
      await onFollow()
      setFollowing(!following)
    } finally {
      setIsLoading(false)
    }
  }

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <Link href={`/@${user.username}`}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar_url || undefined} />
            <AvatarFallback className="text-xs">
              {getInitials(user.display_name || user.username)}
            </AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <Link
            href={`/@${user.username}`}
            className="font-medium text-white hover:text-violet-400 transition-colors text-sm line-clamp-1"
          >
            {user.display_name || user.username}
          </Link>
          <p className="text-xs text-zinc-500">@{user.username}</p>
        </div>
        {showFollowButton && (
          <Button
            variant={following ? "outline" : "default"}
            size="sm"
            className="h-7 text-xs shrink-0"
            onClick={handleFollow}
            disabled={isLoading}
          >
            {following ? "Following" : "Follow"}
          </Button>
        )}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <Link href={`/@${user.username}`}>
          <Avatar className="h-14 w-14">
            <AvatarImage src={user.avatar_url || undefined} />
            <AvatarFallback>
              {getInitials(user.display_name || user.username)}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/@${user.username}`}
              className="font-semibold text-white hover:text-violet-400 transition-colors"
            >
              {user.display_name || user.username}
            </Link>
            {user.is_private && <Lock className="w-3.5 h-3.5 text-zinc-500" />}
          </div>
          <p className="text-sm text-zinc-500">@{user.username}</p>

          {user.bio && (
            <p className="text-sm text-zinc-400 mt-2 line-clamp-2">{user.bio}</p>
          )}

          <div className="flex items-center gap-4 mt-3 text-sm">
            {user.followers_count !== undefined && (
              <span className="text-zinc-400">
                <span className="font-medium text-white">{user.followers_count}</span> followers
              </span>
            )}
            {user.games_count !== undefined && (
              <span className="text-zinc-400">
                <span className="font-medium text-white">{user.games_count}</span> games
              </span>
            )}
          </div>
        </div>

        {showFollowButton && (
          <Button
            variant={following ? "outline" : "default"}
            size="sm"
            onClick={handleFollow}
            disabled={isLoading}
          >
            {following ? (
              <>
                <UserMinus className="w-4 h-4 mr-1" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-1" />
                Follow
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}

export function UserCardSkeleton({ variant = "default" }: { variant?: "default" | "compact" }) {
  if (variant === "compact") {
    return (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse" />
        <div className="flex-1">
          <div className="h-4 w-24 bg-zinc-800 rounded animate-pulse mb-1" />
          <div className="h-3 w-16 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-zinc-800 animate-pulse" />
        <div className="flex-1">
          <div className="h-5 w-32 bg-zinc-800 rounded animate-pulse mb-1" />
          <div className="h-4 w-20 bg-zinc-800 rounded animate-pulse mb-2" />
          <div className="h-4 w-full bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}
