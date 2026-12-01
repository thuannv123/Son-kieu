-- Add SEO alt text for blog cover images.

ALTER TABLE posts
  ADD COLUMN IF NOT EXISTS cover_image_alt TEXT;
