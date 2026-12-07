import React from 'react';
import { CalendarDays, Home, Plus, User, Users } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import {
  TeacherAttendanceScreen,
  TeacherDailyEntryScreen,
  TeacherHomeScreen,
  TeacherLoginScreen,
  TeacherMontessoriTrackerScreen,
  TeacherObservationScreen,
} from './TeacherCoreScreens';
import {
  TeacherBroadcastScreen,
  TeacherConferencesScreen,
  TeacherGalleryUploadScreen,
  TeacherIlpScreen,
  TeacherMilestonesScreen,
  TeacherMyAttendanceScreen,
  TeacherMyClassHubScreen,
  TeacherPlannerScreen,
  TeacherProfileScreen,
  TeacherWorkCycleScreen,
} from './TeacherClassScreens';

export const TeacherApp: React.FC = () => {
  const { teacherLoggedIn, teacherScreen, setTeacherScreen, language } = useApp();
  const t = useT(language);

  const showLogin = !teacherLoggedIn || teacherScreen === 'login';

  const renderScreen = () => {
    if (showLogin) return <TeacherLoginScreen />;
    switch (teacherScreen) {
      case 'home':
        return <TeacherHomeScreen />;
      case 'attendance':
        return <TeacherAttendanceScreen />;
      case 'daily-entry':
        return <TeacherDailyEntryScreen />;
      case 'montessori-tracker':
        return <TeacherMontessoriTrackerScreen />;
      case 'observations':
        return <TeacherObservationScreen />;
      case 'my-class':
        return <TeacherMyClassHubScreen />;
      case 'work-cycle':
        return <TeacherWorkCycleScreen />;
      case 'ilp':
        return <TeacherIlpScreen />;
      case 'milestones':
        return <TeacherMilestonesScreen />;
      case 'conferences':
        return <TeacherConferencesScreen />;
      case 'planner':
        return <TeacherPlannerScreen />;
      case 'gallery-upload':
        return <TeacherGalleryUploadScreen />;
      case 'broadcast':
        return <TeacherBroadcastScreen />;
      case 'my-attendance':
        return <TeacherMyAttendanceScreen />;
      case 'profile':
        return <TeacherProfileScreen />;
      default:
        return <TeacherHomeScreen />;
    }
  };

  const navItems = [
    { id: 'home', label: t('home'), icon: Home, match: ['home', 'attendance', 'daily-entry', 'observations', 'broadcast'] },
    { id: 'my-class', label: t('myClass'), icon: Users, match: ['my-class', 'montessori-tracker', 'work-cycle', 'ilp', 'milestones', 'conferences', 'gallery-upload'] },
    { id: 'planner', label: t('plan'), icon: CalendarDays, match: ['planner'] },
    { id: 'profile', label: t('profile'), icon: User, match: ['profile', 'my-attendance'] },
  ];

  return (
    <div className="relative flex flex-col h-full bg-[#FAF7F2]">
      <div className="flex-1 overflow-y-auto">{renderScreen()}</div>

      {/* Prominent Floating + Observation Button anywhere in Teacher App */}
      {!showLogin && teacherScreen !== 'observations' && (
        <button
          onClick={() => setTeacherScreen('observations')}
          title="Quick + New Observation"
          className="absolute right-4 bottom-20 w-12 h-12 rounded-2xl bg-[#C86446] hover:bg-[#AD5136] text-white shadow-lg shadow-[#C86446]/30 flex items-center justify-center active:scale-95 transition-transform z-20"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}

      {!showLogin && (
        <nav className="shrink-0 bg-white border-t border-[#EAE1D3] px-2 py-1.5 grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match.includes(teacherScreen);
            return (
              <button
                key={item.id}
                onClick={() => setTeacherScreen(item.id)}
                className={`tap-target flex flex-col items-center justify-center rounded-xl py-1 transition-all ${
                  active ? 'text-[#4A7C59] bg-[#E9F4EC]' : 'text-[#6B5E54] hover:text-[#2C241E]'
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
