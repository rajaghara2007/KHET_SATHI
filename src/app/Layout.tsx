import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { LanguageSelectorModal } from '../components/LanguageSelectorModal';

export const Layout: React.FC = () => {
  const location = useLocation();
  const hideBottomNav =
    location.pathname === '/welcome' ||
    location.pathname === '/language' ||
    location.pathname === '/splash' ||
    location.pathname === '/onboarding';

  return (
    <div className="mobile-container">
      <Header />
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Outlet />
      </main>
      {!hideBottomNav && <BottomNav />}
      <LanguageSelectorModal />
    </div>
  );
};
