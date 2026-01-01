"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { RatingDisplay, RatingDistribution } from "@/components/game/rating-display"
import { StatusBadge, StatusButtonGroup } from "@/components/game/status-select"
import { ReviewCard } from "@/components/review/review-card"
import { AchievementCard, AchievementSummary } from "@/components/achievement/achievement-card"
import { LogGameModal } from "@/components/diary/log-game-modal"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getInitials } from "@/lib/utils"
import {
  Plus,
  Star,
  Calendar,
  Building2,
  Users,
  Trophy,
  ListTodo,
  MessageSquare,
  Share2,
  Bookmark,
  Clock,
  Gamepad2,
} from "lucide-react"
import type { Game, GameStatus, Review, Profile, UserAchievement } from "@/types"

// Mock game data
const mockGame: Game = {
  id: "1",
  slug: "elden-ring",
  title: "Elden Ring",
  summary:
    "Elden Ring is an action role-playing game developed by FromSoftware and published by Bandai Namco Entertainment. The game was directed by Hidetaka Miyazaki and made in collaboration with fantasy novelist George R. R. Martin, who provided material for the game's setting. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
  release_date: "2022-02-25",
  developer: "FromSoftware",
  publisher: "Bandai Namco Entertainment",
  igdb_id: null,
  rawg_id: null,
  rating_average: 9.2,
  rating_count: 15420,
  created_at: "",
  updated_at: "",
  cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.webp",
  hero_url: "https://images.igdb.com/igdb/image/upload/t_screenshot_big/scbz49.webp",
  platforms: [
    { id: "1", name: "PC", slug: "pc", icon_url: null },
    { id: "2", name: "PlayStation 5", slug: "ps5", icon_url: null },
    { id: "3", name: "Xbox Series X|S", slug: "xbox-series", icon_url: null },
  ],
  genres: [
    { id: "1", name: "Action", slug: "action" },
    { id: "2", name: "RPG", slug: "rpg" },
    { id: "3", name: "Souls-like", slug: "souls-like" },
  ],
}

const mockReviews: Review[] = [
  {
    id: "1",
    user_id: "1",
    game_id: "1",
    rating: 10,
    body: "A masterpiece that redefines the open-world genre. FromSoftware has created something truly special here. The world design is breathtaking, the combat is challenging but fair, and the sense of exploration is unmatched. Every corner of the Lands Between holds secrets waiting to be discovered.",
    contains_spoilers: false,
    is_published: true,
    likes_count: 342,
    comments_count: 28,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
    profile: {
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
    has_liked: false,
  },
  {
    id: "2",
    user_id: "2",
    game_id: "1",
    rating: 9,
    body: "An incredible game that had me hooked for over 150 hours. The open world design works surprisingly well with the Souls formula. My only minor complaint is that some late-game bosses feel a bit recycled, but overall this is an unforgettable experience.",
    contains_spoilers: false,
    is_published: true,
    likes_count: 156,
    comments_count: 12,
    created_at: "2024-01-10T14:30:00Z",
    updated_at: "2024-01-10T14:30:00Z",
    profile: {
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
    has_liked: true,
  },
]

const mockFriends: Profile[] = [
  {
    id: "1",
    username: "alex",
    display_name: "Alex Chen",
    bio: null,
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "2",
    username: "maya",
    display_name: "Maya",
    bio: null,
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "3",
    username: "jordan",
    display_name: "Jordan K",
    bio: null,
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
  },
]

const ratingDistribution = {
  10: 4521,
  9: 5234,
  8: 3156,
  7: 1456,
  6: 532,
  5: 287,
  4: 124,
  3: 67,
  2: 28,
  1: 15,
}

export default function GamePage() {
  const params = useParams()
  const [showLogModal, setShowLogModal] = useState(false)
  const [userStatus, setUserStatus] = useState<GameStatus | null>(null)

  const handleLog = async (data: unknown) => {
    console.log("Logging game:", data)
    // In production, save to Supabase
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[300px] sm:h-[400px]">
        {mockGame.hero_url && (
          <Image
            src={mockGame.hero_url}
            alt={mockGame.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>

      <Container className="relative -mt-32 sm:-mt-48 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Cover and Quick Actions */}
          <div className="shrink-0 flex flex-col items-center lg:items-start gap-4">
            {/* Cover */}
            <div className="relative w-48 h-64 sm:w-56 sm:h-72 rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-900">
              <Image
                src={mockGame.cover_url || "/images/placeholder-cover.jpg"}
                alt={mockGame.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col gap-2 w-full max-w-[224px]">
              <Button className="w-full gap-2" onClick={() => setShowLogModal(true)}>
                <Plus className="w-4 h-4" />
                Log Game
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Bookmark className="w-4 h-4" />
                Add to List
              </Button>
              <Button variant="ghost" className="w-full gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>

            {/* Status */}
            {userStatus && (
              <div className="w-full max-w-[224px]">
                <p className="text-sm text-zinc-500 mb-2">Your Status</p>
                <StatusBadge status={userStatus} />
              </div>
            )}
          </div>

          {/* Right Column - Game Info */}
          <div className="flex-1 pt-4 lg:pt-32">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {mockGame.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-4">
              {mockGame.release_date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(mockGame.release_date).getFullYear()}</span>
                </div>
              )}
              {mockGame.developer && (
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  <span>{mockGame.developer}</span>
                </div>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <RatingDisplay rating={mockGame.rating_average} size="lg" showLabel />
              <span className="text-sm text-zinc-500">
                {mockGame.rating_count.toLocaleString()} ratings
              </span>
            </div>

            {/* Genres */}
            {mockGame.genres && mockGame.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {mockGame.genres.map((genre) => (
                  <Link key={genre.id} href={`/games?genre=${genre.slug}`}>
                    <Badge variant="secondary" className="hover:bg-zinc-700 cursor-pointer">
                      {genre.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}

            {/* Platforms */}
            {mockGame.platforms && mockGame.platforms.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {mockGame.platforms.map((platform) => (
                  <Badge key={platform.id} variant="outline">
                    <Gamepad2 className="w-3 h-3 mr-1" />
                    {platform.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Summary */}
            {mockGame.summary && (
              <p className="text-zinc-300 leading-relaxed mb-8">{mockGame.summary}</p>
            )}

            {/* Friends who played */}
            <Card className="mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-violet-400" />
                    <span className="font-medium text-white">
                      {mockFriends.length} friends played
                    </span>
                  </div>
                  <div className="flex -space-x-2">
                    {mockFriends.slice(0, 5).map((friend) => (
                      <Link key={friend.id} href={`/@${friend.username}`}>
                        <Avatar className="w-8 h-8 border-2 border-zinc-900">
                          <AvatarImage src={friend.avatar_url || undefined} />
                          <AvatarFallback className="text-xs">
                            {getInitials(friend.display_name || friend.username)}
                          </AvatarFallback>
                        </Avatar>
                      </Link>
                    ))}
                    {mockFriends.length > 5 && (
                      <div className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-zinc-900 flex items-center justify-center text-xs text-white">
                        +{mockFriends.length - 5}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="reviews">
              <TabsList className="mb-6">
                <TabsTrigger value="reviews" className="gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Reviews
                </TabsTrigger>
                <TabsTrigger value="achievements" className="gap-2">
                  <Trophy className="w-4 h-4" />
                  Achievements
                </TabsTrigger>
                <TabsTrigger value="lists" className="gap-2">
                  <ListTodo className="w-4 h-4" />
                  Lists
                </TabsTrigger>
              </TabsList>

              <TabsContent value="reviews">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Popular Reviews</h2>
                  <Button variant="outline" size="sm">
                    Write a Review
                  </Button>
                </div>

                <div className="grid lg:grid-cols-3 gap-6 mb-6">
                  <div className="lg:col-span-2 space-y-4">
                    {mockReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} showGame={false} />
                    ))}
                  </div>
                  <div>
                    <Card>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-white mb-4">Rating Distribution</h3>
                        <RatingDistribution
                          distribution={ratingDistribution}
                          total={mockGame.rating_count}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="achievements">
                <div className="text-center py-12">
                  <Trophy className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">
                    Connect a service to see achievements
                  </h3>
                  <p className="text-sm text-zinc-500 mb-4">
                    Link your Steam, Xbox, or PlayStation account to view achievements
                  </p>
                  <Link href="/settings/connections">
                    <Button>Connect Service</Button>
                  </Link>
                </div>
              </TabsContent>

              <TabsContent value="lists">
                <div className="text-center py-12">
                  <ListTodo className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">
                    Popular lists featuring this game
                  </h3>
                  <p className="text-sm text-zinc-500">Coming soon</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </Container>

      {/* Log Game Modal */}
      <LogGameModal
        game={mockGame}
        open={showLogModal}
        onOpenChange={setShowLogModal}
        onSubmit={handleLog}
      />
    </div>
  )
}
