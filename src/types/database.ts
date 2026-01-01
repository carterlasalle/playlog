export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type GameStatus = "backlog" | "playing" | "completed" | "paused" | "dropped"
export type ArtworkType = "cover" | "hero" | "screenshot"
export type ArtworkSource = "igdb" | "rawg" | "user" | "generated"
export type Provider = "steam" | "xbox" | "psn" | "epic" | "battlenet" | "nintendo" | "gog"
export type AuthState = "connected" | "error" | "revoked"
export type SyncType = "backfill" | "incremental" | "reconcile"
export type SyncStatus = "queued" | "running" | "success" | "failed"
export type NotificationType =
  | "follow"
  | "like_review"
  | "comment_review"
  | "like_list"
  | "comment_list"
  | "achievement_milestone"

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          display_name: string | null
          bio: string | null
          avatar_url: string | null
          is_private: boolean
          favorite_platforms: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          is_private?: boolean
          favorite_platforms?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          is_private?: boolean
          favorite_platforms?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      games: {
        Row: {
          id: string
          slug: string
          title: string
          summary: string | null
          release_date: string | null
          developer: string | null
          publisher: string | null
          igdb_id: number | null
          rawg_id: number | null
          rating_average: number | null
          rating_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          summary?: string | null
          release_date?: string | null
          developer?: string | null
          publisher?: string | null
          igdb_id?: number | null
          rawg_id?: number | null
          rating_average?: number | null
          rating_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          summary?: string | null
          release_date?: string | null
          developer?: string | null
          publisher?: string | null
          igdb_id?: number | null
          rawg_id?: number | null
          rating_average?: number | null
          rating_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      game_artwork: {
        Row: {
          id: string
          game_id: string
          type: ArtworkType
          url_original: string
          url_cached: string | null
          source: ArtworkSource
          created_at: string
        }
        Insert: {
          id?: string
          game_id: string
          type: ArtworkType
          url_original: string
          url_cached?: string | null
          source: ArtworkSource
          created_at?: string
        }
        Update: {
          id?: string
          game_id?: string
          type?: ArtworkType
          url_original?: string
          url_cached?: string | null
          source?: ArtworkSource
          created_at?: string
        }
      }
      platforms: {
        Row: {
          id: string
          name: string
          slug: string
          icon_url: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          icon_url?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          icon_url?: string | null
        }
      }
      game_platforms: {
        Row: {
          game_id: string
          platform_id: string
        }
        Insert: {
          game_id: string
          platform_id: string
        }
        Update: {
          game_id?: string
          platform_id?: string
        }
      }
      genres: {
        Row: {
          id: string
          name: string
          slug: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
        }
      }
      game_genres: {
        Row: {
          game_id: string
          genre_id: string
        }
        Insert: {
          game_id: string
          genre_id: string
        }
        Update: {
          game_id?: string
          genre_id?: string
        }
      }
      library_entries: {
        Row: {
          id: string
          user_id: string
          game_id: string
          status: GameStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          game_id: string
          status?: GameStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          game_id?: string
          status?: GameStatus
          created_at?: string
          updated_at?: string
        }
      }
      diary_entries: {
        Row: {
          id: string
          user_id: string
          game_id: string
          diary_date: string
          minutes_played: number | null
          platform_id: string | null
          note: string | null
          tags: string[] | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          game_id: string
          diary_date: string
          minutes_played?: number | null
          platform_id?: string | null
          note?: string | null
          tags?: string[] | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          game_id?: string
          diary_date?: string
          minutes_played?: number | null
          platform_id?: string | null
          note?: string | null
          tags?: string[] | null
          created_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          user_id: string
          game_id: string
          rating: number | null
          body: string
          contains_spoilers: boolean
          is_published: boolean
          likes_count: number
          comments_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          game_id: string
          rating?: number | null
          body: string
          contains_spoilers?: boolean
          is_published?: boolean
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          game_id?: string
          rating?: number | null
          body?: string
          contains_spoilers?: boolean
          is_published?: boolean
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      review_likes: {
        Row: {
          user_id: string
          review_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          review_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          review_id?: string
          created_at?: string
        }
      }
      review_comments: {
        Row: {
          id: string
          review_id: string
          user_id: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          review_id: string
          user_id: string
          body: string
          created_at?: string
        }
        Update: {
          id?: string
          review_id?: string
          user_id?: string
          body?: string
          created_at?: string
        }
      }
      lists: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          is_ranked: boolean
          is_public: boolean
          likes_count: number
          comments_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          is_ranked?: boolean
          is_public?: boolean
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          is_ranked?: boolean
          is_public?: boolean
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      list_items: {
        Row: {
          id: string
          list_id: string
          game_id: string
          rank: number | null
          note: string | null
          created_at: string
        }
        Insert: {
          id?: string
          list_id: string
          game_id: string
          rank?: number | null
          note?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          list_id?: string
          game_id?: string
          rank?: number | null
          note?: string | null
          created_at?: string
        }
      }
      list_likes: {
        Row: {
          user_id: string
          list_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          list_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          list_id?: string
          created_at?: string
        }
      }
      list_comments: {
        Row: {
          id: string
          list_id: string
          user_id: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          list_id: string
          user_id: string
          body: string
          created_at?: string
        }
        Update: {
          id?: string
          list_id?: string
          user_id?: string
          body?: string
          created_at?: string
        }
      }
      follows: {
        Row: {
          follower_id: string
          following_id: string
          created_at: string
        }
        Insert: {
          follower_id: string
          following_id: string
          created_at?: string
        }
        Update: {
          follower_id?: string
          following_id?: string
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: NotificationType
          actor_id: string | null
          entity_type: string | null
          entity_id: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: NotificationType
          actor_id?: string | null
          entity_type?: string | null
          entity_id?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: NotificationType
          actor_id?: string | null
          entity_type?: string | null
          entity_id?: string | null
          is_read?: boolean
          created_at?: string
        }
      }
      provider_accounts: {
        Row: {
          id: string
          user_id: string
          provider: Provider
          provider_user_id: string
          auth_state: AuthState
          access_token_encrypted: string | null
          refresh_token_encrypted: string | null
          token_expires_at: string | null
          scopes: string[] | null
          display_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider: Provider
          provider_user_id: string
          auth_state?: AuthState
          access_token_encrypted?: string | null
          refresh_token_encrypted?: string | null
          token_expires_at?: string | null
          scopes?: string[] | null
          display_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          provider?: Provider
          provider_user_id?: string
          auth_state?: AuthState
          access_token_encrypted?: string | null
          refresh_token_encrypted?: string | null
          token_expires_at?: string | null
          scopes?: string[] | null
          display_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      provider_games: {
        Row: {
          id: string
          provider: Provider
          provider_game_id: string
          game_id: string | null
          title_snapshot: string
          created_at: string
        }
        Insert: {
          id?: string
          provider: Provider
          provider_game_id: string
          game_id?: string | null
          title_snapshot: string
          created_at?: string
        }
        Update: {
          id?: string
          provider?: Provider
          provider_game_id?: string
          game_id?: string | null
          title_snapshot?: string
          created_at?: string
        }
      }
      provider_ownership: {
        Row: {
          id: string
          user_id: string
          provider: Provider
          provider_game_id: string
          last_seen_at: string
          playtime_minutes: number | null
          last_played_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          provider: Provider
          provider_game_id: string
          last_seen_at?: string
          playtime_minutes?: number | null
          last_played_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          provider?: Provider
          provider_game_id?: string
          last_seen_at?: string
          playtime_minutes?: number | null
          last_played_at?: string | null
        }
      }
      achievements: {
        Row: {
          id: string
          game_id: string
          provider: Provider
          provider_achievement_id: string
          name: string
          description: string | null
          icon_url: string | null
          is_rare: boolean
          created_at: string
        }
        Insert: {
          id?: string
          game_id: string
          provider: Provider
          provider_achievement_id: string
          name: string
          description?: string | null
          icon_url?: string | null
          is_rare?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          game_id?: string
          provider?: Provider
          provider_achievement_id?: string
          name?: string
          description?: string | null
          icon_url?: string | null
          is_rare?: boolean
          created_at?: string
        }
      }
      user_achievements: {
        Row: {
          id: string
          user_id: string
          game_id: string
          achievement_id: string
          provider: Provider
          unlocked: boolean
          unlocked_at: string | null
          progress: number | null
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          game_id: string
          achievement_id: string
          provider: Provider
          unlocked?: boolean
          unlocked_at?: string | null
          progress?: number | null
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          game_id?: string
          achievement_id?: string
          provider?: Provider
          unlocked?: boolean
          unlocked_at?: string | null
          progress?: number | null
          updated_at?: string
        }
      }
      sync_jobs: {
        Row: {
          id: string
          user_id: string
          provider: Provider
          type: SyncType
          status: SyncStatus
          cursor: Json | null
          attempts: number
          last_error: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider: Provider
          type: SyncType
          status?: SyncStatus
          cursor?: Json | null
          attempts?: number
          last_error?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          provider?: Provider
          type?: SyncType
          status?: SyncStatus
          cursor?: Json | null
          attempts?: number
          last_error?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      trending_games: {
        Row: {
          id: string
          game_id: string
          score_24h: number
          score_7d: number
          diary_count_24h: number
          review_count_24h: number
          calculated_at: string
        }
        Insert: {
          id?: string
          game_id: string
          score_24h?: number
          score_7d?: number
          diary_count_24h?: number
          review_count_24h?: number
          calculated_at?: string
        }
        Update: {
          id?: string
          game_id?: string
          score_24h?: number
          score_7d?: number
          diary_count_24h?: number
          review_count_24h?: number
          calculated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      game_status: GameStatus
      artwork_type: ArtworkType
      artwork_source: ArtworkSource
      provider: Provider
      auth_state: AuthState
      sync_type: SyncType
      sync_status: SyncStatus
      notification_type: NotificationType
    }
  }
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]
export type Inserts<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]
export type Updates<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]
