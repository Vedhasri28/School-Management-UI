import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Maximize2,
  Minimize2,
  Smartphone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AppProvider, useApp } from './store/AppContext';
import { ParentApp } from './surfaces/parent/ParentApp';
import { TeacherApp } from './surfaces/teacher/TeacherApp';
import { AdminApp } from './surfaces/admin/AdminApp';
import { SuperAdminApp } from './surfaces/superadmin/SuperAdminApp';
import { BrandLeafMark } from './components/shared/Visuals';
import { Surface } from './types';

const SCREEN_DIRECTORY: Record<Surface, { title: string; screens: { id: string; label: string }[] }> = {
  parent: {
    title: 'Parent App (13 Screens)',
    screens: [
      { id: 'login', label: '1. Login / OTP Verification' },
      { id: 'home', label: '2. Home / Today' },
      { id: 'attendance', label: '3. Attendance View' },
      { id: 'daily-report', label: '4. Daily Activity Report' },
      { id: 'progress', label: '5. Learning Progress' },
      { id: 'portfolio', label: '6. Child Portfolio' },
      { id: 'fees', label: '7. Fee Status & UPI Payment' },
      { id: 'gallery', label: '8. Gallery' },
      { id: 'notices', label: '9. Notices & Circulars' },
      { id: 'events', label: '10. Events Calendar & RSVP' },
      { id: 'conferences', label: '11. Parent Conference Records' },
      { id: 'referral', label: '12. Referral Program' },
      { id: 'profile', label: '13. Profile & Settings' },
    ],
  },
  teacher: {
    title: 'Teacher App (15 Screens)',
    screens: [
      { id: 'login', label: '1. Login / RFID Punch In' },
      { id: 'home', label: '2. Home Dashboard' },
      { id: 'attendance', label: '3. Classroom Attendance' },
      { id: 'my-attendance', label: '4. My Attendance & Leave' },
      { id: 'daily-entry', label: '5. Daily Activity Entry' },
      { id: 'montessori-tracker', label: '6. Montessori Tracker Entry' },
      { id: 'observations', label: '7. Observation Journal' },
      { id: 'work-cycle', label: '8. Work Cycle Tracker' },
      { id: 'ilp', label: '9. Individual Learning Plan (ILP)' },
      { id: 'milestones', label: '10. Milestone Tracker' },
      { id: 'conferences', label: '11. Parent Conference Log' },
      { id: 'planner', label: '12. Weekly / Monthly Planner' },
      { id: 'gallery-upload', label: '13. Gallery Upload' },
      { id: 'broadcast', label: '14. Class Broadcast (WhatsApp)' },
      { id: 'profile', label: '15. My Profile' },
    ],
  },
  admin: {
    title: 'Admin / Principal Dashboard (21 Screens)',
    screens: [
      { id: 'login', label: '1. Role-Based Login' },
      { id: 'dashboard', label: '2. Principal Home Dashboard' },
      { id: 'admissions', label: '3. Student Admission & Enrollment' },
      { id: 'students', label: '4. Student Master List & Profile' },
      { id: 'staff', label: '5. Staff Master List & Profile' },
      { id: 'leave-approval', label: '6. Staff Leave Approval' },
      { id: 'reviews', label: '7. Performance Reviews' },
      { id: 'attendance-reports', label: '8. Attendance Reports Hub' },
      { id: 'fee-structure', label: '9. Fee Structure Setup' },
      { id: 'fee-collection', label: '10. Fee Collection & Ledger' },
      { id: 'fee-reports', label: '11. Fee Reports' },
      { id: 'payroll', label: '12. Payroll Dashboard' },
      { id: 'inventory', label: '13. Inventory & Asset Management' },
      { id: 'events', label: '14. Event Management' },
      { id: 'mis-finance', label: '15. MIS & Finance AI Dashboard' },
      { id: 'gallery-moderation', label: '16. Gallery Moderation' },
      { id: 'notices', label: '17. Notices & Circulars Manager' },
      { id: 'whatsapp', label: '18. WhatsApp Automation Console' },
      { id: 'academic-planning', label: '19. Academic Planning Overview' },
      { id: 'marketing', label: '20. Sales & Marketing Hub' },
      { id: 'settings', label: '21. Settings & Roles' },
    ],
  },
  superadmin: {
    title: 'Super Admin SaaS Panel (5 Screens)',
    screens: [
      { id: 'login', label: '1. Super Admin 2FA Login' },
      { id: 'tenants', label: '2. Tenant (School) Management' },
      { id: 'billing', label: '3. Subscription & Billing Plans' },
      { id: 'analytics', label: '4. Platform Usage Analytics' },
      { id: 'global-settings', label: '5. Global Settings & Entitlements' },
    ],
  },
};

const MainShell: React.FC = () => {
  const {
    surface,
    setSurface,
    language,
    setLanguage,
    setParentScreen,
    setTeacherScreen,
    setAdminScreen,
    setSuperAdminScreen,
    setParentLoggedIn,
    setTeacherLoggedIn,
    setAdminLoggedIn,
    setSuperAdminLoggedIn,
    syncLogs,
  } = useApp();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fullWidthMobile, setFullWidthMobile] = useState(false);

  const jumpToScreen = (targetSurface: Surface, screenId: string) => {
    setSurface(targetSurface);
    if (targetSurface === 'parent') {
      setParentLoggedIn(screenId !== 'login');
      setParentScreen(screenId);
    } else if (targetSurface === 'teacher') {
      setTeacherLoggedIn(screenId !== 'login');
      setTeacherScreen(screenId);
    } else if (targetSurface === 'admin') {
      setAdminLoggedIn(screenId !== 'login');
      setAdminScreen(screenId);
    } else {
      setSuperAdminLoggedIn(screenId !== 'login');
      setSuperAdminScreen(screenId);
    }
    setDrawerOpen(false);
  };

  const isMobileSurface = surface === 'parent' || surface === 'teacher';

  return (
    <div className="h-screen supports-[height:100dvh]:h-[100dvh] w-full max-w-full flex flex-col bg-[#F3ECE1] overflow-hidden">
      {/* Top Multi-Surface Preview Switcher Bar */}
      <header className="shrink-0 bg-[#2C241E] text-[#FAF7F2] px-2.5 sm:px-5 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#43372E] z-30">
        <div className="flex items-center gap-2.5">
          <BrandLeafMark className="w-7 h-7" />
          <div className="hidden sm:block">
            <div className="font-display font-bold text-sm leading-tight">Thulir Montessori SMS</div>
            <div className="text-[10px] text-[#C8BDB2]">Interactive UI Prototype · 54 Screens</div>
          </div>
        </div>

        {/* 4 Surface Switcher */}
        <div className="flex items-center gap-1 bg-[#1E1915] p-1 rounded-xl overflow-x-auto max-w-full">
          {[
            { id: 'parent' as Surface, label: 'Parent App', icon: Smartphone },
            { id: 'teacher' as Surface, label: 'Teacher App', icon: GraduationCap },
            { id: 'admin' as Surface, label: 'Admin Web', icon: LayoutDashboard },
            { id: 'superadmin' as Surface, label: 'Super Admin', icon: Building2 },
          ].map((s) => {
            const Icon = s.icon;
            const active = surface === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSurface(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                  active ? 'bg-[#C86446] text-white shadow-xs' : 'text-[#C8BDB2] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {s.label}
              </button>
            );
          })}
        </div>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="px-2.5 py-1.5 rounded-lg bg-[#3C322A] hover:bg-[#4C4036] text-xs font-bold flex items-center gap-1.5"
            title="Switch English / Tamil instantly"
          >
            <Globe className="w-3.5 h-3.5 text-[#D99B26]" />
            {language === 'en' ? 'EN → தமிழ்' : 'தமிழ் → EN'}
          </button>

          {isMobileSurface && (
            <button
              onClick={() => setFullWidthMobile((v) => !v)}
              className="hidden md:flex px-2.5 py-1.5 rounded-lg bg-[#3C322A] hover:bg-[#4C4036] text-xs font-bold items-center gap-1"
              title="Toggle Phone Frame vs Full Width"
            >
              {fullWidthMobile ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">{fullWidthMobile ? 'Phone Frame' : 'Expand'}</span>
            </button>
          )}

          <button
            onClick={() => setDrawerOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-[#4A7C59] hover:bg-[#3C6649] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" /> All 54 Screens
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        {isMobileSurface && !fullWidthMobile ? (
          <div className="h-full overflow-y-auto overflow-x-hidden p-0 sm:px-4 sm:py-6 flex flex-col lg:flex-row items-center lg:items-start justify-center sm:gap-8">
            {/* Realistic Mobile-First Phone Viewport (Edge-to-edge on real phones; realistic frame on tablet/laptop/desktop) */}
            <div className="w-full h-full sm:max-w-[392px] sm:h-[760px] sm:max-h-[calc(100dvh-110px)] rounded-none sm:rounded-[40px] bg-[#FAF7F2] phone-frame overflow-hidden flex flex-col shrink-0">
              {/* Phone Status Notch Bar (Shown inside preview frame on sm+ devices) */}
              <div className="hidden sm:flex shrink-0 bg-[#FAF7F2] px-6 pt-2.5 pb-1.5 items-center justify-between text-[11px] font-bold text-[#2C241E]">
                <span>9:41</span>
                <div className="w-20 h-4 rounded-full bg-[#2C241E]" />
                <span>5G · 96%</span>
              </div>
              <div className="flex-1 min-h-0 overflow-hidden">
                {surface === 'parent' ? <ParentApp /> : <TeacherApp />}
              </div>
            </div>

            {/* Companion Live Sync Guide Card (Desktop Only) */}
            <div className="hidden lg:block w-80 space-y-4 pt-2">
              <div className="montessori-card rounded-3xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C86446] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> Live Cross-App Prototype
                </div>
                <h2 className="font-display text-lg font-bold text-[#2C241E]">
                  {surface === 'parent' ? 'Parent Mobile App (13 Screens)' : 'Teacher Mobile App (15 Screens)'}
                </h2>
                <p className="text-xs text-[#6B5E54] leading-relaxed">
                  Designed mobile-first with thumb-reachable bottom navigation, min 44×44px tap targets, max 3-tap workflows, and instant English / தமிழ் language packs.
                </p>
                <div className="space-y-2 pt-2 border-t border-[#F0E8DC] text-xs">
                  <div className="font-bold text-[#2C241E]">Try Real-Time Sync:</div>
                  <button
                    onClick={() => jumpToScreen('teacher', 'montessori-tracker')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#EEF5F0] hover:bg-[#E1EFE5] text-[#326141] font-semibold"
                  >
                    1. Teacher: Tap a Montessori chip → flips live in Parent Progress
                  </button>
                  <button
                    onClick={() => jumpToScreen('parent', 'fees')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#FDF1EC] hover:bg-[#F9E3DA] text-[#AD5136] font-semibold"
                  >
                    2. Parent: Pay fee via UPI → reconciles live in Admin Ledger
                  </button>
                  <button
                    onClick={() => jumpToScreen('admin', 'dashboard')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#FDF5E2] hover:bg-[#F8EAD0] text-[#A46B0E] font-semibold"
                  >
                    3. Admin: Simulate RFID Tap → updates Teacher & Parent live
                  </button>
                </div>
              </div>

              <div className="montessori-card rounded-2xl p-4 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B5E54]">
                  Jump to {surface === 'parent' ? 'Parent' : 'Teacher'} Screen
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SCREEN_DIRECTORY[surface].screens.map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => jumpToScreen(surface, sc.id)}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#FDF1EC] border border-[#EAE1D3] text-[11px] font-semibold text-[#2C241E]"
                    >
                      {sc.label.split('. ')[1]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full w-full overflow-hidden">
            {surface === 'parent' && <ParentApp />}
            {surface === 'teacher' && <TeacherApp />}
            {surface === 'admin' && <AdminApp />}
            {surface === 'superadmin' && <SuperAdminApp />}
          </div>
        )}

        {/* Live Sync Toast Stack */}
        {syncLogs.length > 0 && (
          <div className="fixed bottom-4 left-4 right-4 sm:left-auto z-50 space-y-2 sm:max-w-sm pointer-events-none">
            {syncLogs.map((toast) => (
              <div
                key={toast.id}
                className="bg-[#2C241E] text-white px-4 py-3 rounded-2xl shadow-xl border border-[#4A3E35] flex items-center gap-2.5 text-xs"
              >
                <CheckCircle2 className="w-4 h-4 text-[#7BD39A] shrink-0" />
                <div>
                  <div className="font-bold">{toast.message}</div>
                  {toast.targetSurface && (
                    <div className="text-[10px] text-[#C8BDB2]">Synced → {toast.targetSurface}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All 54 Screens Spec Navigator Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/50 flex justify-end">
          <div className="bg-[#FAF7F2] w-full max-w-md h-full flex flex-col shadow-2xl border-l border-[#EAE1D3]">
            <div className="p-4 bg-white border-b border-[#EAE1D3] flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-lg text-[#2C241E]">All 54 Specification Screens</h2>
                <p className="text-xs text-[#6B5E54]">Click any screen to jump directly into it</p>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="w-9 h-9 rounded-xl bg-[#FAF7F2] flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {(['parent', 'teacher', 'admin', 'superadmin'] as Surface[]).map((surfKey) => (
                <div key={surfKey} className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C86446] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> {SCREEN_DIRECTORY[surfKey].title}
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {SCREEN_DIRECTORY[surfKey].screens.map((sc) => (
                      <button
                        key={sc.id}
                        onClick={() => jumpToScreen(surfKey, sc.id)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-white hover:bg-[#FDF1EC] border border-[#EAE1D3] text-xs font-semibold text-[#2C241E] transition-colors"
                      >
                        {sc.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}
