import Link from "next/link"
import { Container } from "@/components/layout/container"
import { ListCard } from "@/components/list/list-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ListTodo, Plus, TrendingUp, Clock, Users } from "lucide-react"
import type { List, Game, Profile } from "@/types"

// Mock data
const mockGames: Game[] = [
  {
    id: "1",
    slug: "elden-ring",
    title: "Elden Ring",
    summary: "",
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
    summary: "",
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
    slug: "zelda-totk",
    title: "Zelda: TotK",
    summary: "",
    release_date: "2023-05-12",
    developer: "Nintendo",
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
    summary: "",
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

const mockProfile: Profile = {
  id: "1",
  username: "gamerluna",
  display_name: "Luna Gaming",
  bio: null,
  avatar_url: null,
  is_private: false,
  favorite_platforms: null,
  created_at: "",
  updated_at: "",
}

const mockLists: List[] = [
  {
    id: "1",
    user_id: "1",
    title: "Best Games of 2023",
    description: "My top picks from an incredible year for gaming. From massive RPGs to indie gems, 2023 had something for everyone.",
    is_ranked: true,
    is_public: true,
    likes_count: 1245,
    comments_count: 89,
    created_at: "",
    updated_at: "2024-01-15",
    items_count: 25,
    preview_games: mockGames,
    profile: mockProfile,
  },
  {
    id: "2",
    user_id: "2",
    title: "Essential Metroidvanias",
    description: "The best games in the genre that defined a generation of exploration-based platformers.",
    is_ranked: true,
    is_public: true,
    likes_count: 892,
    comments_count: 45,
    created_at: "",
    updated_at: "2024-01-12",
    items_count: 15,
    preview_games: mockGames.slice(1, 4).concat(mockGames[0]),
    profile: { ...mockProfile, id: "2", username: "retroking", display_name: "Retro King" },
  },
  {
    id: "3",
    user_id: "3",
    title: "Games That Made Me Cry",
    description: "Emotional experiences that hit different. Bring tissues.",
    is_ranked: false,
    is_public: true,
    likes_count: 567,
    comments_count: 34,
    created_at: "",
    updated_at: "2024-01-10",
    items_count: 12,
    preview_games: mockGames.slice(0, 4),
    profile: { ...mockProfile, id: "3", username: "emotionalgamer", display_name: "Emotional Gamer" },
  },
  {
    id: "4",
    user_id: "4",
    title: "Cozy Games for Rainy Days",
    description: "Perfect games to play with a warm drink when it's raining outside.",
    is_ranked: false,
    is_public: true,
    likes_count: 445,
    comments_count: 28,
    created_at: "",
    updated_at: "2024-01-08",
    items_count: 18,
    preview_games: mockGames.slice(0, 4),
    profile: { ...mockProfile, id: "4", username: "cozygamer", display_name: "Cozy Gamer" },
  },
]

export const metadata = {
  title: "Lists",
  description: "Discover curated game lists from the Playlog community",
}

export default function ListsPage() {
  return (
    <div className="min-h-screen py-8">
      <Container>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <ListTodo className="w-8 h-8 text-violet-400" />
              Lists
            </h1>
            <p className="text-zinc-400 mt-1">
              Discover and create curated game collections
            </p>
          </div>
          <Link href="/lists/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create List
            </Button>
          </Link>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="popular">
          <TabsList className="mb-8">
            <TabsTrigger value="popular" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Popular
            </TabsTrigger>
            <TabsTrigger value="recent" className="gap-2">
              <Clock className="w-4 h-4" />
              Recent
            </TabsTrigger>
            <TabsTrigger value="following" className="gap-2">
              <Users className="w-4 h-4" />
              Following
            </TabsTrigger>
          </TabsList>

          <TabsContent value="popular">
            <div className="grid md:grid-cols-2 gap-6">
              {mockLists.map((list) => (
                <ListCard key={list.id} list={list} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recent">
            <div className="grid md:grid-cols-2 gap-6">
              {mockLists
                .slice()
                .reverse()
                .map((list) => (
                  <ListCard key={list.id} list={list} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="following">
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">
                Follow users to see their lists
              </h3>
              <p className="text-sm text-zinc-500 mb-4">
                When you follow someone, their lists will appear here
              </p>
              <Link href="/discover">
                <Button variant="outline">Discover Users</Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </Container>
    </div>
  )
}
