import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { LanguageSelectorModal } from '../components/LanguageSelectorModal';

export const Layout: React.FC = () => {
  const location = useLocation();
  const isSplash = location.pathname === '/' || location.pathname === '/splash';
  const isDashboard = location.pathname === '/dashboard';
  const isHistory = location.pathname === '/history';
  const hideHeader = isSplash || isDashboard || isHistory;
  const hideBottomNav =
    isSplash ||
    location.pathname === '/welcome' ||
    location.pathname === '/language' ||
    location.pathname === '/onboarding';

  return (
    <div className="mobile-container">
      {!hideHeader && <Header />}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Outlet />
      </main>
      {!hideBottomNav && <BottomNav />}
      <LanguageSelectorModal />
    </div>
  );
};
