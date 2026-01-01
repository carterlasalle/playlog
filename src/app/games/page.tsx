import { Suspense } from "react"
import Link from "next/link"
import { Container } from "@/components/layout/container"
import { GameGrid, GameGridSkeleton } from "@/components/game/game-grid"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/search/search-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Gamepad2, Filter, TrendingUp, Clock, Star } from "lucide-react"
import type { Game } from "@/types"

// Mock data - in production this would come from Supabase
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
  {
    id: "7",
    slug: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    summary: "Epic tale of outlaws and loyalty",
    release_date: "2018-10-26",
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.4,
    rating_count: 11200,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.webp",
  },
  {
    id: "8",
    slug: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt",
    summary: "Award-winning open world RPG",
    release_date: "2015-05-19",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.3,
    rating_count: 14500,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.webp",
  },
  {
    id: "9",
    slug: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    summary: "Open-world action-adventure in Night City",
    release_date: "2020-12-10",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    igdb_id: null,
    rawg_id: null,
    rating_average: 8.2,
    rating_count: 9800,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hkw.webp",
  },
  {
    id: "10",
    slug: "sekiro",
    title: "Sekiro: Shadows Die Twice",
    summary: "FromSoftware's shinobi action adventure",
    release_date: "2019-03-22",
    developer: "FromSoftware",
    publisher: "Activision",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.0,
    rating_count: 7600,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rnj.webp",
  },
  {
    id: "11",
    slug: "ghost-of-tsushima",
    title: "Ghost of Tsushima",
    summary: "Open world samurai action adventure",
    release_date: "2020-07-17",
    developer: "Sucker Punch",
    publisher: "Sony Interactive Entertainment",
    igdb_id: null,
    rawg_id: null,
    rating_average: 8.9,
    rating_count: 6400,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2bxp.webp",
  },
  {
    id: "12",
    slug: "persona-5-royal",
    title: "Persona 5 Royal",
    summary: "Definitive edition of the acclaimed JRPG",
    release_date: "2020-03-31",
    developer: "Atlus",
    publisher: "Atlus",
    igdb_id: null,
    rawg_id: null,
    rating_average: 9.4,
    rating_count: 5800,
    created_at: "",
    updated_at: "",
    cover_url: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1nic.webp",
  },
]

export const metadata = {
  title: "Games",
  description: "Browse and discover games to track on Playlog",
}

export default function GamesPage() {
  return (
    <div className="min-h-screen py-8">
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Gamepad2 className="w-8 h-8 text-violet-400" />
              Games
            </h1>
            <p className="text-zinc-400 mt-1">
              Browse our catalog of {mockGames.length.toLocaleString()}+ games
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <SearchInput placeholder="Search games..." />
            </div>
            <div className="flex gap-2">
              <Select defaultValue="trending">
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="trending">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Trending
                    </div>
                  </SelectItem>
                  <SelectItem value="rating">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Top Rated
                    </div>
                  </SelectItem>
                  <SelectItem value="newest">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Newest
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <Suspense fallback={<GameGridSkeleton count={12} />}>
          <GameGrid games={mockGames} size="md" />
        </Suspense>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <Button variant="outline" size="lg">
            Load More Games
          </Button>
        </div>
      </Container>
    </div>
  )
}
