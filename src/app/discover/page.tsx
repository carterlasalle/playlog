import Link from "next/link"
import { Container } from "@/components/layout/container"
import { GameGrid } from "@/components/game/game-grid"
import { ListCard } from "@/components/list/list-card"
import { UserCard } from "@/components/social/user-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Compass,
  TrendingUp,
  Star,
  Users,
  ListTodo,
  ArrowRight,
  Sparkles,
  Flame,
} from "lucide-react"
import type { Game, List, Profile } from "@/types"

// Mock data
const trendingGames: Game[] = [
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
  {
    id: "5",
    slug: "hollow-knight",
    title: "Hollow Knight",
    summary: "A challenging action-adventure game",
    release_date: "2017-02-24",
    developer: "Team Cherry",
    publisher: "Team Cherry",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.1,
    rating_count: 7230,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.webp",
  },
  {
    id: "6",
    slug: "god-of-war-ragnarok",
    title: "God of War Ragnarok",
    summary: "The sequel to God of War 2018",
    release_date: "2022-11-09",
    developer: "Santa Monica Studio",
    publisher: "Sony Interactive Entertainment",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.0,
    rating_count: 6890,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5s5v.webp",
  },
]

const popularLists: List[] = [
  {
    id: "1",
    user_id: "1",
    title: "Best Games of 2023",
    description: "My top picks from an incredible year for gaming",
    is_ranked: true,
    is_public: true,
    likes_count: 1245,
    comments_count: 89,
    created_at: "",
    updated_at: "2024-01-15",
    items_count: 25,
    preview_games: trendingGames.slice(0, 4),
    profile: {
      id: "1",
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
    user_id: "2",
    title: "Essential Metroidvanias",
    description: "The best games in the genre that defined a generation",
    is_ranked: true,
    is_public: true,
    likes_count: 892,
    comments_count: 45,
    created_at: "",
    updated_at: "2024-01-12",
    items_count: 15,
    preview_games: [trendingGames[4], trendingGames[3], trendingGames[0], trendingGames[1]],
    profile: {
      id: "2",
      username: "retroking",
      display_name: "Retro King",
      bio: null,
      avatar_url: null,
      is_private: false,
      favorite_platforms: null,
      created_at: "",
      updated_at: "",
    },
  },
]

const activeUsers: Profile[] = [
  {
    id: "1",
    username: "soulsmaster",
    display_name: "Souls Master",
    bio: "FromSoftware enthusiast | 100% completionist",
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
    followers_count: 2340,
    games_count: 156,
  },
  {
    id: "2",
    username: "indiegamer",
    display_name: "Indie Gamer",
    bio: "Discovering hidden gems one game at a time",
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
    followers_count: 1892,
    games_count: 234,
  },
  {
    id: "3",
    username: "rpgfanatic",
    display_name: "RPG Fanatic",
    bio: "If it has stats and levels, I'm in",
    avatar_url: null,
    is_private: false,
    favorite_platforms: null,
    created_at: "",
    updated_at: "",
    followers_count: 1567,
    games_count: 189,
  },
]

export const metadata = {
  title: "Discover",
  description: "Discover trending games, popular lists, and active gamers on Playlog",
}

export default function DiscoverPage() {
  return (
    <div className="min-h-screen py-8">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-400" />
            Discover
          </h1>
          <p className="text-zinc-400 mt-1">
            Find your next favorite game, explore curated lists, and connect with gamers
          </p>
        </div>

        {/* Trending Games */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <h2 className="text-xl font-bold text-white">Trending This Week</h2>
            </div>
            <Link href="/games?sort=trending">
              <Button variant="ghost" size="sm" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <GameGrid games={trendingGames} size="md" />
        </section>

        {/* Popular Lists */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <ListTodo className="w-5 h-5 text-violet-400" />
              <h2 className="text-xl font-bold text-white">Popular Lists</h2>
            </div>
            <Link href="/lists">
              <Button variant="ghost" size="sm" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {popularLists.map((list) => (
              <ListCard key={list.id} list={list} />
            ))}
          </div>
        </section>

        {/* Active Users */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-400" />
              <h2 className="text-xl font-bold text-white">Active Gamers</h2>
            </div>
            <Link href="/users">
              <Button variant="ghost" size="sm" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </section>

        {/* Browse by Genre */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h2 className="text-xl font-bold text-white">Browse by Genre</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {[
              { name: "Action", slug: "action", count: 12450 },
              { name: "RPG", slug: "rpg", count: 8920 },
              { name: "Adventure", slug: "adventure", count: 7340 },
              { name: "Shooter", slug: "shooter", count: 6890 },
              { name: "Indie", slug: "indie", count: 15670 },
              { name: "Strategy", slug: "strategy", count: 4560 },
              { name: "Horror", slug: "horror", count: 2340 },
              { name: "Puzzle", slug: "puzzle", count: 3450 },
              { name: "Platformer", slug: "platformer", count: 4120 },
              { name: "Souls-like", slug: "souls-like", count: 890 },
            ].map((genre) => (
              <Link key={genre.slug} href={`/games?genre=${genre.slug}`}>
                <Card className="hover:border-violet-500/50 transition-colors cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-medium text-white">{genre.name}</h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      {genre.count.toLocaleString()} games
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </div>
  )
}
