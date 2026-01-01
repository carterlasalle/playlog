"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { GameCard } from "@/components/game/game-card"
import { DiaryEntryCard } from "@/components/diary/diary-entry-card"
import { ReviewCard } from "@/components/review/review-card"
import { ListCard } from "@/components/list/list-card"
import { AchievementCard } from "@/components/achievement/achievement-card"
import {
  Calendar,
  MapPin,
  LinkIcon,
  Settings,
  Trophy,
  Gamepad2,
  BookOpen,
  ListTodo,
  BarChart3,
  Users,
  Star,
  Clock,
  Target,
  Flame,
  TrendingUp,
} from "lucide-react"
import type { Game, Review, DiaryEntry, List, UserAchievement } from "@/types"

// Mock user data
const mockUser = {
  id: "1",
  username: "gamerlord42",
  display_name: "Alex Chen",
  avatar_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.webp",
  bio: "RPG enthusiast and completionist. Currently working through my backlog of 2023 releases. Love FromSoftware games and indie gems.",
  location: "San Francisco, CA",
  website: "https://alexchen.dev",
  is_private: false,
  created_at: "2023-01-15",
  stats: {
    games_played: 247,
    games_completed: 89,
    total_playtime: 4520,
    reviews_written: 156,
    lists_created: 12,
    achievements_earned: 1847,
    followers: 1234,
    following: 567,
    average_rating: 7.8,
    completion_rate: 36,
  },
}

// Mock games
const mockGames: Game[] = [
  {
    id: "1",
    slug: "elden-ring",
    title: "Elden Ring",
    summary: "An action RPG developed by FromSoftware",
    release_date: "2022-02-25",
    developer: "FromSoftware",
    publisher: "Bandai Namco",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.2,
    rating_count: 15420,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.webp",
  },
  {
    id: "2",
    slug: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    summary: "A story-rich RPG from Larian Studios",
    release_date: "2023-08-03",
    developer: "Larian Studios",
    publisher: "Larian Studios",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.5,
    rating_count: 12350,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co670h.webp",
  },
  {
    id: "3",
    slug: "the-legend-of-zelda-tears-of-the-kingdom",
    title: "Zelda: Tears of the Kingdom",
    summary: "The sequel to Breath of the Wild",
    release_date: "2023-05-12",
    developer: "Nintendo EPD",
    publisher: "Nintendo",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.4,
    rating_count: 9870,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5vmg.webp",
  },
  {
    id: "4",
    slug: "hades",
    title: "Hades",
    summary: "A god-like rogue-like from Supergiant Games",
    release_date: "2020-09-17",
    developer: "Supergiant Games",
    publisher: "Supergiant Games",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.3,
    rating_count: 8540,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r0o.webp",
  },
]

// Mock diary entries
const mockDiaryEntries: DiaryEntry[] = [
  {
    id: "1",
    user_id: "1",
    game_id: "1",
    diary_date: "2024-01-15",
    note: "Finally beat Malenia after 50+ attempts. What an incredible fight!",
    minutes_played: 180,
    platform_id: null,
    tags: ["boss-fight", "achievement"],
    created_at: "2024-01-15",
    game: mockGames[0],
  },
  {
    id: "2",
    user_id: "1",
    game_id: "2",
    diary_date: "2024-01-14",
    note: "Act 3 is blowing my mind. The choices feel so impactful.",
    minutes_played: 240,
    platform_id: null,
    tags: ["story", "choices"],
    created_at: "2024-01-14",
    game: mockGames[1],
  },
]

// Mock reviews
const mockReviews: Review[] = [
  {
    id: "1",
    user_id: "1",
    game_id: "1",
    rating: 10,
    body: "A Masterpiece of Open World Design — Elden Ring represents FromSoftware at their absolute peak. The open world is breathtaking, the combat is refined to perfection, and the sense of discovery is unmatched. Every corner of the Lands Between holds secrets worth finding.",
    contains_spoilers: false,
    is_published: true,
    likes_count: 234,
    comments_count: 45,
    created_at: "2024-01-10",
    updated_at: "2024-01-10",
    game: mockGames[0],
    profile: {
      id: "1",
      username: "gamerlord42",
      display_name: "Alex Chen",
      bio: null,
      avatar_url: mockUser.avatar_url,
      is_private: false,
      favorite_platforms: null,
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
    },
  },
  {
    id: "2",
    user_id: "1",
    game_id: "2",
    rating: 10,
    body: "The New Gold Standard for CRPGs — Larian has outdone themselves. BG3 is not just a great game, it's a landmark achievement in interactive storytelling. The amount of reactivity to player choice is staggering.",
    contains_spoilers: false,
    is_published: true,
    likes_count: 189,
    comments_count: 32,
    created_at: "2024-01-08",
    updated_at: "2024-01-08",
    game: mockGames[1],
    profile: {
      id: "1",
      username: "gamerlord42",
      display_name: "Alex Chen",
      bio: null,
      avatar_url: mockUser.avatar_url,
      is_private: false,
      favorite_platforms: null,
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
    },
  },
]

// Mock lists
const mockLists: List[] = [
  {
    id: "1",
    user_id: "1",
    title: "Best Games of 2023",
    description: "My personal ranking of the year's best releases",
    is_ranked: true,
    is_public: true,
    likes_count: 89,
    comments_count: 12,
    created_at: "2024-01-01",
    updated_at: "2024-01-01",
    preview_games: mockGames.slice(0, 4),
    items_count: 15,
    profile: {
      id: "1",
      username: "gamerlord42",
      display_name: "Alex Chen",
      bio: null,
      avatar_url: mockUser.avatar_url,
      is_private: false,
      favorite_platforms: null,
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
    },
  },
  {
    id: "2",
    user_id: "1",
    title: "Essential Metroidvanias",
    description: "The must-play games in the genre",
    is_ranked: true,
    is_public: true,
    likes_count: 156,
    comments_count: 23,
    created_at: "2023-12-15",
    updated_at: "2023-12-15",
    preview_games: mockGames.slice(0, 4),
    items_count: 20,
    profile: {
      id: "1",
      username: "gamerlord42",
      display_name: "Alex Chen",
      bio: null,
      avatar_url: mockUser.avatar_url,
      is_private: false,
      favorite_platforms: null,
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
    },
  },
]

// Mock achievements
const mockAchievements: UserAchievement[] = [
  {
    id: "1",
    user_id: "1",
    game_id: "1",
    achievement_id: "ach1",
    provider: "steam",
    unlocked: true,
    unlocked_at: "2024-01-15",
    progress: null,
    updated_at: "2024-01-15",
    achievement: {
      id: "ach1",
      game_id: "1",
      provider: "steam",
      provider_achievement_id: "ELDEN_LORD",
      name: "Elden Lord",
      description: "Achieve the Elden Lord ending",
      icon_url: "https://images.igdb.com/igdb/image/upload/t_thumb/co4jni.webp",
      is_rare: true,
      created_at: "2024-01-01",
    },
    game: mockGames[0],
  },
  {
    id: "2",
    user_id: "1",
    game_id: "1",
    achievement_id: "ach2",
    provider: "steam",
    unlocked: true,
    unlocked_at: "2024-01-10",
    progress: null,
    updated_at: "2024-01-10",
    achievement: {
      id: "ach2",
      game_id: "1",
      provider: "steam",
      provider_achievement_id: "MALENIA",
      name: "Shardbearer Malenia",
      description: "Defeat Malenia, Blade of Miquella",
      icon_url: "https://images.igdb.com/igdb/image/upload/t_thumb/co4jni.webp",
      is_rare: true,
      created_at: "2024-01-01",
    },
    game: mockGames[0],
  },
]

export default function ProfilePage() {
  const params = useParams()
  const username = params.username as string
  const [activeTab, setActiveTab] = useState("games")
  const [isOwnProfile] = useState(true) // Would check auth context in production

  const formatPlaytime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    if (hours >= 1000) {
      return `${(hours / 1000).toFixed(1)}K hrs`
    }
    return `${hours} hrs`
  }

  const joinDate = new Date(mockUser.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  return (
    <div className="min-h-screen pb-16">
      {/* Profile Header */}
      <div className="relative">
        {/* Background gradient */}
        <div className="absolute inset-0 h-48 bg-gradient-to-b from-violet-950/40 to-transparent" />

        <Container className="relative pt-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <Avatar className="w-32 h-32 border-4 border-zinc-900 shadow-xl">
              <AvatarImage src={mockUser.avatar_url} alt={mockUser.display_name} />
              <AvatarFallback className="text-3xl">
                {mockUser.display_name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    {mockUser.display_name}
                  </h1>
                  <p className="text-zinc-400">@{username}</p>
                </div>

                {isOwnProfile ? (
                  <Link href="/settings" className="sm:ml-auto">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" />
                      Edit Profile
                    </Button>
                  </Link>
                ) : (
                  <div className="sm:ml-auto flex gap-2">
                    <Button size="sm" className="gap-2">
                      <Users className="w-4 h-4" />
                      Follow
                    </Button>
                  </div>
                )}
              </div>

              {/* Bio */}
              <p className="text-zinc-300 mb-4 max-w-2xl">{mockUser.bio}</p>

              {/* Meta info */}
              <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
                {mockUser.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {mockUser.location}
                  </div>
                )}
                {mockUser.website && (
                  <a
                    href={mockUser.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-violet-400 transition-colors"
                  >
                    <LinkIcon className="w-4 h-4" />
                    {mockUser.website.replace(/^https?:\/\//, "")}
                  </a>
                )}
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined {joinDate}
                </div>
              </div>

              {/* Follow stats */}
              <div className="flex gap-4 mt-4 text-sm">
                <button className="hover:underline">
                  <span className="font-semibold text-white">
                    {mockUser.stats.following.toLocaleString()}
                  </span>{" "}
                  <span className="text-zinc-400">Following</span>
                </button>
                <button className="hover:underline">
                  <span className="font-semibold text-white">
                    {mockUser.stats.followers.toLocaleString()}
                  </span>{" "}
                  <span className="text-zinc-400">Followers</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Gamepad2 className="w-5 h-5 text-violet-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {mockUser.stats.games_played}
                </div>
                <div className="text-xs text-zinc-500">Games Played</div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Target className="w-5 h-5 text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {mockUser.stats.games_completed}
                </div>
                <div className="text-xs text-zinc-500">Completed</div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Clock className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {formatPlaytime(mockUser.stats.total_playtime)}
                </div>
                <div className="text-xs text-zinc-500">Playtime</div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Star className="w-5 h-5 text-yellow-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {mockUser.stats.average_rating.toFixed(1)}
                </div>
                <div className="text-xs text-zinc-500">Avg Rating</div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Trophy className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {mockUser.stats.achievements_earned.toLocaleString()}
                </div>
                <div className="text-xs text-zinc-500">Achievements</div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50">
              <CardContent className="p-4 text-center">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {mockUser.stats.completion_rate}%
                </div>
                <div className="text-xs text-zinc-500">Completion</div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </div>

      {/* Content Tabs */}
      <Container className="mt-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start border-b border-zinc-800 bg-transparent rounded-none p-0 mb-8">
            <TabsTrigger
              value="games"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <Gamepad2 className="w-4 h-4" />
              Games
            </TabsTrigger>
            <TabsTrigger
              value="diary"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <BookOpen className="w-4 h-4" />
              Diary
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <Star className="w-4 h-4" />
              Reviews
            </TabsTrigger>
            <TabsTrigger
              value="lists"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <ListTodo className="w-4 h-4" />
              Lists
            </TabsTrigger>
            <TabsTrigger
              value="achievements"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <Trophy className="w-4 h-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger
              value="stats"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent"
            >
              <BarChart3 className="w-4 h-4" />
              Stats
            </TabsTrigger>
          </TabsList>

          {/* Games Tab */}
          <TabsContent value="games">
            <div className="space-y-6">
              {/* Filter buttons */}
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary" className="cursor-pointer">All ({mockUser.stats.games_played})</Badge>
                <Badge variant="outline" className="cursor-pointer">Playing (12)</Badge>
                <Badge variant="outline" className="cursor-pointer">Completed ({mockUser.stats.games_completed})</Badge>
                <Badge variant="outline" className="cursor-pointer">Backlog (45)</Badge>
                <Badge variant="outline" className="cursor-pointer">Dropped (8)</Badge>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {mockGames.map((game) => (
                  <GameCard key={game.id} game={game} size="md" showRating />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Diary Tab */}
          <TabsContent value="diary">
            <div className="space-y-4">
              {mockDiaryEntries.map((entry) => (
                <DiaryEntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-6">
              {mockReviews.map((review) => (
                <ReviewCard key={review.id} review={review} showGame />
              ))}
            </div>
          </TabsContent>

          {/* Lists Tab */}
          <TabsContent value="lists">
            <div className="grid gap-6 md:grid-cols-2">
              {mockLists.map((list) => (
                <ListCard key={list.id} list={list} />
              ))}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <div className="space-y-6">
              {/* Summary */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Achievement Summary</h3>
                    <Badge variant="secondary">
                      {mockUser.stats.achievements_earned.toLocaleString()} Total
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">156</div>
                      <div className="text-sm text-zinc-500">Rare (&lt;10%)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">423</div>
                      <div className="text-sm text-zinc-500">Uncommon (&lt;30%)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">1,268</div>
                      <div className="text-sm text-zinc-500">Common</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Achievements */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Recent Achievements</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {mockAchievements.map((achievement) => (
                    <AchievementCard key={achievement.id} achievement={achievement} />
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Stats Tab */}
          <TabsContent value="stats">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Gaming Stats */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-violet-400" />
                    Gaming Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Total Games</span>
                      <span className="text-white font-medium">{mockUser.stats.games_played}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Completed</span>
                      <span className="text-white font-medium">{mockUser.stats.games_completed}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Completion Rate</span>
                      <span className="text-white font-medium">{mockUser.stats.completion_rate}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Total Playtime</span>
                      <span className="text-white font-medium">{formatPlaytime(mockUser.stats.total_playtime)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Average Rating</span>
                      <span className="text-white font-medium">{mockUser.stats.average_rating.toFixed(1)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Stats */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Activity Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Reviews Written</span>
                      <span className="text-white font-medium">{mockUser.stats.reviews_written}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Lists Created</span>
                      <span className="text-white font-medium">{mockUser.stats.lists_created}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Achievements</span>
                      <span className="text-white font-medium">{mockUser.stats.achievements_earned.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Followers</span>
                      <span className="text-white font-medium">{mockUser.stats.followers.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Following</span>
                      <span className="text-white font-medium">{mockUser.stats.following}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Favorite Genres */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Top Genres</h3>
                  <div className="space-y-3">
                    {[
                      { name: "RPG", count: 78, percentage: 85 },
                      { name: "Action", count: 56, percentage: 65 },
                      { name: "Indie", count: 45, percentage: 52 },
                      { name: "Adventure", count: 34, percentage: 40 },
                      { name: "Roguelike", count: 23, percentage: 28 },
                    ].map((genre) => (
                      <div key={genre.name}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-zinc-300">{genre.name}</span>
                          <span className="text-zinc-500">{genre.count} games</span>
                        </div>
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-violet-500 rounded-full"
                            style={{ width: `${genre.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Rating Distribution */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Rating Distribution</h3>
                  <div className="space-y-2">
                    {[
                      { rating: 10, count: 12 },
                      { rating: 9, count: 28 },
                      { rating: 8, count: 45 },
                      { rating: 7, count: 38 },
                      { rating: 6, count: 22 },
                      { rating: 5, count: 8 },
                      { rating: "1-4", count: 3 },
                    ].map((item) => (
                      <div key={item.rating} className="flex items-center gap-3">
                        <span className="text-sm text-zinc-400 w-8">{item.rating}</span>
                        <div className="flex-1 h-4 bg-zinc-800 rounded overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded"
                            style={{ width: `${(item.count / 45) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-zinc-500 w-8">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </Container>
    </div>
  )
}
