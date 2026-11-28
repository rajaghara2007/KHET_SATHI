import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Sprout, Sparkles, Clock, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  // Active state matching rule: Exactly one active at a time, driven by current route.
  // Plot detail routes (/farms/:plotId) keep "My Farms" active.
  const isHomeActive = path === '/';
  const isFarmsActive = path === '/farms' || path.startsWith('/farms/');
  const isAskActive = path === '/ask';
  const isHistoryActive = path === '/history';
  const isProfileActive = path === '/profile';

  return (
    <nav
      aria-label="Bottom Navigation"
      className="absolute bottom-3 left-3 right-3 z-40 h-[68px] bg-card/95 backdrop-blur-md rounded-28 border border-[#E5EBE3] shadow-soft px-1 flex items-center justify-around select-none"
    >
      {/* 1. Home */}
      <NavLink
        to="/"
        className="flex flex-col items-center justify-center touch-target flex-1"
      >
        <div
          className={`flex flex-col items-center justify-center transition-all duration-150 ${
            isHomeActive
              ? 'bg-tint-success text-forest font-semibold px-3 py-1 rounded-pill'
              : 'text-muted hover:text-ink px-2 py-1'
          }`}
        >
          <Home size={20} strokeWidth={1.75} />
          <span className="text-[11px] font-semibold mt-0.5">Home</span>
        </div>
      </NavLink>

      {/* 2. My Farms (also active for plot detail routes /farms/:plotId) */}
      <NavLink
        to="/farms"
        className="flex flex-col items-center justify-center touch-target flex-1"
      >
        <div
          className={`flex flex-col items-center justify-center transition-all duration-150 ${
            isFarmsActive
              ? 'bg-tint-success text-forest font-semibold px-3 py-1 rounded-pill'
              : 'text-muted hover:text-ink px-2 py-1'
          }`}
        >
          <Sprout size={20} strokeWidth={1.75} />
          <span className="text-[11px] font-semibold mt-0.5">My Farms</span>
        </div>
      </NavLink>

      {/* 3. Ask AI (Raised 56px deep-forest circular FAB with Sparkles icon, label fully visible below, never clipped) */}
      <NavLink
        to="/ask"
        className="flex flex-col items-center justify-center touch-target flex-1 -mt-5 relative z-10"
      >
        <div
          className={`w-14 h-14 rounded-full bg-forest text-leaf flex items-center justify-center shadow-lg transition-all duration-200 ${
            isAskActive
              ? 'ring-4 ring-leaf/40 ring-offset-2 ring-offset-card scale-105 shadow-xl'
              : 'hover:scale-105 active:scale-95'
          }`}
        >
          <Sparkles size={24} strokeWidth={1.75} className="text-leaf" />
        </div>
        <span
          className={`text-[11px] font-bold mt-1 tracking-tight ${
            isAskActive ? 'text-forest font-extrabold' : 'text-muted'
          }`}
        >
          Ask AI
        </span>
      </NavLink>

      {/* 4. History */}
      <NavLink
        to="/history"
        className="flex flex-col items-center justify-center touch-target flex-1"
      >
        <div
          className={`flex flex-col items-center justify-center transition-all duration-150 ${
            isHistoryActive
              ? 'bg-tint-success text-forest font-semibold px-3 py-1 rounded-pill'
              : 'text-muted hover:text-ink px-2 py-1'
          }`}
        >
          <Clock size={20} strokeWidth={1.75} />
          <span className="text-[11px] font-semibold mt-0.5">History</span>
        </div>
      </NavLink>

      {/* 5. Profile */}
      <NavLink
        to="/profile"
        className="flex flex-col items-center justify-center touch-target flex-1"
      >
        <div
          className={`flex flex-col items-center justify-center transition-all duration-150 ${
            isProfileActive
              ? 'bg-tint-success text-forest font-semibold px-3 py-1 rounded-pill'
              : 'text-muted hover:text-ink px-2 py-1'
          }`}
        >
          <User size={20} strokeWidth={1.75} />
          <span className="text-[11px] font-semibold mt-0.5">Profile</span>
        </div>
      </NavLink>
    </nav>
  );
};
