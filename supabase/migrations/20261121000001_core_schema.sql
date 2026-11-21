-- ============================================================================
-- KHETSATHI: Core Database Schema Migration
-- Tables: profiles, crops, farms, cases, case_messages, damage_reports, expert_requests
-- Strict Row Level Security (RLS) on all user tables
-- ============================================================================

-- 1. PROFILES TABLE (Farmer Profile linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'gu', 'mr')),
    phone TEXT,
    state TEXT DEFAULT 'Gujarat',
    district TEXT DEFAULT 'Rajkot',
    village TEXT DEFAULT 'Gondal',
    onboarded BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);


-- 2. CROPS TABLE (Reference Catalog)
CREATE TABLE IF NOT EXISTS public.crops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    names JSONB NOT NULL, -- {"en": "Cotton", "hi": "कपास", "gu": "કપાસ", "mr": "कापूस"}
    icon TEXT NOT NULL DEFAULT 'Sprout',
    category TEXT NOT NULL CHECK (category IN ('cereal', 'pulse', 'oilseed', 'commercial', 'vegetable', 'fruit')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.crops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Crops are viewable by all authenticated and anon users"
    ON public.crops FOR SELECT
    USING (true);


-- 3. FARMS TABLE (Plots owned by farmers)
CREATE TABLE IF NOT EXISTS public.farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    area_acres NUMERIC(6,2) NOT NULL DEFAULT 1.0,
    location TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_farms_user_id ON public.farms(user_id, created_at DESC);
ALTER TABLE public.farms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own farms"
    ON public.farms FOR ALL
    USING (auth.uid() = user_id);


-- 4. CASES TABLE (Crop problem inquiries)
CREATE TABLE IF NOT EXISTS public.cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    crop_id UUID NOT NULL REFERENCES public.crops(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'gu', 'mr')),
    status TEXT NOT NULL DEFAULT 'needs_more_info' CHECK (status IN ('needs_more_info', 'answered', 'escalated', 'closed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cases_user_id ON public.cases(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cases_crop_id ON public.cases(crop_id);
ALTER TABLE public.cases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own cases"
    ON public.cases FOR ALL
    USING (auth.uid() = user_id);


-- 5. CASE_MESSAGES TABLE (Conversation history farmer + AI assistant)
CREATE TABLE IF NOT EXISTS public.case_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id UUID NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('farmer', 'assistant')),
    message TEXT NOT NULL,
    photo_paths TEXT[] DEFAULT '{}',
    structured_data JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_case_messages_case_id ON public.case_messages(case_id, created_at ASC);
ALTER TABLE public.case_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view and insert messages for their own cases"
    ON public.case_messages FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.cases c
            WHERE c.id = case_messages.case_id AND c.user_id = auth.uid()
        )
    );


-- 6. DAMAGE_REPORTS TABLE (Farmer crop-loss assessment & claim records)
CREATE TABLE IF NOT EXISTS public.damage_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    crop_id UUID NOT NULL REFERENCES public.crops(id) ON DELETE RESTRICT,
    damage_type TEXT NOT NULL CHECK (damage_type IN ('pest', 'disease', 'flood', 'drought', 'hail', 'unseasonal_rain', 'other')),
    event_date DATE NOT NULL,
    affected_area_acres NUMERIC(6,2) NOT NULL,
    estimated_loss_inr NUMERIC(12,2) NOT NULL,
    description TEXT NOT NULL,
    photo_paths TEXT[] DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'final' CHECK (status IN ('draft', 'final')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_damage_reports_user_id ON public.damage_reports(user_id, created_at DESC);
ALTER TABLE public.damage_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own damage reports"
    ON public.damage_reports FOR ALL
    USING (auth.uid() = user_id);


-- 7. EXPERT_REQUESTS TABLE (Escalated case reviews for Agronomists & KVKs)
CREATE TABLE IF NOT EXISTS public.expert_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    case_id UUID NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
    farmer_note TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'answered')),
    expert_response TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_expert_requests_user_id ON public.expert_requests(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_expert_requests_case_id ON public.expert_requests(case_id);
ALTER TABLE public.expert_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view and submit their own expert requests"
    ON public.expert_requests FOR ALL
    USING (auth.uid() = user_id);
