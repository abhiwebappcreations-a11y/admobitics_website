-- ==============================================================
-- ADMOBITICS DIGITAL MEDIA PRIVATE LIMITED
-- Non-Destructive Schema Extension v2 (Run in Supabase SQL Editor)
-- Enables editable live stats, testimonials, and website content
-- while preserving 100% compatibility with the existing Admin App.
-- ==============================================================

-- 1. EDITABLE LIVE NETWORK STATISTICS
CREATE TABLE IF NOT EXISTS public.site_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    total_screens INTEGER NOT NULL DEFAULT 10,
    cities_covered INTEGER NOT NULL DEFAULT 1,
    monthly_passenger_reach INTEGER NOT NULL DEFAULT 0,
    active_mobility_partners INTEGER NOT NULL DEFAULT 10,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed initial honest verified values (only if table is empty)
INSERT INTO public.site_stats (total_screens, cities_covered, monthly_passenger_reach, active_mobility_partners)
SELECT 10, 1, 0, 10
WHERE NOT EXISTS (SELECT 1 FROM public.site_stats);

-- 2. GENUINE TESTIMONIALS (Hidden on site when empty)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quote TEXT NOT NULL,
    author TEXT NOT NULL,
    role TEXT NOT NULL,
    company TEXT NOT NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. EDITABLE WEBSITE CONTENT BLOCKS (Optional CMS layer)
CREATE TABLE IF NOT EXISTS public.site_content (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Public read access for live stats, published testimonials, and content
CREATE POLICY "Public can read site stats"
ON public.site_stats FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public can read published testimonials"
ON public.testimonials FOR SELECT
TO anon, authenticated
USING (is_published = true);

CREATE POLICY "Public can read site content"
ON public.site_content FOR SELECT
TO anon, authenticated
USING (true);

-- Authenticated admins can manage stats, testimonials, and content
CREATE POLICY "Admins can manage site stats"
ON public.site_stats FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Admins can manage testimonials"
ON public.testimonials FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Admins can manage site content"
ON public.site_content FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
