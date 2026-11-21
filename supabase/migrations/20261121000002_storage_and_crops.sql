-- ============================================================================
-- KHETSATHI: Storage Buckets & Reference Crops Seeding
-- Storage: crop-photos and damage-evidence (Private with RLS)
-- Seed: 17 Major Indian Crops Catalog
-- ============================================================================

-- 1. STORAGE BUCKETS CONFIGURATION
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
    ('crop-photos', 'crop-photos', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('damage-evidence', 'damage-evidence', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

-- Storage Policies for 'crop-photos'
CREATE POLICY "Allow authenticated users to read their own crop photos"
    ON storage.objects FOR SELECT
    TO authenticated
    USING (bucket_id = 'crop-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Allow authenticated users to upload their own crop photos"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'crop-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Allow authenticated users to delete their own crop photos"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'crop-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Storage Policies for 'damage-evidence'
CREATE POLICY "Allow authenticated users to read their own damage evidence"
    ON storage.objects FOR SELECT
    TO authenticated
    USING (bucket_id = 'damage-evidence' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Allow authenticated users to upload their own damage evidence"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'damage-evidence' AND (storage.foldername(name))[1] = auth.uid()::text);


-- 2. SEED 17 MAJOR INDIAN CROPS
INSERT INTO public.crops (id, slug, names, icon, category) VALUES
    ('00000000-0000-0000-0000-000000000001', 'cotton', '{"en": "Cotton", "hi": "कपास", "gu": "કપાસ", "mr": "कापूस"}', 'Cloud', 'commercial'),
    ('00000000-0000-0000-0000-000000000002', 'groundnut', '{"en": "Groundnut", "hi": "मूंगफली", "gu": "મગફળી", "mr": "भुईमूગ"}', 'Nut', 'oilseed'),
    ('00000000-0000-0000-0000-000000000003', 'wheat', '{"en": "Wheat", "hi": "गेहूं", "gu": "ઘઉં", "mr": "गहू"}', 'Wheat', 'cereal'),
    ('00000000-0000-0000-0000-000000000004', 'rice', '{"en": "Rice / Paddy", "hi": "धान / चावल", "gu": "ડાંગર / ચોખા", "mr": "भात / तांदूळ"}', 'Sprout', 'cereal'),
    ('00000000-0000-0000-0000-000000000005', 'bajra', '{"en": "Bajra (Pearl Millet)", "hi": "बाजरा", "gu": "બાજરી", "mr": "बाजरी"}', 'Sparkles', 'cereal'),
    ('00000000-0000-0000-0000-000000000006', 'maize', '{"en": "Maize (Corn)", "hi": "मक्का", "gu": "મકાઈ", "mr": "मका"}', 'Sun', 'cereal'),
    ('00000000-0000-0000-0000-000000000007', 'soybean', '{"en": "Soybean", "hi": "सोयाबीन", "gu": "સોયાબીન", "mr": "सोयाबीन"}', 'Leaf', 'oilseed'),
    ('00000000-0000-0000-0000-000000000008', 'sugarcane', '{"en": "Sugarcane", "hi": "गन्ना", "gu": "શેરડી", "mr": "ऊस"}', 'Trees', 'commercial'),
    ('00000000-0000-0000-0000-000000000009', 'tomato', '{"en": "Tomato", "hi": "टमाटर", "gu": "ટામેટા", "mr": "टोमॅटो"}', 'Apple', 'vegetable'),
    ('00000000-0000-0000-0000-000000000010', 'onion', '{"en": "Onion", "hi": "प्याज", "gu": "ડુંગળી", "mr": "कांदा"}', 'CircleDot', 'vegetable'),
    ('00000000-0000-0000-0000-000000000011', 'potato', '{"en": "Potato", "hi": "आलू", "gu": "બટાકા", "mr": "बटाटा"}', 'Layers', 'vegetable'),
    ('00000000-0000-0000-0000-000000000012', 'chilli', '{"en": "Chilli", "hi": "मिर्च", "gu": "મરચાં", "mr": "मिरची"}', 'Flame', 'vegetable'),
    ('00000000-0000-0000-0000-000000000013', 'mustard', '{"en": "Mustard", "hi": "सरसों", "gu": "રાઈ / સરસવ", "mr": "मोहरी"}', 'Flower', 'oilseed'),
    ('00000000-0000-0000-0000-000000000014', 'gram', '{"en": "Gram (Chickpea)", "hi": "चना", "gu": "ચણા", "mr": "हरभरा / चणा"}', 'Circle', 'pulse'),
    ('00000000-0000-0000-0000-000000000015', 'pigeonpea', '{"en": "Pigeon Pea (Arhar/Tur)", "hi": "अरहर / तूर", "gu": "તુવેર", "mr": "तूर"}', 'Boxes', 'pulse'),
    ('00000000-0000-0000-0000-000000000016', 'banana', '{"en": "Banana", "hi": "केला", "gu": "કેળા", "mr": "કેળી"}', 'Moon', 'fruit'),
    ('00000000-0000-0000-0000-000000000017', 'mango', '{"en": "Mango", "hi": "आम", "gu": "કેરી", "mr": "आंबा"}', 'ShieldAlert', 'fruit')
ON CONFLICT (slug) DO UPDATE SET
    names = EXCLUDED.names,
    icon = EXCLUDED.icon,
    category = EXCLUDED.category;
