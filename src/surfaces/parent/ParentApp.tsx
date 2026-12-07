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
    <div className="flex flex-col h-full bg-[#FAF7F2]">
      <div className="flex-1 overflow-y-auto">{renderScreen()}</div>

      {!showLogin && (
        <nav className="shrink-0 bg-white border-t border-[#EAE1D3] px-2 py-1.5 grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match.includes(parentScreen);
            return (
              <button
                key={item.id}
                onClick={() => setParentScreen(item.id)}
                className={`tap-target flex flex-col items-center justify-center rounded-xl py-1 transition-all ${
                  active ? 'text-[#C86446] bg-[#FDF1EC]' : 'text-[#6B5E54] hover:text-[#2C241E]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[10px] font-bold mt-0.5 leading-none">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
