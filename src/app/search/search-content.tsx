"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Container } from "@/components/layout/container"
import { SearchInput } from "@/components/search/search-input"
import { GameGrid, GameGridSkeleton } from "@/components/game/game-grid"
import { UserCard } from "@/components/social/user-card"
import { ListCard } from "@/components/list/list-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Gamepad2, Users, ListTodo } from "lucide-react"
import type { Game, Profile, List } from "@/types"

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
]

const mockUsers: Profile[] = [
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
]

const mockLists: List[] = [
  {
    id: "1",
    user_id: "1",
    title: "Best Souls-like Games",
    description: "The ultimate ranking of challenging action RPGs",
    is_ranked: true,
    is_public: true,
    likes_count: 892,
    comments_count: 45,
    created_at: "",
    updated_at: "2024-01-12",
    items_count: 15,
    preview_games: mockGames,
    profile: mockUsers[0],
  },
]

export function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [activeTab, setActiveTab] = useState<"all" | "games" | "users" | "lists">("all")
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState({
    games: mockGames,
    users: mockUsers,
    lists: mockLists,
  })

  useEffect(() => {
    if (query) {
      setIsLoading(true)
      // Simulate search delay
      const timer = setTimeout(() => {
        // In production, fetch from Supabase
        setResults({
          games: mockGames.filter((g) =>
            g.title.toLowerCase().includes(query.toLowerCase())
          ),
          users: mockUsers.filter(
            (u) =>
              u.username.toLowerCase().includes(query.toLowerCase()) ||
              u.display_name?.toLowerCase().includes(query.toLowerCase())
          ),
          lists: mockLists.filter((l) =>
            l.title.toLowerCase().includes(query.toLowerCase())
          ),
        })
        setIsLoading(false)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [query])

  const totalResults =
    results.games.length + results.users.length + results.lists.length

  return (
    <div className="min-h-screen py-8">
      <Container size="lg">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-4">
            <Search className="w-8 h-8 text-violet-400" />
            Search
          </h1>
          <SearchInput autoFocus defaultValue={query} className="max-w-xl" />
        </div>

        {query ? (
          <>
            {/* Results summary */}
            <p className="text-zinc-400 mb-6">
              {isLoading
                ? "Searching..."
                : `Found ${totalResults} results for "${query}"`}
            </p>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
              <TabsList className="mb-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="games" className="gap-2">
                  <Gamepad2 className="w-4 h-4" />
                  Games ({results.games.length})
                </TabsTrigger>
                <TabsTrigger value="users" className="gap-2">
                  <Users className="w-4 h-4" />
                  Users ({results.users.length})
                </TabsTrigger>
                <TabsTrigger value="lists" className="gap-2">
                  <ListTodo className="w-4 h-4" />
                  Lists ({results.lists.length})
                </TabsTrigger>
              </TabsList>

              {isLoading ? (
                <div className="space-y-8">
                  <GameGridSkeleton count={6} />
                </div>
              ) : (
                <>
                  <TabsContent value="all" className="space-y-8">
                    {/* Games */}
                    {results.games.length > 0 && (
                      <section>
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                          <Gamepad2 className="w-5 h-5 text-violet-400" />
                          Games
                        </h2>
                        <GameGrid games={results.games.slice(0, 6)} size="sm" />
                      </section>
                    )}

                    {/* Users */}
                    {results.users.length > 0 && (
                      <section>
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                          <Users className="w-5 h-5 text-green-400" />
                          Users
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {results.users.slice(0, 3).map((user) => (
                            <UserCard key={user.id} user={user} />
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Lists */}
                    {results.lists.length > 0 && (
                      <section>
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                          <ListTodo className="w-5 h-5 text-blue-400" />
                          Lists
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                          {results.lists.slice(0, 2).map((list) => (
                            <ListCard key={list.id} list={list} />
                          ))}
                        </div>
                      </section>
                    )}

                    {totalResults === 0 && (
                      <div className="text-center py-12">
                        <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-white mb-2">No results found</h3>
                        <p className="text-sm text-zinc-500">
                          Try adjusting your search or browse our catalog
                        </p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="games">
                    {results.games.length > 0 ? (
                      <GameGrid games={results.games} />
                    ) : (
                      <div className="text-center py-12">
                        <Gamepad2 className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                        <p className="text-zinc-500">No games found</p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="users">
                    {results.users.length > 0 ? (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {results.users.map((user) => (
                          <UserCard key={user.id} user={user} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Users className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                        <p className="text-zinc-500">No users found</p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="lists">
                    {results.lists.length > 0 ? (
                      <div className="grid md:grid-cols-2 gap-6">
                        {results.lists.map((list) => (
                          <ListCard key={list.id} list={list} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <ListTodo className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                        <p className="text-zinc-500">No lists found</p>
                      </div>
                    )}
                  </TabsContent>
                </>
              )}
            </Tabs>
          </>
        ) : (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
            <h2 className="text-xl font-medium text-white mb-2">Search Playlog</h2>
            <p className="text-zinc-500">
              Find games, users, and lists across the platform
            </p>
          </div>
        )}
      </Container>
    </div>
  )
}
