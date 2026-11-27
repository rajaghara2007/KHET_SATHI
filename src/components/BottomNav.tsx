import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Sprout, Sparkles, Clock, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EAE4] max-w-[430px] mx-auto shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {/* 1. Home */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center touch-target transition-all duration-150 ${
              isActive
                ? 'text-[#1B5E3B] font-extrabold'
                : 'text-[#68736C] hover:text-[#1C2520]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <Home className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1B5E3B]" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight font-medium">Home</span>
            </>
          )}
        </NavLink>

        {/* 2. My Farms */}
        <NavLink
          to="/records"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center touch-target transition-all duration-150 ${
              isActive
                ? 'text-[#1B5E3B] font-extrabold'
                : 'text-[#68736C] hover:text-[#1C2520]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <Sprout className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1B5E3B]" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight font-medium">My Farms</span>
            </>
          )}
        </NavLink>

        {/* 3. Central Prominent Ask AI */}
        <NavLink
          to="/ask"
          className="flex flex-col items-center justify-center touch-target group -mt-5"
        >
          {({ isActive }) => (
            <>
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-md ${
                  isActive
                    ? 'bg-[#072C1A] text-[#A3C76D] ring-4 ring-[#EBF3EE] scale-105'
                    : 'bg-[#0D472B] text-white hover:bg-[#072C1A] ring-4 ring-white shadow-[#0D472B]/30'
                }`}
              >
                <Sparkles className="w-5 h-5 text-[#A3C76D] stroke-[2.2]" />
              </div>
              <span
                className={`text-[10px] mt-1 tracking-tight font-extrabold ${
                  isActive ? 'text-[#0D472B]' : 'text-[#68736C]'
                }`}
              >
                Ask AI
              </span>
            </>
          )}
        </NavLink>

        {/* 4. History */}
        <NavLink
          to="/history"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center touch-target transition-all duration-150 ${
              isActive
                ? 'text-[#1B5E3B] font-extrabold'
                : 'text-[#68736C] hover:text-[#1C2520]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <Clock className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1B5E3B]" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight font-medium">History</span>
            </>
          )}
        </NavLink>

        {/* 5. Profile */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center touch-target transition-all duration-150 ${
              isActive
                ? 'text-[#1B5E3B] font-extrabold'
                : 'text-[#68736C] hover:text-[#1C2520]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <User className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1B5E3B]" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight font-medium">Profile</span>
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
};
