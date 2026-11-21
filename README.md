# 🌾 KhetSathi (खेती साथी / ખેત સાથી / शेतकरी साथी)

> **AI-Powered, Multilingual Agricultural Intelligence Platform for Indian Farmers**  
> Built with **React 19, TypeScript, Vite, Tailwind CSS 4, Capacitor, Supabase, and Google Gemini API**.

---

## 📱 Product Overview

KhetSathi is an accessible, mobile-first agricultural assistant tailored for Indian farmers across diverse states, crops, and climates. Farmers with mid-range Android smartphones and weak network connectivity can:

1. **Select their native language**: Supports **English**, **हिन्दी (Hindi)**, **ગુજરાતી (Gujarati)**, and **मराठी (Marathi)** with instant runtime switching and native script rendering.
2. **Select any major Indian crop**: Searchable catalog of 17 staple Indian crops (Cotton, Wheat, Rice, Groundnut, Soybean, Sugarcane, Tomato, Potato, Onion, Chilli, Mustard, Gram, Pigeon Pea, Bajra, Maize, Banana, Mango).
3. **Submit crop problems via photo & text**: Auto-compresses camera/gallery photos (max 1280px JPEG) and strips GPS/EXIF data for privacy and fast uploads over 2G/3G networks.
4. **Interactive AI follow-up loop**: When symptoms are preliminary, KhetSathi prompts 1 to 3 targeted follow-up questions to pinpoint crop stage, symptom spread, and onset duration.
5. **Structured, safety-guarded AI guidance**: Generates observation summaries, photo findings, possible causes with confidence meters, prioritized next steps, safety precautions, research citations (ICAR/KVK), and **Audio Read-Aloud (Text-to-Speech)**.
6. **Farm & plot records**: Maintain plots, crop histories, and past case advisories.
7. **Crop loss documentation & PDF generation**: Record damage from pests, unseasonal rain, floods, or drought, and download an official formatted A4 PDF evidence report.
8. **Krishi expert escalation**: Directly escalate severe infestations to local Krishi Vigyan Kendra (KVK) agronomists.

---

## 🛠️ Architecture & Tech Stack

```
KHET_SATHI/
├── src/
│   ├── app/                 # Layout, header, bottom navigation & router
│   ├── components/          # 48px+ touch buttons, agrarian cards, language modal
│   ├── features/            # 11 production screens
│   │   ├── auth/            # Sign in, sign up, 1-Click Demo Login
│   │   ├── language/        # Fullscreen visual language selection
│   │   ├── dashboard/       # Quick action cards, crop focus, recent cases
│   │   ├── crop/            # 17-crop searchable catalog with categories
│   │   ├── ask/             # Photo upload (up to 3) + symptom chips + text
│   │   ├── follow-up/       # Interactive single-tap question chips
│   │   ├── guidance/        # Structured advisory + confidence pills + TTS audio
│   │   ├── records/         # Plot management + past case history
│   │   ├── damage/          # Loss assessment + client-side PDF export (jsPDF)
│   │   ├── expert/          # KVK agronomist escalation & status tracking
│   │   └── settings/        # Profile, language toggle, privacy, account delete
│   ├── i18n/                # Complete EN, HI, GU, MR translation dictionaries
│   ├── lib/                 # Supabase client, image compressor, PDF generator, Zod schemas
│   ├── services/            # Supabase service layer (auth, farms, cases, damage, expert, AI)
│   └── types/               # TypeScript database & domain interfaces
├── supabase/
│   ├── config.toml          # Supabase local & edge config
│   ├── migrations/          # Single source of truth for Postgres & RLS
│   │   ├── 20261121000001_core_schema.sql
│   │   └── 20261121000002_storage_and_crops.sql
│   ├── functions/
│   │   └── ask-khetsathi/   # Gemini 2.5 Flash multimodal Edge Function
│   └── seed.sql             # 17 Indian crops catalog seed
├── android/                 # Generated native Capacitor Android project (API 35)
├── capacitor.config.ts      # Capacitor configuration (com.khetsathi.app)
└── vite.config.ts           # Vite + Tailwind 4 + VitePWA
```

---

## 🚀 Quickstart Guide for Local Development

### 1. Prerequisites
- **Node.js**: v20 or v24
- **pnpm**: v10+ or v12+
- **Java JDK**: 17, 21, or 25 (Required for Android build)

### 2. Install Dependencies
```powershell
cd c:\Users\WELCOME\Desktop\KHETSATHI\KHET_SATHI
pnpm install
```

### 3. Run the Development Server
```powershell
pnpm run dev
```
Open **`http://localhost:3000`** in Chrome or Edge.

---

## ⚡ 1-Click Farmer Demo Mode

For buildathon demonstrations and offline presentations without configuring external SMS or Supabase credentials:
1. On the Welcome screen, tap **"⚡ 1-Click Farmer Demo Login"**.
2. Instantly logs in as **Ramesh Patel (किसान मित्र)** with pre-loaded Gujarat/Rajkot farm plots and advisory history.
3. Every screen (Ask AI, Follow-up, Guidance, Farm Records, Damage PDF, Expert Desk) operates with zero network blockers!

---

## 🗄️ Supabase Backend Deployment

### Environment Setup
Copy `.env.example` to `.env`:
```powershell
cp .env.example .env
```
Fill in your Supabase project credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Apply Database Migrations
In the Supabase SQL Editor or via Supabase CLI, run:
1. [`supabase/migrations/20261121000001_core_schema.sql`](file:///c:/Users/WELCOME/Desktop/KHETSATHI/KHET_SATHI/supabase/migrations/20261121000001_core_schema.sql)
   - Creates the 7 core tables: `profiles`, `crops`, `farms`, `cases`, `case_messages`, `damage_reports`, `expert_requests`.
   - Enables Row Level Security (RLS) ensuring each farmer can only access their own records (`auth.uid() = user_id`).
2. [`supabase/migrations/20261121000002_storage_and_crops.sql`](file:///c:/Users/WELCOME/Desktop/KHETSATHI/KHET_SATHI/supabase/migrations/20261121000002_storage_and_crops.sql)
   - Configures private storage buckets `crop-photos` and `damage-evidence`.
   - Seeds the 17 staple Indian crops.

---

## 🤖 Gemini AI Edge Function Configuration

The AI reasoning runs securely server-side inside Supabase Edge Function `ask-khetsathi`.

### Deploy Edge Function:
```bash
supabase functions deploy ask-khetsathi
supabase secrets set GEMINI_API_KEY=your_gemini_api_key
supabase secrets set GEMINI_MODEL=gemini-2.5-flash
```

---

## 📱 Building the Android APK (`app-debug.apk`)

KhetSathi is configured with Capacitor under Application ID **`com.khetsathi.app`**.

### Method 1: Build via Android Studio (Recommended & Easiest)
1. Build the production React bundle and sync with Android:
   ```powershell
   pnpm run build
   npx cap sync android
   ```
2. Open the project in Android Studio:
   ```powershell
   npx cap open android
   ```
3. In Android Studio:
   - Wait for Gradle sync to complete.
   - Click **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
   - Click the **locate** popup link to find **`app-debug.apk`**!

### Method 2: Command-Line Build
```powershell
cd android
.\gradlew.bat assembleDebug
```
The output debug APK will be created at:
`android/app/build/outputs/apk/debug/app-debug.apk`

### Installing on an Android Phone
1. Transfer `app-debug.apk` to your Android phone via USB cable or Google Drive.
2. Open the file on your phone and tap **Install**.
3. If prompted, toggle **"Allow from this source"** (Install Unknown Apps).
4. Launch **KhetSathi**!

---

## 🧪 Testing & Quality Assurance

Run the automated test suite:
```powershell
pnpm test
```
- `cropCatalog.test.ts`: Verifies catalog completeness across all 4 languages.
- `aiSchemas.test.ts`: Validates Zod response schemas and follow-up loops.
- `i18n.test.ts`: Tests translation dictionary integrity and native scripts.

Run production build check:
```powershell
pnpm run build
```

---

## 📄 License & Attribution
Developed for the **Buildathon 2026**. Agricultural safety guidelines aligned with **ICAR (Indian Council of Agricultural Research)** and **KVK (Krishi Vigyan Kendra)** protocols.
