-- Playlog Database Schema
-- "Letterboxd for Video Games"

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create custom types
CREATE TYPE game_status AS ENUM ('backlog', 'playing', 'completed', 'paused', 'dropped');
CREATE TYPE artwork_type AS ENUM ('cover', 'hero', 'screenshot');
CREATE TYPE artwork_source AS ENUM ('igdb', 'rawg', 'user', 'generated');
CREATE TYPE provider AS ENUM ('steam', 'xbox', 'psn', 'epic', 'battlenet', 'nintendo', 'gog');
CREATE TYPE auth_state AS ENUM ('connected', 'error', 'revoked');
CREATE TYPE sync_type AS ENUM ('backfill', 'incremental', 'reconcile');
CREATE TYPE sync_status AS ENUM ('queued', 'running', 'success', 'failed');
CREATE TYPE notification_type AS ENUM ('follow', 'like_review', 'comment_review', 'like_list', 'comment_list', 'achievement_milestone');

-- Profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    bio TEXT,
    avatar_url TEXT,
    is_private BOOLEAN DEFAULT FALSE,
    favorite_platforms TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Games catalog
CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    summary TEXT,
    release_date DATE,
    developer TEXT,
    publisher TEXT,
    igdb_id INTEGER,
    rawg_id INTEGER,
    rating_average NUMERIC(3,1),
    rating_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_games_slug ON games(slug);
CREATE INDEX idx_games_title ON games(title);
CREATE INDEX idx_games_igdb_id ON games(igdb_id);
CREATE INDEX idx_games_rawg_id ON games(rawg_id);
CREATE INDEX idx_games_release_date ON games(release_date);

-- Game artwork
CREATE TABLE game_artwork (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    type artwork_type NOT NULL,
    url_original TEXT NOT NULL,
    url_cached TEXT,
    source artwork_source NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_game_artwork_game_id ON game_artwork(game_id);

-- Platforms
CREATE TABLE platforms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon_url TEXT
);

-- Game-Platform junction
CREATE TABLE game_platforms (
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    platform_id UUID NOT NULL REFERENCES platforms(id) ON DELETE CASCADE,
    PRIMARY KEY (game_id, platform_id)
);

-- Genres
CREATE TABLE genres (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL
);

-- Game-Genre junction
CREATE TABLE game_genres (
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    genre_id UUID NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (game_id, genre_id)
);

-- Library entries
CREATE TABLE library_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    status game_status DEFAULT 'backlog',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, game_id)
);

CREATE INDEX idx_library_entries_user_id ON library_entries(user_id);
CREATE INDEX idx_library_entries_game_id ON library_entries(game_id);
CREATE INDEX idx_library_entries_status ON library_entries(status);

-- Diary entries
CREATE TABLE diary_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    diary_date DATE NOT NULL,
    minutes_played INTEGER,
    platform_id UUID REFERENCES platforms(id),
    note TEXT,
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_diary_entries_user_id ON diary_entries(user_id);
CREATE INDEX idx_diary_entries_game_id ON diary_entries(game_id);
CREATE INDEX idx_diary_entries_diary_date ON diary_entries(diary_date DESC);
CREATE INDEX idx_diary_entries_created_at ON diary_entries(created_at DESC);

-- Reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 10),
    body TEXT NOT NULL,
    contains_spoilers BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_game_id ON reviews(game_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_created_at ON reviews(created_at DESC);

-- Review likes
CREATE TABLE review_likes (
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, review_id)
);

-- Review comments
CREATE TABLE review_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_review_comments_review_id ON review_comments(review_id);

-- Lists
CREATE TABLE lists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    is_ranked BOOLEAN DEFAULT FALSE,
    is_public BOOLEAN DEFAULT TRUE,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_lists_user_id ON lists(user_id);
CREATE INDEX idx_lists_is_public ON lists(is_public);
CREATE INDEX idx_lists_created_at ON lists(created_at DESC);

-- List items
CREATE TABLE list_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    rank INTEGER,
    note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(list_id, game_id)
);

CREATE INDEX idx_list_items_list_id ON list_items(list_id);
CREATE INDEX idx_list_items_rank ON list_items(rank);

-- List likes
CREATE TABLE list_likes (
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, list_id)
);

-- List comments
CREATE TABLE list_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_list_comments_list_id ON list_comments(list_id);

-- Follows
CREATE TABLE follows (
    follower_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    following_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (follower_id, following_id),
    CHECK (follower_id != following_id)
);

CREATE INDEX idx_follows_follower_id ON follows(follower_id);
CREATE INDEX idx_follows_following_id ON follows(following_id);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    entity_type TEXT,
    entity_id UUID,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- Provider accounts (for service connections)
CREATE TABLE provider_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    provider provider NOT NULL,
    provider_user_id TEXT NOT NULL,
    auth_state auth_state DEFAULT 'connected',
    access_token_encrypted TEXT,
    refresh_token_encrypted TEXT,
    token_expires_at TIMESTAMPTZ,
    scopes TEXT[],
    display_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, provider)
);

CREATE INDEX idx_provider_accounts_user_id ON provider_accounts(user_id);
CREATE INDEX idx_provider_accounts_provider ON provider_accounts(provider);

-- Provider games mapping
CREATE TABLE provider_games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider provider NOT NULL,
    provider_game_id TEXT NOT NULL,
    game_id UUID REFERENCES games(id) ON DELETE SET NULL,
    title_snapshot TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(provider, provider_game_id)
);

CREATE INDEX idx_provider_games_game_id ON provider_games(game_id);

-- Provider ownership
CREATE TABLE provider_ownership (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    provider provider NOT NULL,
    provider_game_id TEXT NOT NULL,
    last_seen_at TIMESTAMPTZ DEFAULT NOW(),
    playtime_minutes INTEGER,
    last_played_at TIMESTAMPTZ
);

CREATE INDEX idx_provider_ownership_user_id ON provider_ownership(user_id);
CREATE INDEX idx_provider_ownership_provider ON provider_ownership(provider);

-- Achievements
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    provider provider NOT NULL,
    provider_achievement_id TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    is_rare BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(provider, provider_achievement_id)
);

CREATE INDEX idx_achievements_game_id ON achievements(game_id);

-- User achievements
CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    provider provider NOT NULL,
    unlocked BOOLEAN DEFAULT FALSE,
    unlocked_at TIMESTAMPTZ,
    progress NUMERIC,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_game_id ON user_achievements(game_id);
CREATE INDEX idx_user_achievements_unlocked_at ON user_achievements(unlocked_at DESC);

-- Sync jobs
CREATE TABLE sync_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    provider provider NOT NULL,
    type sync_type NOT NULL,
    status sync_status DEFAULT 'queued',
    cursor JSONB,
    attempts INTEGER DEFAULT 0,
    last_error TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sync_jobs_user_id ON sync_jobs(user_id);
CREATE INDEX idx_sync_jobs_status ON sync_jobs(status);
CREATE INDEX idx_sync_jobs_provider ON sync_jobs(provider);

-- Trending games (computed/cached)
CREATE TABLE trending_games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE UNIQUE,
    score_24h NUMERIC DEFAULT 0,
    score_7d NUMERIC DEFAULT 0,
    diary_count_24h INTEGER DEFAULT 0,
    review_count_24h INTEGER DEFAULT 0,
    calculated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_trending_games_score_24h ON trending_games(score_24h DESC);
CREATE INDEX idx_trending_games_score_7d ON trending_games(score_7d DESC);

-- Functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_games_updated_at BEFORE UPDATE ON games FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_library_entries_updated_at BEFORE UPDATE ON library_entries FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_lists_updated_at BEFORE UPDATE ON lists FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_provider_accounts_updated_at BEFORE UPDATE ON provider_accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_sync_jobs_updated_at BEFORE UPDATE ON sync_jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Function to update review likes count
CREATE OR REPLACE FUNCTION update_review_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE reviews SET likes_count = likes_count + 1 WHERE id = NEW.review_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE reviews SET likes_count = likes_count - 1 WHERE id = OLD.review_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_review_likes_count_trigger
AFTER INSERT OR DELETE ON review_likes
FOR EACH ROW EXECUTE FUNCTION update_review_likes_count();

-- Function to update review comments count
CREATE OR REPLACE FUNCTION update_review_comments_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE reviews SET comments_count = comments_count + 1 WHERE id = NEW.review_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE reviews SET comments_count = comments_count - 1 WHERE id = OLD.review_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_review_comments_count_trigger
AFTER INSERT OR DELETE ON review_comments
FOR EACH ROW EXECUTE FUNCTION update_review_comments_count();

-- Function to update list likes count
CREATE OR REPLACE FUNCTION update_list_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE lists SET likes_count = likes_count + 1 WHERE id = NEW.list_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE lists SET likes_count = likes_count - 1 WHERE id = OLD.list_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_list_likes_count_trigger
AFTER INSERT OR DELETE ON list_likes
FOR EACH ROW EXECUTE FUNCTION update_list_likes_count();

-- Function to update list comments count
CREATE OR REPLACE FUNCTION update_list_comments_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE lists SET comments_count = comments_count + 1 WHERE id = NEW.list_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE lists SET comments_count = comments_count - 1 WHERE id = OLD.list_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_list_comments_count_trigger
AFTER INSERT OR DELETE ON list_comments
FOR EACH ROW EXECUTE FUNCTION update_list_comments_count();

-- Function to update game rating average
CREATE OR REPLACE FUNCTION update_game_rating()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        UPDATE games SET
            rating_average = (SELECT AVG(rating) FROM reviews WHERE game_id = NEW.game_id AND rating IS NOT NULL AND is_published = TRUE),
            rating_count = (SELECT COUNT(*) FROM reviews WHERE game_id = NEW.game_id AND rating IS NOT NULL AND is_published = TRUE)
        WHERE id = NEW.game_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE games SET
            rating_average = (SELECT AVG(rating) FROM reviews WHERE game_id = OLD.game_id AND rating IS NOT NULL AND is_published = TRUE),
            rating_count = (SELECT COUNT(*) FROM reviews WHERE game_id = OLD.game_id AND rating IS NOT NULL AND is_published = TRUE)
        WHERE id = OLD.game_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_game_rating_trigger
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW EXECUTE FUNCTION update_game_rating();

-- Row Level Security Policies

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_artwork ENABLE ROW LEVEL SECURITY;
ALTER TABLE platforms ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_platforms ENABLE ROW LEVEL SECURITY;
ALTER TABLE genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE library_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE list_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE list_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE list_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE provider_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE provider_games ENABLE ROW LEVEL SECURITY;
ALTER TABLE provider_ownership ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE sync_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE trending_games ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (NOT is_private OR id = auth.uid());
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (id = auth.uid());

-- Games policies (public read)
CREATE POLICY "Games are viewable by everyone" ON games FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert games" ON games FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can update games" ON games FOR UPDATE USING (auth.role() = 'authenticated');

-- Game artwork policies (public read)
CREATE POLICY "Game artwork is viewable by everyone" ON game_artwork FOR SELECT USING (true);
CREATE POLICY "Authenticated users can manage artwork" ON game_artwork FOR ALL USING (auth.role() = 'authenticated');

-- Platforms policies (public read)
CREATE POLICY "Platforms are viewable by everyone" ON platforms FOR SELECT USING (true);

-- Game platforms policies (public read)
CREATE POLICY "Game platforms are viewable by everyone" ON game_platforms FOR SELECT USING (true);

-- Genres policies (public read)
CREATE POLICY "Genres are viewable by everyone" ON genres FOR SELECT USING (true);

-- Game genres policies (public read)
CREATE POLICY "Game genres are viewable by everyone" ON game_genres FOR SELECT USING (true);

-- Library entries policies
CREATE POLICY "Users can view library entries based on privacy" ON library_entries FOR SELECT
USING (
    user_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = library_entries.user_id AND NOT is_private)
);
CREATE POLICY "Users can manage their own library" ON library_entries FOR ALL USING (user_id = auth.uid());

-- Diary entries policies
CREATE POLICY "Users can view diary entries based on privacy" ON diary_entries FOR SELECT
USING (
    user_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = diary_entries.user_id AND NOT is_private)
);
CREATE POLICY "Users can manage their own diary" ON diary_entries FOR ALL USING (user_id = auth.uid());

-- Reviews policies
CREATE POLICY "Published reviews are viewable by everyone" ON reviews FOR SELECT
USING (
    (is_published AND EXISTS (SELECT 1 FROM profiles WHERE id = reviews.user_id AND NOT is_private))
    OR user_id = auth.uid()
);
CREATE POLICY "Users can manage their own reviews" ON reviews FOR ALL USING (user_id = auth.uid());

-- Review likes policies
CREATE POLICY "Review likes are viewable by everyone" ON review_likes FOR SELECT USING (true);
CREATE POLICY "Users can manage their own likes" ON review_likes FOR ALL USING (user_id = auth.uid());

-- Review comments policies
CREATE POLICY "Review comments are viewable by everyone" ON review_comments FOR SELECT USING (true);
CREATE POLICY "Users can manage their own comments" ON review_comments FOR ALL USING (user_id = auth.uid());

-- Lists policies
CREATE POLICY "Public lists are viewable by everyone" ON lists FOR SELECT
USING (
    is_public OR user_id = auth.uid()
);
CREATE POLICY "Users can manage their own lists" ON lists FOR ALL USING (user_id = auth.uid());

-- List items policies
CREATE POLICY "List items are viewable if list is public" ON list_items FOR SELECT
USING (
    EXISTS (SELECT 1 FROM lists WHERE id = list_items.list_id AND (is_public OR user_id = auth.uid()))
);
CREATE POLICY "Users can manage items in their lists" ON list_items FOR ALL
USING (
    EXISTS (SELECT 1 FROM lists WHERE id = list_items.list_id AND user_id = auth.uid())
);

-- List likes policies
CREATE POLICY "List likes are viewable by everyone" ON list_likes FOR SELECT USING (true);
CREATE POLICY "Users can manage their own list likes" ON list_likes FOR ALL USING (user_id = auth.uid());

-- List comments policies
CREATE POLICY "List comments are viewable by everyone" ON list_comments FOR SELECT USING (true);
CREATE POLICY "Users can manage their own list comments" ON list_comments FOR ALL USING (user_id = auth.uid());

-- Follows policies
CREATE POLICY "Follows are viewable by everyone" ON follows FOR SELECT USING (true);
CREATE POLICY "Users can manage their own follows" ON follows FOR ALL USING (follower_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can update their own notifications" ON notifications FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "System can insert notifications" ON notifications FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Provider accounts policies (private)
CREATE POLICY "Users can view their own provider accounts" ON provider_accounts FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can manage their own provider accounts" ON provider_accounts FOR ALL USING (user_id = auth.uid());

-- Provider games policies (public read)
CREATE POLICY "Provider games are viewable by everyone" ON provider_games FOR SELECT USING (true);

-- Provider ownership policies
CREATE POLICY "Users can view their own ownership" ON provider_ownership FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can manage their own ownership" ON provider_ownership FOR ALL USING (user_id = auth.uid());

-- Achievements policies (public read)
CREATE POLICY "Achievements are viewable by everyone" ON achievements FOR SELECT USING (true);

-- User achievements policies
CREATE POLICY "Users can view achievements based on privacy" ON user_achievements FOR SELECT
USING (
    user_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = user_achievements.user_id AND NOT is_private)
);
CREATE POLICY "Users can manage their own achievements" ON user_achievements FOR ALL USING (user_id = auth.uid());

-- Sync jobs policies
CREATE POLICY "Users can view their own sync jobs" ON sync_jobs FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can manage their own sync jobs" ON sync_jobs FOR ALL USING (user_id = auth.uid());

-- Trending games policies (public read)
CREATE POLICY "Trending games are viewable by everyone" ON trending_games FOR SELECT USING (true);

-- Insert seed data for platforms
INSERT INTO platforms (name, slug, icon_url) VALUES
('PC', 'pc', null),
('PlayStation 5', 'ps5', null),
('PlayStation 4', 'ps4', null),
('Xbox Series X|S', 'xbox-series', null),
('Xbox One', 'xbox-one', null),
('Nintendo Switch', 'switch', null),
('Steam Deck', 'steam-deck', null),
('iOS', 'ios', null),
('Android', 'android', null);

-- Insert seed data for genres
INSERT INTO genres (name, slug) VALUES
('Action', 'action'),
('Adventure', 'adventure'),
('RPG', 'rpg'),
('Shooter', 'shooter'),
('Strategy', 'strategy'),
('Simulation', 'simulation'),
('Sports', 'sports'),
('Racing', 'racing'),
('Puzzle', 'puzzle'),
('Horror', 'horror'),
('Fighting', 'fighting'),
('Platformer', 'platformer'),
('Indie', 'indie'),
('Roguelike', 'roguelike'),
('Metroidvania', 'metroidvania'),
('Souls-like', 'souls-like'),
('Open World', 'open-world'),
('Survival', 'survival'),
('MMO', 'mmo'),
('Card Game', 'card-game');
