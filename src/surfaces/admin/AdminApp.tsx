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
    <div className="flex h-full bg-[#FAF7F2] relative overflow-hidden">
      {/* Mobile/Tablet overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-[#2C241E]/40 z-30 lg:hidden" />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#EAE1D3] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-[#EAE1D3] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandLeafMark className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <div className="font-display font-bold text-sm text-[#2C241E] truncate">{schoolBranding.name.split(' ')[0]} Admin</div>
              <div className="text-[10px] text-[#6B5E54] truncate">Multi-Tenant School Portal</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-[#6B5E54]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Role Switcher (Principal vs Accountant sub-role) */}
        <div className="p-3 border-b border-[#F0E8DC]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#9A8D82] mb-1.5">Active Admin Role</div>
          <div className="grid grid-cols-2 gap-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#EAE1D3]">
            <button
              onClick={() => {
                setAdminRole('principal');
                setAdminScreen('dashboard');
              }}
              className={`py-1.5 rounded-lg text-[11px] font-bold ${adminRole === 'principal' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}
            >
              Principal
            </button>
            <button
              onClick={() => {
                setAdminRole('accountant');
                setAdminScreen('fee-collection');
              }}
              className={`py-1.5 rounded-lg text-[11px] font-bold ${adminRole === 'accountant' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}
            >
              Accountant
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-4">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter((it) => adminRole === 'principal' || it.accountant);
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.label}>
                <div className="px-2.5 mb-1 text-[10px] font-bold uppercase tracking-wider text-[#9A8D82]">
                  {group.label}
                </div>
                <div className="space-y-0.5">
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
                        className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                          active
                            ? 'bg-[#FDF1EC] text-[#C86446]'
                            : 'text-[#6B5E54] hover:bg-[#FAF7F2] hover:text-[#2C241E]'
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

        <div className="p-3 border-t border-[#EAE1D3]">
          <button
            onClick={() => {
              setAdminLoggedIn(false);
              setAdminScreen('login');
            }}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#B34331] hover:bg-[#FCECE9] flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Sign Out (Test Login)
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="lg:hidden px-4 py-3 bg-white border-b border-[#EAE1D3] flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-display font-bold text-sm text-[#2C241E]">Admin Dashboard</span>
          <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-[#FDF1EC] text-[#C86446] capitalize">{adminRole}</span>
        </div>

        <main className="flex-1 overflow-y-auto p-5 sm:p-7">
          {adminRole === 'accountant' && (
            <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#FDF5E2] border border-[#F0D69A] text-xs text-[#A46B0E] font-semibold">
              Restricted Sub-Role Active: <strong>Accountant / Front Office</strong> — Access scoped to Fee Management, Admissions & Student Master Records.
            </div>
          )}
          <div className="max-w-6xl mx-auto">{renderScreen()}</div>
        </main>
      </div>
    </div>
  );
};
