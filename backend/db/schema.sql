CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE gear_kind AS ENUM ('camera', 'lens', 'film', 'accessory');
CREATE TYPE ownership_status AS ENUM ('current', 'past');
CREATE TYPE post_visibility AS ENUM ('public', 'followers', 'private');
CREATE TYPE post_type AS ENUM ('gallery', 'community');
CREATE TYPE comment_author_type AS ENUM ('user', 'ai');
CREATE TYPE ai_job_type AS ENUM ('gallery_critique', 'community_reply');
CREATE TYPE ai_job_status AS ENUM ('pending', 'processing', 'completed', 'failed');
CREATE TYPE review_eligibility_source AS ENUM ('exif_match', 'film_ownership_verified');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  provider TEXT,
  provider_user_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE gear_brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  normalized_name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE camera_bodies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES gear_brands(id),
  model_name TEXT NOT NULL,
  mount_type TEXT,
  sensor_type TEXT,
  release_date DATE,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(brand_id, model_name)
);

CREATE TABLE lenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES gear_brands(id),
  model_name TEXT NOT NULL,
  mount_type TEXT,
  focal_range TEXT,
  aperture_range TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(brand_id, model_name)
);

CREATE TABLE films (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES gear_brands(id),
  model_name TEXT NOT NULL,
  iso INTEGER,
  film_type TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(brand_id, model_name)
);

CREATE TABLE accessories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES gear_brands(id),
  name TEXT NOT NULL,
  category TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(brand_id, name)
);

CREATE TABLE user_gears (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  gear_kind gear_kind NOT NULL,
  gear_id UUID NOT NULL,
  status ownership_status NOT NULL,
  acquired_at DATE,
  retired_at DATE,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE film_ownership_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  camera_id UUID NOT NULL REFERENCES camera_bodies(id) ON DELETE CASCADE,
  proof_image_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE review_eligibility (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  gear_kind gear_kind NOT NULL,
  gear_id UUID NOT NULL,
  source review_eligibility_source NOT NULL,
  source_ref_id UUID,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, gear_kind, gear_id, source)
);

CREATE TABLE gear_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  gear_kind gear_kind NOT NULL,
  gear_id UUID NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE gallery_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  caption TEXT,
  camera_id UUID REFERENCES camera_bodies(id),
  lens_id UUID REFERENCES lenses(id),
  film_id UUID REFERENCES films(id),
  topic_id UUID REFERENCES topics(id),
  visibility post_visibility NOT NULL DEFAULT 'public',
  ai_comment_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES gallery_posts(id) ON DELETE CASCADE,
  blob_key TEXT NOT NULL UNIQUE,
  blob_url TEXT NOT NULL,
  width INTEGER,
  height INTEGER,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE photo_exif (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_id UUID NOT NULL UNIQUE REFERENCES gallery_images(id) ON DELETE CASCADE,
  camera_model TEXT,
  lens_model TEXT,
  shot_at TIMESTAMPTZ,
  shutter_speed TEXT,
  aperture TEXT,
  iso INTEGER,
  focal_length TEXT,
  raw JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE community_threads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  ai_comment_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id UUID NOT NULL REFERENCES community_threads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ai_personas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  prompt_template TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_type post_type NOT NULL,
  post_id UUID NOT NULL,
  author_type comment_author_type NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  ai_persona_id UUID REFERENCES ai_personas(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ai_comment_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_type ai_job_type NOT NULL,
  target_post_type post_type NOT NULL,
  target_post_id UUID NOT NULL,
  ai_persona_id UUID REFERENCES ai_personas(id),
  status ai_job_status NOT NULL DEFAULT 'pending',
  attempts INTEGER NOT NULL DEFAULT 0,
  max_attempts INTEGER NOT NULL DEFAULT 3,
  run_after TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_error TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE market_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gear_kind gear_kind NOT NULL,
  gear_id UUID NOT NULL,
  source TEXT NOT NULL,
  source_item_id TEXT,
  title TEXT NOT NULL,
  price_krw INTEGER NOT NULL,
  condition TEXT,
  location TEXT,
  listed_at TIMESTAMPTZ,
  crawled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  raw JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX idx_gallery_posts_created_at ON gallery_posts (created_at DESC);
CREATE INDEX idx_gallery_posts_camera_lens ON gallery_posts (camera_id, lens_id, created_at DESC);
CREATE INDEX idx_gallery_posts_topic_created ON gallery_posts (topic_id, created_at DESC);
CREATE INDEX idx_community_threads_topic_created ON community_threads (topic_id, created_at DESC);
CREATE INDEX idx_comments_target ON comments (post_type, post_id, created_at ASC);
CREATE INDEX idx_ai_comment_jobs_status_run_after ON ai_comment_jobs (status, run_after);
CREATE INDEX idx_market_prices_gear_source_crawled ON market_prices (gear_kind, gear_id, source, crawled_at DESC);
CREATE INDEX idx_user_gears_user_status ON user_gears (user_id, status, created_at DESC);
