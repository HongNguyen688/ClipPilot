-- Create the videos table to store each generation run for a series
-- A single series (step_form_data) can have multiple videos over time
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  series_id uuid REFERENCES step_form_data(id) ON DELETE CASCADE,
  script text NOT NULL,
  image_prompts text[] NOT NULL,
  audio_url text,
  captions_url text,
  image_urls text[],
  status text DEFAULT 'completed',
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Index for faster lookups of videos by series
CREATE INDEX IF NOT EXISTS idx_videos_series_id ON videos(series_id);
