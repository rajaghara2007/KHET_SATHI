import React from 'react';
import { useLocation } from 'react-router-dom';
import { StatusBar } from './StatusBar';
import { BottomNav } from '../BottomNav';

interface PhoneShellProps {
  children: React.ReactNode;
}

export const PhoneShell: React.FC<PhoneShellProps> = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;

  // Determine if BottomNav should be hidden
  // Rule: Scan (/scan), Diagnosis (/diagnosis), Report (/report), Experts (/experts),
  // Plot Detail (/farms/:plotId) and Login (/login) hide BottomNav
  const isPlotDetail = path.startsWith('/farms/') && path !== '/farms';
  const isChat = path === '/ask';
  const isFixedLayout = path === '/ask' || path === '/report';
  const hideBottomNav =
    path === '/login' ||
    path === '/scan' ||
    path === '/report' ||
    isPlotDetail;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#EAF0E8] via-[#F4F7F1] to-[#E2EAE0] flex items-center justify-center sm:p-6 sm:py-10">
      {/* 390x844 Desktop Mockup Frame / Full Screen on Mobile */}
      <div
        style={{ transform: 'translate3d(0, 0, 0)', contain: 'paint' }}
        className="phone-frame-containment relative w-full sm:w-[390px] h-[100dvh] sm:h-[844px] bg-bg flex flex-col overflow-hidden sm:rounded-[44px] sm:border-[10px] sm:border-black sm:shadow-2xl sm:ring-1 sm:ring-black/10"
      >
        {/* Status Bar */}
        <StatusBar />

        {/* Scrollable Content View */}
        <main
          className={`flex-1 overflow-x-hidden no-scrollbar flex flex-col ${
            isFixedLayout ? 'overflow-hidden pb-0 min-h-0' : hideBottomNav ? 'overflow-y-auto pb-6' : 'overflow-y-auto pb-28'
          }`}
        >
          {children}
        </main>

        {/* Floating Bottom Navigation Bar */}
        {!hideBottomNav && <BottomNav />}
      </div>
    </div>
  );
};
