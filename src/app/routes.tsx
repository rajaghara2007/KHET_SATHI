import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './Layout';
import { ProtectedRoute } from './ProtectedRoute';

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
        {/* Public Login & Showcase Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dev/components" element={<ComponentsDevPage />} />

        {/* Protected App Routes (Redirect to /login if unauthenticated) */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ask"
          element={
            <ProtectedRoute>
              <AskPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/scan"
          element={
            <ProtectedRoute>
              <ScanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/diagnosis"
          element={
            <ProtectedRoute>
              <DiagnosisPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/farms"
          element={
            <ProtectedRoute>
              <FarmsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/farms/:plotId"
          element={
            <ProtectedRoute>
              <PlotDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <HistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <ReportPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/experts"
          element={
            <ProtectedRoute>
              <ExpertsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};