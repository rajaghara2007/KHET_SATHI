import React from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { Home, Sparkles, FolderArchive, FileSpreadsheet, Settings } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/dashboard', label: t('nav.home'), icon: Home },
    { to: '/ask', label: t('nav.ask'), icon: Sparkles, highlight: true },
    { to: '/records', label: t('nav.records'), icon: FolderArchive },
    { to: '/damage', label: t('nav.damage'), icon: FileSpreadsheet },
    { to: '/settings', label: t('nav.settings'), icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 max-w-[480px] mx-auto">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center touch-target transition-all duration-150 ${
                  isActive
                    ? 'text-emerald-700 font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`p-1 rounded-xl transition-all ${
                      item.highlight && !isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : item.highlight && isActive
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] mt-0.5 tracking-tight truncate max-w-[90%]">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
