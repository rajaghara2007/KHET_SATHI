# KhetSathi: Comprehensive Repository Audit & Implementation Roadmap

> **Audit Date**: 2026-11-21  
> **Repository**: [KHET_SATHI](https://github.com/rajaghara2007/KHET_SATHI)  
> **Audited by**: Antigravity Technical Architect

---

## 1. Feature Status & Gap Analysis

| Feature | Status | Existing Files | Missing Work / Required Changes |
| :--- | :--- | :--- | :--- |
| **UI and Navigation** | **Complete** (Responsive) | `src/app/Layout.tsx`, `src/app/routes.tsx`, `src/components/*` | Connect all forms to live backend data; maintain existing mobile-first 390×844 layout. |
| **Language Selection** | **Complete** | `src/features/language/LanguageScreen.tsx`, `src/i18n/*`, `src/components/LanguageSelectorModal.tsx` | Sync selected language to user profile in Supabase upon authentication. |
| **Authentication** | **Partial** (Mocked) | `src/features/auth/AuthScreen.tsx`, `src/lib/store.ts` | Wire real Supabase Auth (`signUp`, `signInWithPassword`, `signOut`, `onAuthStateChange`). Retain 1-Click Demo Login as fallback. |
| **Supabase Connection** | **Partial** | `src/lib/supabase.ts`, `.env.example` | Connect to live Supabase project; provide sample credentials and automatic offline/mock fallback if credentials are unset. |
| **Database & Migrations** | **Missing** | *None* | Create `supabase/migrations/` with SQL migrations for 7 tables (`profiles`, `crops`, `farms`, `cases`, `case_messages`, `damage_reports`, `expert_requests`), RLS policies, and seed data. |
| **Crop Catalogue** | **Partial** (Static) | `src/lib/cropCatalog.ts`, `src/features/crop/CropSelectionScreen.tsx` | Add dynamic database fetch with fallback to static catalog for offline/immediate use. |
| **Farm Records** | **Partial** (Mocked) | `src/features/records/RecordsScreen.tsx` | Wire live CRUD operations to Supabase `farms` and `cases` tables. |
| **Crop Problem Submission** | **Partial** (Mocked) | `src/features/ask/AskScreen.tsx`, `src/features/follow-up/FollowUpScreen.tsx` | Connect form to Supabase Storage (`crop-photos`) and invoke real `ask-khetsathi` Edge Function. |
| **Image Upload** | **Complete** (Client) | `src/lib/imageCompressor.ts` | Upload compressed JPEG to Supabase Storage bucket (`crop-photos`) with private user paths. |
| **Gemini AI Integration** | **Partial** | `src/lib/schemas.ts`, `src/features/guidance/GuidanceScreen.tsx` | Create Supabase Edge Function `ask-khetsathi` with Gemini 2.5 Flash multimodal vision & prompt safety rules. |
| **Case History** | **Partial** (Mocked) | `src/features/records/RecordsScreen.tsx` | Query past cases and messages from Supabase `cases` and `case_messages` tables. |
| **Damage Reporting** | **Partial** (Mocked) | `src/features/damage/DamageReportScreen.tsx` | Save loss reports to Supabase `damage_reports` table and upload evidence photos. |
| **Expert Requests** | **Partial** (Mocked) | `src/features/expert/ExpertScreen.tsx` | Save escalation records to Supabase `expert_requests` table with status tracking. |
| **PDF Generation** | **Complete** | `src/lib/pdfGenerator.ts` | Tested client-side jsPDF generating formatted A4 crop loss reports. |
| **Android APK** | **Partial** (Configured) | `capacitor.config.ts`, `package.json` | Run `npx cap add android` to generate `android/` project; configure camera permissions and build debug APK. |
| **Testing** | **Complete** (Unit) | `src/__tests__/*` | 8/8 tests passing (crops, i18n, Zod schemas). Add integration checks for services. |

---

## 2. Code Quality & Integrity Findings

1. **TypeScript & Bundling**:
   - `tsc -b && vite build` passes with zero errors.
   - PWA precache bundle generated successfully (1,210 KB).
2. **Missing Backend Architecture**:
   - No `supabase/` folder exists in the project repository yet. We must create:
     - `supabase/migrations/20261121000001_core_schema.sql` (Tables + RLS)
     - `supabase/migrations/20261121000002_storage_and_crops.sql` (Storage Buckets + Seed Data)
     - `supabase/functions/ask-khetsathi/index.ts` (Gemini API Integration)
3. **Android Project Generation**:
   - `@capacitor/core` and `@capacitor/android` are installed, but the native `android/` directory has not been created yet via `npx cap add android`.
4. **Resilience Strategy**:
   - The UI must seamlessly function both in **Connected Mode** (when Supabase & Gemini keys are configured) and in **Offline/Demo Mode** (so judges and developers can test all 11 screens without blocked logins or failed network calls).

---

## 3. Step-by-Step Implementation Strategy

- **Phase 1 (Stabilization)**: Enhance UI screens with real form handling, loading skeletons, error banners, and Supabase service integration hooks.
- **Phase 2 (Database & Security)**: Add `supabase/` migrations, RLS policies, storage bucket policies, and crop seed catalog.
- **Phase 3 (Workflows)**: Connect Auth, Farm records, Damage reports, and Case history to Supabase client services with offline-first caching.
- **Phase 4 (Gemini Edge Function)**: Implement `supabase/functions/ask-khetsathi` using Gemini 2.5 Flash, structured JSON, and agricultural safety prompts.
- **Phase 5 (Android Packaging)**: Initialize Capacitor Android platform (`android/`), add camera/storage permissions in `AndroidManifest.xml`, and build the debug APK.
- **Phase 6 (Hardening & Documentation)**: Run full test suite, verify farmer journeys, update README with beginner-friendly instructions.
