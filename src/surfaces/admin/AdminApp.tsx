import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Share2,
  Star,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BrandLeafMark } from '../../components/shared/Visuals';
import {
  AdminAdmissionsScreen,
  AdminHomeDashboard,
  AdminLeaveApprovalScreen,
  AdminLoginScreen,
  AdminPerformanceReviewsScreen,
  AdminStaffScreen,
  AdminStudentsScreen,
} from './AdminCoreScreens';
import {
  AdminAttendanceReportsScreen,
  AdminFeeCollectionScreen,
  AdminFeeReportsScreen,
  AdminFeeStructureScreen,
  AdminInventoryScreen,
  AdminMisFinanceScreen,
  AdminPayrollScreen,
} from './AdminFinanceScreens';
import {
  AdminAcademicPlanningScreen,
  AdminEventsScreen,
  AdminGalleryModerationScreen,
  AdminMarketingHubScreen,
  AdminNoticesScreen,
  AdminSettingsRolesScreen,
  AdminWhatsAppConsoleScreen,
} from './AdminOperationsScreens';

export const AdminApp: React.FC = () => {
  const {
    adminLoggedIn,
    setAdminLoggedIn,
    adminRole,
    setAdminRole,
    adminScreen,
    setAdminScreen,
    schoolBranding,
  } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!adminLoggedIn || adminScreen === 'login') {
    return <AdminLoginScreen />;
  }

  const navGroups = [
    {
      label: 'Overview',
      items: [
        { id: 'dashboard', label: 'Morning Briefing', icon: LayoutDashboard, accountant: false },
        { id: 'attendance-reports', label: 'Attendance Reports', icon: ClipboardCheck, accountant: false },
        { id: 'mis-finance', label: 'MIS & Finance AI', icon: BarChart3, accountant: false },
      ],
    },
    {
      label: 'People & Admissions',
      items: [
        { id: 'admissions', label: 'Admissions', icon: UserPlus, accountant: true },
        { id: 'students', label: 'Student Master', icon: Users, accountant: true },
        { id: 'staff', label: 'Staff Master', icon: UserCheck, accountant: false },
        { id: 'leave-approval', label: 'Leave Approval', icon: Calendar, accountant: false },
        { id: 'reviews', label: 'Performance Reviews', icon: Star, accountant: false },
      ],
    },
    {
      label: 'Fees, Payroll & Assets',
      items: [
        { id: 'fee-collection', label: 'Fee Collection & Ledger', icon: Wallet, accountant: true },
        { id: 'fee-structure', label: 'Fee Structure', icon: CreditCard, accountant: true },
        { id: 'fee-reports', label: 'Fee Reports', icon: FileSpreadsheet, accountant: true },
        { id: 'payroll', label: 'Payroll', icon: CreditCard, accountant: false },
        { id: 'inventory', label: 'Inventory & Vendors', icon: Package, accountant: false },
      ],
    },
    {
      label: 'School Operations',
      items: [
        { id: 'academic-planning', label: 'Academic Plans', icon: BookOpen, accountant: false },
        { id: 'events', label: 'Events & RSVPs', icon: Calendar, accountant: false },
        { id: 'gallery-moderation', label: 'Gallery Moderation', icon: Image, accountant: false },
        { id: 'notices', label: 'Notices & Circulars', icon: Bell, accountant: false },
        { id: 'whatsapp', label: 'WhatsApp Console', icon: MessageSquare, accountant: false },
        { id: 'marketing', label: 'Sales & Marketing', icon: Share2, accountant: false },
        { id: 'settings', label: 'Settings & Roles', icon: Settings, accountant: false },
      ],
    },
  ];

  const renderScreen = () => {
    switch (adminScreen) {
      case 'dashboard': return <AdminHomeDashboard />;
      case 'admissions': return <AdminAdmissionsScreen />;
      case 'students': return <AdminStudentsScreen />;
      case 'staff': return <AdminStaffScreen />;
      case 'leave-approval': return <AdminLeaveApprovalScreen />;
      case 'reviews': return <AdminPerformanceReviewsScreen />;
      case 'attendance-reports': return <AdminAttendanceReportsScreen />;
      case 'fee-structure': return <AdminFeeStructureScreen />;
      case 'fee-collection': return <AdminFeeCollectionScreen />;
      case 'fee-reports': return <AdminFeeReportsScreen />;
      case 'payroll': return <AdminPayrollScreen />;
      case 'inventory': return <AdminInventoryScreen />;
      case 'mis-finance': return <AdminMisFinanceScreen />;
      case 'events': return <AdminEventsScreen />;
      case 'gallery-moderation': return <AdminGalleryModerationScreen />;
      case 'notices': return <AdminNoticesScreen />;
      case 'whatsapp': return <AdminWhatsAppConsoleScreen />;
      case 'academic-planning': return <AdminAcademicPlanningScreen />;
      case 'marketing': return <AdminMarketingHubScreen />;
      case 'settings': return <AdminSettingsRolesScreen />;
      default: return <AdminHomeDashboard />;
    }
  };

  return (
    <div className="admin-clay-scope flex h-full bg-[#FAF6F4] relative overflow-hidden">
      {/* Mobile/Tablet overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-[#2D1F54]/35 backdrop-blur-[2px] z-30 lg:hidden" />
      )}

      {/* Plush Lavender 3D Clay Sidebar (Matches Reference Image 1 Left Sidebar) */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 m-0 lg:m-3 lg:mr-0 lg:rounded-[30px] bg-gradient-to-b from-[#9F8AED] via-[#8F76E6] to-[#8065DF] text-white flex flex-col transition-transform duration-200 border border-white/35 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          boxShadow:
            '0 18px 36px -8px rgba(103, 76, 198, 0.38), inset 0 2px 4px rgba(255, 255, 255, 0.45), inset 0 -4px 10px rgba(72, 48, 156, 0.28)',
        }}
      >
        {/* Top Profile Avatar + Hi, Principal! Greeting */}
        <div className="px-4 pt-5 pb-3 border-b border-white/20 flex flex-col items-center text-center relative">
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute right-3 top-3 w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-16 h-16 rounded-full bg-white/95 p-1 border-2 border-white shadow-md overflow-hidden flex items-end justify-center mb-2">
            <img src="/teacher-login-hero.png" alt="Principal" className="w-14 h-14 object-contain" />
          </div>
          <div className="font-extrabold text-sm text-white tracking-tight">
            Hi, {adminRole === 'principal' ? 'Principal!' : 'Accountant!'} 👋
          </div>
          <div className="text-[10.5px] font-semibold text-white/80 truncate max-w-full mt-0.5">
            {schoolBranding.name.split(' ')[0]} Admin Portal
          </div>
        </div>

        {/* Role Switcher (Principal vs Accountant sub-role) */}
        <div className="px-3.5 py-2.5 border-b border-white/15">
          <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-white/75 mb-1.5 text-center">
            Active Admin Role
          </div>
          <div className="grid grid-cols-2 gap-1 bg-[#6F55C8]/60 p-1 rounded-full border border-white/20">
            <button
              onClick={() => {
                setAdminRole('principal');
                setAdminScreen('dashboard');
              }}
              className={`py-1.5 rounded-full text-[11px] font-extrabold transition-all ${
                adminRole === 'principal' ? 'bg-white text-[#5B3FD1] shadow-sm' : 'text-white/85 hover:text-white'
              }`}
            >
              Principal
            </button>
            <button
              onClick={() => {
                setAdminRole('accountant');
                setAdminScreen('fee-collection');
              }}
              className={`py-1.5 rounded-full text-[11px] font-extrabold transition-all ${
                adminRole === 'accountant' ? 'bg-white text-[#5B3FD1] shadow-sm' : 'text-white/85 hover:text-white'
              }`}
            >
              Accountant
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter((it) => adminRole === 'principal' || it.accountant);
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.label}>
                <div className="px-3 mb-1.5 text-[9.5px] font-extrabold uppercase tracking-wider text-white/70">
                  {group.label}
                </div>
                <div className="space-y-1">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active = adminScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setAdminScreen(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-full text-xs font-extrabold flex items-center gap-2.5 transition-all ${
                          active
                            ? 'bg-white text-[#5B3FD1] clay-card'
                            : 'text-white/90 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Bottom Blush-Peach Clay Card (Matches Reference Image 1 Sidebar Bottom Card) */}
        <div className="p-3 border-t border-white/15">
          <div className="rounded-[22px] bg-gradient-to-b from-[#FFE3E1] to-[#FAC9CB] p-3 text-center space-y-2 border border-white/70 shadow-md">
            <div className="text-[11px] font-extrabold text-[#5E2836]">School Portal Session</div>
            <button
              onClick={() => {
                setAdminLoggedIn(false);
                setAdminScreen('login');
              }}
              className="w-full py-2 px-3 rounded-full clay-icon-peach text-white text-[11px] font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out (Test Login)
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="lg:hidden px-4 py-3 bg-white/95 border-b border-[#EFE8FA] flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="w-10 h-10 rounded-full bg-[#F5F0FE] clay-card flex items-center justify-center text-[#5B3FD1]">
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-extrabold text-sm text-[#2D1F54]">Admin Dashboard</span>
          <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-[#F3ECFF] text-[#6D4BD8] capitalize">{adminRole}</span>
        </div>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-7">
          {adminRole === 'accountant' && (
            <div className="mb-4 px-4 py-3 rounded-[20px] bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white text-xs text-[#7E570E] font-bold">
              Restricted Sub-Role Active: <strong>Accountant / Front Office</strong> — Access scoped to Fee Management, Admissions & Student Master Records.
            </div>
          )}
          <div className="max-w-6xl mx-auto">{renderScreen()}</div>
        </main>
      </div>
    </div>
  );
};
