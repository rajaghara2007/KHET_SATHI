//KhetSathi: Master Architecture & Implementation Plan (Phase 0)

Role: Senior Software Architect, CTO, and Technical Mentor
Product: KhetSathi (AI-powered, multilingual agricultural assistant for Indian farmers)
Goal: Working, demonstrable mobile application packaged as an Android debug APK (.apk) within a 3–4 day buildathon deadline.
Workspace: Strictly inside c:\Users\WELCOME\Desktop\KHETSATHI\KHET_SATHI (cloned GitHub repository).

1. Project Overview & Complete Farmer Journey

KhetSathi is designed for rural farmers who may have basic Android smartphones, intermittent 2G/3G/4G connectivity, and varying digital literacy. The app is mobile-first, high-contrast, visually intuitive, and vernacular.

Core Farmer Flow
2. System Architecture
3. Repository & Directory Structure

All code is contained cleanly inside the existing KHET_SATHI/ repository:

KHET_SATHI/
├── .env.example                       # Documented environment variables
├── .gitignore                         # Node, build, android, and secrets ignores
├── package.json                       # Root scripts and dependencies
├── vite.config.ts                     # Vite + Tailwind + PWA plugin
├── tsconfig.json                      # Strict TypeScript configuration
├── capacitor.config.ts                # Capacitor configuration (com.khetsathi.app)
├── android/                           # Generated native Android project
│   └── app/build.gradle               # Gradle build configuration (API 34-36)
├── supabase/
│   ├── config.toml                    # Supabase project settings
│   ├── seed.sql                       # Initial 17 major Indian crops catalog
│   ├── migrations/                    # SQL migrations as single source of truth
│   │   ├── 20261121000001_core_schema.sql
│   │   └── 20261121000002_storage_and_security.sql
│   └── functions/
│       ├── _shared/                   # Shared CORS, Gemini client, Zod schemas
│       │   ├── cors.ts
│       │   ├── gemini.ts
│       │   └── schemas.ts
│       └── ask-khetsathi/             # Core AI reasoning Edge Function
│           └── index.ts
├── src/
│   ├── main.tsx                       # App entry point
│   ├── App.tsx                        # Root router & query client provider
│   ├── index.css                      # Tailwind CSS 4 theme and utility imports
│   ├── app/
│   │   ├── routes.tsx                 # React Router 7 route definitions
│   │   └── Layout.tsx                 # Mobile frame with TopBar and BottomNav
│   ├── components/                    # Reusable UI components
│   │   ├── Button.tsx                 # Accessible min-48px touch button
│   │   ├── Card.tsx                   # Agrarian soft card with elevation
│   │   ├── Modal.tsx                  # Dialog wrapper
│   │   ├── ImagePicker.tsx            # Camera / gallery with auto-compression
│   │   ├── StatusBadge.tsx            # Color-coded case & damage badges
│   │   └── LoadingSpinner.tsx         # Smooth loading state
│   ├── features/                      # Domain-specific feature modules
│   │   ├── auth/                      # Login, Register, Session store
│   │   ├── language/                  # Language selector (EN, HI, GU, MR)
│   │   ├── dashboard/                 # Farmer dashboard with quick actions
│   │   ├── crop/                      # Searchable crop grid with vernacular names
│   │   ├── ask/                       # Problem description + photo upload
│   │   ├── follow-up/                 # AI follow-up interactive question chips
│   │   ├── guidance/                  # Structured advice, observations, precautions
│   │   ├── records/                   # Farm records, plot info, case history
│   │   ├── damage/                    # Crop loss report form & PDF export (jsPDF)
│   │   ├── expert/                    # Escalation request & status viewer
│   │   └── settings/                  # Profile, language toggle, logout, account delete
│   ├── lib/
│   │   ├── supabase.ts                # Initialized Supabase client
│   │   ├── imageCompressor.ts         # Canvas-based 1280px compression + EXIF stripping
│   │   └── pdfGenerator.ts            # Client-side PDF generator for damage reports
│   ├── i18n/                          # Multi-language translations
│   │   ├── index.ts                   # i18next configuration
│   │   ├── en.json                    # English translations
│   │   ├── hi.json                    # Hindi (हिन्दी) translations
│   │   ├── gu.json                    # Gujarati (ગુજરાતી) translations
│   │   └── mr.json                    # Marathi (मराठी) translations
│   └── types/                         # TypeScript interfaces and DB schema types
│       ├── database.ts                # Generated Supabase types
│       └── ai.ts                      # Gemini structured request/response types
└── README.md                          # Comprehensive guide for running, building APK, and testing
4. Database Design (Supabase PostgreSQL + RLS)

To satisfy the buildathon deadline without over-engineering, we implement the 7 core tables specified for the MVP. Every table storing farmer data enforces strict Row Level Security (RLS) using user_id = auth.uid().

Table Specifications

profiles:

id uuid primary key references auth.users(id) on delete cascade
display_name text
preferred_language text default 'en' (en, hi, gu, mr)
state text, district text, village text
created_at timestamptz default now()
RLS: Users can select, insert, and update only their own profile (id = auth.uid()).

crops (Reference data):

id uuid primary key default gen_random_uuid()
slug text unique not null (e.g. cotton, groundnut, wheat)
names jsonb not null ({"en":"Cotton","hi":"कपास","gu":"કપાસ","mr":"कापूस"})
icon text (icon name or SVG asset key)
RLS: Readable by all authenticated users; writable only by service role.

farms:

id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) on delete cascade not null
name text not null
area_acres numeric(6,2)
location text (village/district)
created_at timestamptz default now()
RLS: user_id = auth.uid() for all CRUD operations.

cases:

id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) on delete cascade not null
crop_id uuid references crops(id) not null
title text not null
language text not null default 'en'
status text not null default 'needs_more_info' (needs_more_info, answered, escalated, closed)
created_at timestamptz default now()
updated_at timestamptz default now()
RLS: user_id = auth.uid() for all CRUD operations.

case_messages:

id uuid primary key default gen_random_uuid()
case_id uuid references cases(id) on delete cascade not null
role text not null (farmer, assistant)
message text not null
photo_paths text[] default '{}'
structured_data jsonb (the validated Gemini JSON output)
created_at timestamptz default now()
RLS: Access allowed only if the parent case belongs to the authenticated user.

damage_reports:

id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) on delete cascade not null
crop_id uuid references crops(id) not null
damage_type text not null (pest, disease, flood, drought, hail, unseasonal_rain, other)
event_date date not null
affected_area_acres numeric(6,2) not null
estimated_loss_inr numeric(10,2)
description text
photo_paths text[] default '{}'
created_at timestamptz default now()
RLS: user_id = auth.uid() for all CRUD operations.

expert_requests:

id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) on delete cascade not null
case_id uuid references cases(id) on delete cascade not null
farmer_note text
status text not null default 'pending' (pending, in_review, answered)
expert_response text
created_at timestamptz default now()
RLS: User can insert and view their requests; updates reserved for service role / agronomist.
Storage Buckets & Policies
crop-photos: Private bucket. Size limit: 5 MB. Allowed MIME types: image/jpeg, image/png, image/webp.
Policy: auth.uid()::text = (storage.foldername(name))[1] (Users can only upload and read files in their own folder).
damage-evidence: Private bucket. Same size and ownership restrictions.
5. Gemini AI Architecture & Agricultural Safety

All AI reasoning happens exclusively inside the Supabase Edge Function ask-khetsathi. The frontend never sees or stores the GEMINI_API_KEY.

Interaction Flow
Farmer selects a crop, types the problem, and takes/attaches up to 3 photos.
The frontend compresses the photos (client-side Canvas down to max 1280px JPEG, ~200-400 KB) and uploads them to Supabase Storage in the user's folder (user_id/crop-photos/...).
The frontend invokes Edge Function ask-khetsathi passing { case_id, crop_name, language, question, photo_paths, answers }.
The Edge Function:
Validates user JWT.
Downloads/reads signed URLs for the photos and constructs multimodal parts for Gemini.
Injects the agricultural system prompt and safety rules.
Calls gemini-2.5-flash with JSON mode (response_mime_type: "application/json").
Validates the response with Zod.
Saves the exchange into case_messages and updates cases.status.
Returns typed JSON to the client.
Zod Response Schema
typescript
export const AiGuidanceResponseSchema = z.object({
  status: z.enum(["needs_more_info", "answered"]),
  language: z.enum(["en", "hi", "gu", "mr"]),
  summary: z.string(),
  observations: z.array(z.string()),
  possible_causes: z.array(
    z.object({
      cause: z.string(),
      confidence: z.enum(["low", "medium", "high"]),
      reasoning: z.string(),
    })
  ),
  follow_up_questions: z.array(z.string()).default([]),
  next_steps: z.array(z.string()),
  precautions: z.array(z.string()).default([]),
  sources: z.array(
    z.object({
      title: z.string(),
      url: z.string().nullable().optional(),
    })
  ).default([]),
  needs_expert: z.boolean().default(false),
  disclaimer: z.string().default(
    "This is AI-assisted guidance based on provided observations and photos, not an official diagnosis. For chemical applications, consult your local Krishi Vigyan Kendra (KVK) or agricultural officer."
  ),
});
Strict Agricultural Safety Rules in AI System Prompt
Never state that an issue is definitively diagnosed; always use "Possible cause based on visible symptoms".
Never invent pesticide dosages or chemical recipes. If chemicals are mentioned generically, mandate safety gear (gloves, mask) and require consulting the local KVK or label instructions.
If symptoms are vague (e.g., "leaves are yellow"), output status: "needs_more_info" with 1 to 3 targeted follow-up questions (stage of crop, watering frequency, underside of leaf symptoms).
Always generate the response in the farmer's chosen language using simple, non-academic terminology.
6. Android Packaging & APK Generation Strategy

The user needs a working debug APK to demonstrate on an Android phone.

Technical Path
Capacitor Configuration:
appId: com.khetsathi.app
appName: KhetSathi
webDir: dist
Capacitor Plugins:
@capacitor/core, @capacitor/cli, @capacitor/android
@capacitor/camera: Uses native Android camera intent and photo picker with graceful permissions handling.
@capacitor/filesystem & @capacitor/share: For exporting and sharing the crop damage PDF report.
Environment Prerequisites Check:
Machine has Java JDK 25 (C:\Program Files\Eclipse Adoptium\jdk-25.0.3...).
Android SDK is not currently in the default path.
How We Will Deliver the Working APK:
Step 1: Build the production React web bundle (pnpm run build -> dist/).
Step 2: Initialize and sync Capacitor (npx cap add android, npx cap sync android).
Step 3: Configure Android permissions in AndroidManifest.xml (Camera, Internet, Network State).
Step 4:
Option A (Automated CLI): Use the Android command-line tools / Gradle wrapper (gradlew.bat assembleDebug) once Android SDK is linked.
Option B (Zero-friction Android Studio): Open the generated android/ folder in Android Studio with one click (npx cap open android), where clicking "Build APK" produces app-debug.apk immediately without manual command-line SDK troubleshooting.
Step 5: Transfer app-debug.apk to an Android phone via USB or Google Drive, enable "Install unknown apps", and run KhetSathi natively.
7. Phased Execution Roadmap

We will work systematically phase by phase:

Phase	Objective	Deliverables
Phase 0 (Current)	Architecture & Planning	Implementation plan artifact, folder layout, DB design, APK path, beginner roadmap.
Phase 1	Project Setup & Mobile UI	React 19 + TypeScript + Vite + Tailwind CSS 4, React Router 7, i18n setup (EN, HI, GU, MR), responsive mobile frame, 11 primary screen views with navigation.
Phase 2	Supabase Integration	SQL migrations (profiles, crops, farms, cases, case_messages, damage_reports, expert_requests), RLS security, storage buckets, seed 17 crops, Supabase client connection & Auth.
Phase 3	Gemini AI Edge Function	ask-khetsathi Supabase Edge Function, Gemini 2.5 Flash client, Zod schema validation, text & image prompt pipeline, follow-up loop, safety guardrails.
Phase 4	Core Features & Records	Farm records screen, saved cases viewer, crop damage report form, client-side PDF export (jspdf), expert assistance request flow.
Phase 5	Android Packaging & APK Build	Capacitor Android project generation, camera permissions, mobile asset configuration, Gradle build, generating and verifying app-debug.apk.
Phase 6	Testing, Polish & Documentation	End-to-end verification of the farmer journey, error handling, final README with beginner-friendly run & install instructions.
8. Risk Management & Fallback Strategies
Potential Risk	Impact	Mitigating Strategy / Fallback
SMS OTP complexity	Could stall development during buildathon	Use Supabase Email/Password authentication for the MVP demo, with one-click demo login buttons for instant testing.
Android SDK missing locally	Prevents CLI gradlew execution	Capacitor creates standard Gradle Android project. The user can open it in Android Studio (npx cap open android) or we configure ANDROID_HOME to build via CLI.
Gemini API Key missing during local test	Edge Function cannot reach Gemini	Edge Function includes a clear validation error advising where to set GEMINI_API_KEY in Supabase secrets, plus a mock fallback mode for offline UI review if needed.
Unstable Internet on farmer device	Network timeouts during photo upload	Canvas auto-compresses photos down to ~200 KB before upload; optimistic UI and clear retry buttons on network failure.
Complex vector DB delay	Consumes limited buildathon time	Per user instruction, MVP focuses on robust Gemini multimodal reasoning with curated knowledge citations; vector RAG deferred to post-MVP.


-- worklflows and diagrams 
