"use client"

import { useState } from "react"
import { Container } from "@/components/layout/container"
import { NotificationList } from "@/components/notification/notification-list"
import { Bell } from "lucide-react"
import type { Notification } from "@/types"

// Mock notifications
const mockNotifications: Notification[] = [
  {
    id: "1",
    user_id: "1",
    type: "follow",
    actor_id: "2",
    entity_type: null,
    entity_id: null,
    is_read: false,
    created_at: "2024-01-15T14:30:00Z",
    actor: {
      id: "2",
      username: "gamerluna",
      display_name: "Luna Gaming",
      bio: null,
      avatar_url: null,
      is_private: false,
      favorite_platforms: null,
      created_at: "",
      updated_at: "",
    },
  },
  {
    id: "2",
    user_id: "1",
    type: "like_review",
    actor_id: "3",
    entity_type: "review",
    entity_id: "1",
    is_read: false,
    created_at: "2024-01-15T12:00:00Z",
    actor: {
      id: "3",
      username: "rpgmaster",
      display_name: "RPG Master",
      bio: null,
      avatar_url: null,
      is_private: false,
      favorite_platforms: null,
      created_at: "",
      updated_at: "",
    },
  },
  {
    id: "3",
    user_id: "1",
    type: "comment_review",
    actor_id: "4",
    entity_type: "review",
    entity_id: "1",
    is_read: true,
    created_at: "2024-01-14T18:45:00Z",
    actor: {
      id: "4",
      username: "indielover",
      display_name: "Indie Lover",
      bio: null,
      avatar_url: null,
      is_private: false,
      favorite_platforms: null,
      created_at: "",
      updated_at: "",
    },
  },
  {
    id: "4",
    user_id: "1",
    type: "achievement_milestone",
    actor_id: "1",
    entity_type: "achievement",
    entity_id: "100",
    is_read: true,
    created_at: "2024-01-13T10:00:00Z",
    actor: {
      id: "1",
      username: "soulsmaster",
      display_name: "Souls Master",
      bio: null,
      avatar_url: null,
      is_private: false,
      favorite_platforms: null,
      created_at: "",
      updated_at: "",
    },
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    )
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, is_read: true })))
  }

  return (
    <div className="min-h-screen py-8">
      <Container size="md">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-8">
          <Bell className="w-8 h-8 text-violet-400" />
          Notifications
        </h1>

        <NotificationList
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
          onMarkAllAsRead={handleMarkAllAsRead}
        />
      </Container>
    </div>
  )
}
