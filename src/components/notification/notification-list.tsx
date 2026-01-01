"use client"

import Link from "next/link"
import { cn, formatRelativeTime, getInitials } from "@/lib/utils"
import type { Notification, NotificationType } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  UserPlus,
  Heart,
  MessageCircle,
  Trophy,
  Bookmark,
  Bell,
} from "lucide-react"

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead?: () => void
  className?: string
}

const typeIcons: Record<NotificationType, typeof Bell> = {
  follow: UserPlus,
  like_review: Heart,
  comment_review: MessageCircle,
  like_list: Heart,
  comment_list: MessageCircle,
  achievement_milestone: Trophy,
}

const typeMessages: Record<NotificationType, string> = {
  follow: "started following you",
  like_review: "liked your review",
  comment_review: "commented on your review",
  like_list: "liked your list",
  comment_list: "commented on your list",
  achievement_milestone: "earned a new achievement",
}

function getNotificationLink(notification: Notification): string {
  switch (notification.type) {
    case "follow":
      return notification.actor ? `/@${notification.actor.username}` : "#"
    case "like_review":
    case "comment_review":
      return `/reviews/${notification.entity_id}`
    case "like_list":
    case "comment_list":
      return `/lists/${notification.entity_id}`
    case "achievement_milestone":
      return notification.actor ? `/@${notification.actor.username}/achievements` : "#"
    default:
      return "#"
  }
}

export function NotificationItem({
  notification,
  onMarkAsRead,
  className,
}: NotificationItemProps) {
  const Icon = typeIcons[notification.type]
  const message = typeMessages[notification.type]
  const link = getNotificationLink(notification)

  return (
    <Link
      href={link}
      onClick={onMarkAsRead}
      className={cn(
        "flex items-start gap-4 p-4 rounded-xl transition-colors",
        notification.is_read
          ? "bg-zinc-900/30 hover:bg-zinc-900/50"
          : "bg-zinc-800/50 hover:bg-zinc-800",
        className
      )}
    >
      {/* Actor Avatar */}
      {notification.actor ? (
        <Avatar className="h-10 w-10 shrink-0">
          <AvatarImage src={notification.actor.avatar_url || undefined} />
          <AvatarFallback>
            {getInitials(
              notification.actor.display_name || notification.actor.username
            )}
          </AvatarFallback>
        </Avatar>
      ) : (
        <div className="h-10 w-10 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5 text-violet-400" />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-zinc-300">
          {notification.actor && (
            <span className="font-semibold text-white">
              {notification.actor.display_name || notification.actor.username}
            </span>
          )}{" "}
          {message}
        </p>
        <p className="text-xs text-zinc-500 mt-1">
          {formatRelativeTime(notification.created_at)}
        </p>
      </div>

      {/* Unread indicator */}
      {!notification.is_read && (
        <div className="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-2" />
      )}
    </Link>
  )
}

interface NotificationListProps {
  notifications: Notification[]
  onMarkAllAsRead?: () => void
  onMarkAsRead?: (id: string) => void
  className?: string
}

export function NotificationList({
  notifications,
  onMarkAllAsRead,
  onMarkAsRead,
  className,
}: NotificationListProps) {
  const unreadCount = notifications.filter((n) => !n.is_read).length

  if (notifications.length === 0) {
    return (
      <div className={cn("text-center py-12", className)}>
        <Bell className="h-12 w-12 text-zinc-700 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-white mb-1">No notifications</h3>
        <p className="text-sm text-zinc-500">
          When you get notifications, they&apos;ll show up here.
        </p>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* Header */}
      {unreadCount > 0 && onMarkAllAsRead && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-zinc-400">
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
          <Button variant="ghost" size="sm" onClick={onMarkAllAsRead}>
            Mark all as read
          </Button>
        </div>
      )}

      {/* List */}
      <div className="space-y-2">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onMarkAsRead={() => onMarkAsRead?.(notification.id)}
          />
        ))}
      </div>
    </div>
  )
}

export function NotificationSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-900/50">
      <div className="w-10 h-10 rounded-full bg-zinc-800 animate-pulse" />
      <div className="flex-1">
        <div className="h-4 w-48 bg-zinc-800 rounded animate-pulse mb-2" />
        <div className="h-3 w-20 bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  )
}
