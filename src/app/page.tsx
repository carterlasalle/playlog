"use client"

import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Container } from "@/components/layout/container"
import { GameCard } from "@/components/game/game-card"
import { FeedItemCard } from "@/components/social/feed-item"
import { ListCard } from "@/components/list/list-card"
import {
  Gamepad2,
  Trophy,
  Users,
  BarChart3,
  Zap,
  Shield,
  ArrowRight,
  Star,
  Calendar,
  ListTodo,
  TrendingUp,
} from "lucide-react"
import type { Game } from "@/types"

// Mock data for demo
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

const features = [
  {
    icon: Calendar,
    title: "Track Your Journey",
    description:
      "Log every game you play with diary entries, session notes, and playtime tracking.",
  },
  {
    icon: Star,
    title: "Rate & Review",
    description:
      "Share your thoughts with detailed reviews. Rate games on a 1-10 scale.",
  },
  {
    icon: Trophy,
    title: "Achievement Sync",
    description:
      "Connect Steam, Xbox, and PlayStation to auto-import your achievements and trophies.",
  },
  {
    icon: ListTodo,
    title: "Curated Lists",
    description:
      "Build ranked lists to showcase your favorites and discover new games.",
  },
  {
    icon: Users,
    title: "Social Feed",
    description:
      "Follow friends, see what they're playing, and discover games through their activity.",
  },
  {
    icon: BarChart3,
    title: "Personal Stats",
    description:
      "View your gaming stats, completion rates, and yearly recaps all in one place.",
  },
]

const stats = [
  { label: "Games Tracked", value: "50K+" },
  { label: "Active Gamers", value: "25K+" },
  { label: "Reviews Written", value: "100K+" },
  { label: "Lists Created", value: "15K+" },
]

export default function HomePage() {
  const { user, isLoading } = useAuth()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-500/10 rounded-full blur-3xl" />

        <Container className="relative py-20 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Your gaming journey,{" "}
              <span className="text-gradient">all in one place</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
              Track what you play, share reviews, build lists, sync achievements from
              Steam, Xbox, and PlayStation. Join the community of gamers who document
              their adventures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user && !isLoading ? (
                <>
                  <Link href="/signup">
                    <Button size="xl" className="w-full sm:w-auto gap-2">
                      <Gamepad2 className="w-5 h-5" />
                      Get Started Free
                    </Button>
                  </Link>
                  <Link href="/discover">
                    <Button variant="outline" size="xl" className="w-full sm:w-auto">
                      Explore Games
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/log">
                    <Button size="xl" className="w-full sm:w-auto gap-2">
                      <Gamepad2 className="w-5 h-5" />
                      Log a Game
                    </Button>
                  </Link>
                  <Link href="/discover">
                    <Button variant="outline" size="xl" className="w-full sm:w-auto">
                      Discover
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-xl bg-zinc-900/50 border border-zinc-800"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trending Games */}
      <section className="py-16 border-t border-zinc-800">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-violet-400" />
                Trending Now
              </h2>
              <p className="text-zinc-400 mt-1">
                Most logged games this week
              </p>
            </div>
            <Link href="/games">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {trendingGames.map((game) => (
              <GameCard key={game.id} game={game} size="lg" className="shrink-0" />
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-16 bg-zinc-900/30">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Everything you need to track your games
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              From logging your first game to achieving 100% completion, Playlog has
              the tools to document your entire gaming journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group hover:border-violet-500/50 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Service Connections */}
      <section className="py-16 border-t border-zinc-800">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Connect your gaming services
              </h2>
              <p className="text-zinc-400 mb-6">
                Link your Steam, Xbox, PlayStation, and other accounts to automatically
                sync your library, playtime, and achievements. Set it up once and stay
                updated forever.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700">
                  <span className="text-2xl">🎮</span>
                  <span className="font-medium text-white">Steam</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700">
                  <span className="text-2xl">🎯</span>
                  <span className="font-medium text-white">Xbox</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700">
                  <span className="text-2xl">🎮</span>
                  <span className="font-medium text-white">PlayStation</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span>Auto-sync every 15 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Secure OAuth connection</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-2xl p-8 border border-violet-500/20">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Trophy className="w-16 h-16 text-yellow-500 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">1,247 Achievements</h3>
                  <p className="text-zinc-400 text-sm mb-4">Synced from 3 services</p>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-lg">
                      🎮
                    </div>
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-lg">
                      🎯
                    </div>
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-lg">
                      🏆
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      {!user && !isLoading && (
        <section className="py-20 bg-gradient-to-t from-violet-950/20 to-transparent">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to start your gaming diary?
              </h2>
              <p className="text-zinc-400 mb-8">
                Join thousands of gamers who track their games, share reviews, and
                connect with others. It's free to get started.
              </p>
              <Link href="/signup">
                <Button size="xl" className="gap-2">
                  Create Your Profile
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </Container>
        </section>
      )}
    </div>
  )
}
