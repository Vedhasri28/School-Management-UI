import React from 'react';
import { CreditCard, Home, Image, Menu, TrendingUp } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import {
  ParentAttendanceScreen,
  ParentDailyReportScreen,
  ParentHomeScreen,
  ParentLoginScreen,
  ParentPortfolioScreen,
  ParentProgressScreen,
} from './ParentCoreScreens';
import {
  ParentConferencesScreen,
  ParentEventsScreen,
  ParentFeesScreen,
  ParentGalleryScreen,
  ParentMoreMenuScreen,
  ParentNoticesScreen,
  ParentProfileSettingsScreen,
  ParentReferralScreen,
} from './ParentMoreScreens';

export const ParentApp: React.FC = () => {
  const { parentLoggedIn, parentScreen, setParentScreen, language } = useApp();
  const t = useT(language);

  const showLogin = !parentLoggedIn || parentScreen === 'login';

  const renderScreen = () => {
    if (showLogin) return <ParentLoginScreen />;
    switch (parentScreen) {
      case 'home':
        return <ParentHomeScreen />;
      case 'attendance':
        return <ParentAttendanceScreen />;
      case 'daily-report':
        return <ParentDailyReportScreen />;
      case 'progress':
        return <ParentProgressScreen />;
      case 'portfolio':
        return <ParentPortfolioScreen />;
      case 'fees':
        return <ParentFeesScreen />;
      case 'gallery':
        return <ParentGalleryScreen />;
      case 'notices':
        return <ParentNoticesScreen />;
      case 'events':
        return <ParentEventsScreen />;
      case 'conferences':
        return <ParentConferencesScreen />;
      case 'referral':
        return <ParentReferralScreen />;
      case 'profile':
        return <ParentProfileSettingsScreen />;
      case 'more':
      default:
        return <ParentMoreMenuScreen />;
    }
  };

  const navItems = [
    { id: 'home', label: t('home'), icon: Home, match: ['home', 'attendance', 'daily-report'] },
    { id: 'progress', label: t('progress'), icon: TrendingUp, match: ['progress', 'portfolio'] },
    { id: 'fees', label: t('fees'), icon: CreditCard, match: ['fees'] },
    { id: 'gallery', label: t('gallery'), icon: Image, match: ['gallery'] },
    { id: 'more', label: t('more'), icon: Menu, match: ['more', 'notices', 'events', 'conferences', 'referral', 'profile'] },
  ];

  return (
    <div className="flex flex-col h-full bg-[#FAF7F2] overflow-hidden">
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">{renderScreen()}</div>

      {!showLogin && (
        <nav
          className="shrink-0 bg-white/95 backdrop-blur-xs border-t border-[#EFE8FA] px-2.5 py-2 grid grid-cols-5 gap-1"
          style={{ boxShadow: '0 -6px 20px rgba(108, 92, 158, 0.08)' }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match.includes(parentScreen);
            return (
              <button
                key={item.id}
                onClick={() => setParentScreen(item.id)}
                className={`tap-target flex flex-col items-center justify-center rounded-2xl py-1 transition-all ${
                  active
                    ? 'text-[#6D4BD8] bg-gradient-to-b from-[#F3ECFF] to-[#E9DFFE] shadow-xs'
                    : 'text-[#7A6D99] hover:text-[#33274D]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 1.9} />
                <span className="text-[10px] font-extrabold mt-0.5 leading-none truncate max-w-full px-0.5">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
