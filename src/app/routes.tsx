import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './Layout';

// Empty Route Placeholders matching prompt specification
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AskPage } from '../pages/AskPage';
import { ScanPage } from '../pages/ScanPage';
import { DiagnosisPage } from '../pages/DiagnosisPage';
import { FarmsPage } from '../pages/FarmsPage';
import { PlotDetailPage } from '../pages/PlotDetailPage';
import { HistoryPage } from '../pages/HistoryPage';
import { ReportPage } from '../pages/ReportPage';
import { ExpertsPage } from '../pages/ExpertsPage';
import { ProfilePage } from '../pages/ProfilePage';
import { ComponentsDevPage } from '../pages/ComponentsDevPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Foundation Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/ask" element={<AskPage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/diagnosis" element={<DiagnosisPage />} />
        <Route path="/farms" element={<FarmsPage />} />
        <Route path="/farms/:plotId" element={<PlotDetailPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* Component Showcase & Verification Route */}
        <Route path="/dev/components" element={<ComponentsDevPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};
