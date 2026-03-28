-- Letter tracing progress (synced from mobile when online + authenticated)
CREATE TABLE IF NOT EXISTS public.progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  letter TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('classic', 'sound_first', 'finish_letter')),
  attempts INTEGER NOT NULL DEFAULT 0,
  correct_attempts INTEGER NOT NULL DEFAULT 0,
  last_score DOUBLE PRECISION NOT NULL DEFAULT 0,
  last_practiced_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  client_updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, letter, mode)
);

CREATE INDEX IF NOT EXISTS idx_progress_user ON public.progress (user_id);

ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;

-- Service role (backend) bypasses RLS; optional policies for direct client access can be added later.
