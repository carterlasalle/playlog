"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Container } from "@/components/layout/container"
import { SearchInput } from "@/components/search/search-input"
import { GameCard } from "@/components/game/game-card"
import { LogGameModal } from "@/components/diary/log-game-modal"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, TrendingUp, Clock, Search } from "lucide-react"
import type { Game } from "@/types"

// Mock search results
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

export default function LogPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [showModal, setShowModal] = useState(false)

  const filteredGames = searchQuery
    ? mockGames.filter((g) =>
        g.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const handleSelectGame = (game: Game) => {
    setSelectedGame(game)
    setShowModal(true)
  }

  const handleLog = async (data: unknown) => {
    console.log("Logging game:", data)
    // In production, save to Supabase
    router.push("/")
  }

  return (
    <div className="min-h-screen py-8">
      <Container size="md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-violet-400" />
            Log a Game
          </h1>
          <p className="text-zinc-400">
            Search for a game to add to your diary
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchInput
            placeholder="Search for a game..."
            autoFocus
            onSearch={(query) => setSearchQuery(query)}
          />
        </div>

        {/* Search Results */}
        {searchQuery ? (
          <div>
            {filteredGames.length > 0 ? (
              <>
                <p className="text-sm text-zinc-500 mb-4">
                  {filteredGames.length} results for &quot;{searchQuery}&quot;
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredGames.map((game) => (
                    <button
                      key={game.id}
                      onClick={() => handleSelectGame(game)}
                      className="text-left"
                    >
                      <GameCard game={game} size="md" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">
                  No games found
                </h3>
                <p className="text-sm text-zinc-500">
                  Try a different search term
                </p>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Quick Access */}
            <div className="space-y-6">
              {/* Recent */}
              <div>
                <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-zinc-500" />
                  Recently Logged
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {mockGames.slice(0, 4).map((game) => (
                    <button
                      key={game.id}
                      onClick={() => handleSelectGame(game)}
                      className="text-left"
                    >
                      <GameCard game={game} size="md" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending */}
              <div>
                <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-zinc-500" />
                  Trending Now
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {mockGames.map((game) => (
                    <button
                      key={game.id}
                      onClick={() => handleSelectGame(game)}
                      className="text-left"
                    >
                      <GameCard game={game} size="md" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </Container>

      {/* Log Modal */}
      {selectedGame && (
        <LogGameModal
          game={selectedGame}
          open={showModal}
          onOpenChange={setShowModal}
          onSubmit={handleLog}
        />
      )}
    </div>
  )
}
