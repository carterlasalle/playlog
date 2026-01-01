import type { Tables } from "./database"

// Re-export database types
export * from "./database"

// Extended types with relations
export interface Profile extends Tables<"profiles"> {
  followers_count?: number
  following_count?: number
  games_count?: number
  reviews_count?: number
  lists_count?: number
}

export interface Game extends Tables<"games"> {
  cover_url?: string | null
  hero_url?: string | null
  platforms?: Platform[]
  genres?: Genre[]
  artwork?: GameArtwork[]
  friends_played?: number
  user_status?: GameStatus | null
  user_rating?: number | null
}

export interface GameArtwork extends Tables<"game_artwork"> {}
export interface Platform extends Tables<"platforms"> {}
export interface Genre extends Tables<"genres"> {}
export interface LibraryEntry extends Tables<"library_entries"> {}

export interface DiaryEntry extends Tables<"diary_entries"> {
  game?: Game
  profile?: Profile
  platform?: Platform | null
}

export interface Review extends Tables<"reviews"> {
  game?: Game
  profile?: Profile
  has_liked?: boolean
}

export interface ReviewComment extends Tables<"review_comments"> {
  profile?: Profile
}

export interface List extends Tables<"lists"> {
  profile?: Profile
  items?: ListItem[]
  items_count?: number
  preview_games?: Game[]
  has_liked?: boolean
}

export interface ListItem extends Tables<"list_items"> {
  game?: Game
}

export interface ListComment extends Tables<"list_comments"> {
  profile?: Profile
}

export interface Follow extends Tables<"follows"> {
  follower?: Profile
  following?: Profile
}

export interface Notification extends Tables<"notifications"> {
  actor?: Profile
}

export interface ProviderAccount extends Tables<"provider_accounts"> {}
export interface ProviderGame extends Tables<"provider_games"> {}
export interface ProviderOwnership extends Tables<"provider_ownership"> {}

export interface Achievement extends Tables<"achievements"> {
  game?: Game
}

export interface UserAchievement extends Tables<"user_achievements"> {
  achievement?: Achievement
  game?: Game
}

export interface SyncJob extends Tables<"sync_jobs"> {}
export interface TrendingGame extends Tables<"trending_games"> {
  game?: Game
}

// Feed item types
export type FeedItemType =
  | "diary_entry"
  | "review"
  | "list_update"
  | "status_change"
  | "achievement_milestone"
  | "follow"

export interface FeedItem {
  id: string
  type: FeedItemType
  actor: Profile
  created_at: string
  data: DiaryEntry | Review | List | LibraryEntry | UserAchievement | Follow
  game?: Game
}

// Stats types
export interface ProfileStats {
  games_logged: number
  games_logged_30d: number
  average_rating: number | null
  total_playtime: number
  completion_rate: number | null
  reviews_count: number
  lists_count: number
  followers_count: number
  following_count: number
  top_genres: { genre: Genre; count: number }[]
  top_platforms: { platform: Platform; count: number }[]
}

export interface GameStats {
  rating_average: number | null
  rating_count: number
  rating_distribution: Record<number, number>
  logs_count: number
  reviews_count: number
  lists_count: number
  completion_rate: number | null
}

// Search types
export interface SearchFilters {
  platform?: string
  genre?: string
  releaseYear?: number
  friendsPlayed?: boolean
  minRating?: number
  status?: GameStatus
}

export interface SearchResult {
  games: Game[]
  users: Profile[]
  lists: List[]
}

// Import game status type
import type { GameStatus } from "./database"
