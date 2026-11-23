import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './Layout';

import { SplashScreen } from '../features/splash/SplashScreen';
import { OnboardingScreen } from '../features/onboarding/OnboardingScreen';
import { AuthScreen } from '../features/auth/AuthScreen';
import { LanguageScreen } from '../features/language/LanguageScreen';
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { CropSelectionScreen } from '../features/crop/CropSelectionScreen';
import { AskScreen } from '../features/ask/AskScreen';
import { CropScannerScreen } from '../features/scanner/CropScannerScreen';
import { FollowUpScreen } from '../features/follow-up/FollowUpScreen';
import { GuidanceScreen } from '../features/guidance/GuidanceScreen';
import { RecordsScreen } from '../features/records/RecordsScreen';
import { HistoryScreen } from '../features/history/HistoryScreen';
import { DamageReportScreen } from '../features/damage/DamageReportScreen';
import { ExpertScreen } from '../features/expert/ExpertScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Default route opens Dashboard (or redirects to /welcome if unauthenticated) */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/welcome" element={<AuthScreen />} />
        <Route path="/language" element={<LanguageScreen />} />
        <Route path="/dashboard" element={<DashboardScreen />} />
        <Route path="/crops" element={<CropSelectionScreen />} />
        <Route path="/ask" element={<AskScreen />} />
        <Route path="/scan" element={<CropScannerScreen />} />
        <Route path="/case/:id/follow-up" element={<FollowUpScreen />} />
        <Route path="/case/:id" element={<GuidanceScreen />} />
        <Route path="/records" element={<RecordsScreen />} />
        <Route path="/history" element={<HistoryScreen />} />
        <Route path="/damage" element={<DamageReportScreen />} />
        <Route path="/expert" element={<ExpertScreen />} />
        <Route path="/expert/:caseId" element={<ExpertScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};
