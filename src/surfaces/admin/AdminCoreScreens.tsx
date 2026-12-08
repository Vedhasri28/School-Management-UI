import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Heart,
  Lock,
  Plus,
  Radio,
  Search,
  Send,
  ShieldAlert,
  Star,
  TrendingUp,
  User,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BrandLeafMark } from '../../components/shared/Visuals';

// 1. Admin Login (3D Claymorphic Cobalt-Blue & Soft White UI — All Workflows & Content Preserved)
export const AdminLoginScreen: React.FC = () => {
  const { setAdminLoggedIn, setAdminRole, setAdminScreen, pushSyncToast } = useApp();
  const [email, setEmail] = useState('principal@thulirmontessori.in');
  const [password, setPassword] = useState('Thulir@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) {
      setErrorMsg('Please enter your Email or Staff ID.');
      return;
    }
    setErrorMsg('');
    const detectedRole = cleaned.toLowerCase().includes('account') ? 'accountant' : 'principal';
    setAdminRole(detectedRole);
    setAdminLoggedIn(true);
    setAdminScreen(detectedRole === 'accountant' ? 'fee-collection' : 'dashboard');
    pushSyncToast(
      `Signed in as ${detectedRole === 'principal' ? 'Principal / Admin' : 'Accountant / Front Office'}`,
      'Admin Dashboard'
    );
  };

  const selectRoleEmail = (addr: string) => {
    setEmail(addr);
    setErrorMsg('');
  };

  return (
    <div
      className="h-full w-full relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 15%, #EFF6FF 0%, #D4E4FF 38%, #A9C8FF 78%, #8AB2FA 100%)',
      }}
    >
      {/* Ambient 3D Clay Clouds & Soft Studio Glows */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-8 left-[10%] w-44 h-20 rounded-full bg-white/80 blur-[1px]"
          style={{
            boxShadow: '0 16px 32px rgba(37, 99, 235, 0.14), inset 0 -8px 16px rgba(147, 197, 253, 0.4)',
          }}
        />
        <div
          className="absolute top-16 right-[12%] w-32 h-16 rounded-full bg-white/75"
          style={{
            boxShadow: '0 14px 28px rgba(37, 99, 235, 0.14), inset 0 -6px 14px rgba(147, 197, 253, 0.35)',
          }}
        />
        <div className="absolute bottom-10 left-[14%] w-28 h-28 rounded-full bg-[#60A5FA]/25 blur-2xl" />
        <div className="absolute bottom-16 right-[15%] w-40 h-40 rounded-full bg-[#2563EB]/20 blur-3xl" />
      </div>

      {/* Scroll-Safe Centered Wrapper (never clips top or bottom on laptop screens) */}
      <div className="relative z-10 h-full w-full overflow-y-auto px-4 py-5 flex">
        <div className="relative m-auto w-full max-w-[416px] flex flex-col items-center">
          {/* Soft Blue Pedestal Disc Underneath */}
          <div
            className="pointer-events-none select-none absolute -bottom-3 w-[90%] h-8 rounded-full"
            style={{
              background: 'linear-gradient(180deg, rgba(59, 130, 246, 0.35) 0%, rgba(29, 78, 216, 0.45) 100%)',
              boxShadow: '0 10px 24px rgba(30, 58, 138, 0.26)',
            }}
          />

          {/* Outer Tall Rounded 3D White Shell */}
          <div
            className="relative w-full rounded-[36px] bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F6] to-[#F2F4F8] pt-4 px-4 pb-4 border-2 border-white"
            style={{
              boxShadow:
                '0 24px 52px -12px rgba(30, 58, 138, 0.28), 0 6px 18px rgba(255, 255, 255, 0.6), inset 0 3px 6px rgba(255, 255, 255, 0.95)',
            }}
          >
            {/* Top Brand Mark + Bold Royal Blue Title */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div
                className="w-9 h-9 rounded-xl bg-white border border-white flex items-center justify-center mb-1.5"
                style={{
                  boxShadow:
                    '0 6px 14px -3px rgba(37, 99, 235, 0.18), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
                }}
              >
                <BrandLeafMark className="w-6 h-6" />
              </div>
              <h1
                className="text-[25px] font-extrabold tracking-tight text-[#1D54D8] leading-tight"
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif",
                  textShadow: '0 2px 10px rgba(37, 99, 235, 0.14)',
                }}
              >
                Thulir Montessori
              </h1>
              <p className="text-[11px] font-semibold text-[#5C667A] mt-0.5">
                Admin & Principal Web Dashboard
              </p>
            </div>

            {/* Peeking 3D Principal/Educator Hero + Floating 3D Blue Heart Bubble */}
            <div className="relative z-10 -mb-2 mt-1 px-4 flex justify-center select-none pointer-events-none">
              <img
                src="/teacher-login-hero.png"
                alt="Principal"
                className="w-auto h-[116px] object-contain drop-shadow-[0_8px_12px_rgba(30,58,138,0.16)]"
              />
              <div
                className="absolute top-2 right-7 w-10 h-8 rounded-2xl bg-white border border-white flex items-center justify-center"
                style={{
                  boxShadow:
                    '0 8px 16px -4px rgba(37, 99, 235, 0.22), inset 0 2px 3px rgba(255,255,255,0.95)',
                }}
              >
                <Heart className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
              </div>
            </div>

            {/* Inner Elevated Puffy 3D White Form Card */}
            <div
              className="relative z-20 rounded-[28px] bg-gradient-to-b from-[#FFFFFF] to-[#F7F6F4] p-4 border border-white"
              style={{
                boxShadow:
                  '0 -4px 14px rgba(30, 58, 138, 0.06), 0 14px 28px -8px rgba(30, 58, 138, 0.16), inset 0 2px 4px rgba(255, 255, 255, 0.95)',
              }}
            >
              <form onSubmit={handleLogin} className="space-y-3">
                {/* 3D Pill Input 1: Email or Staff ID */}
                <div>
                  <label htmlFor="admin-email-input" className="block text-[11px] font-extrabold text-[#5C667A] ml-3 mb-1">
                    Email or Staff ID
                  </label>
                  <div
                    className="flex items-center rounded-full bg-[#F3F5FA] p-1 pr-3.5 border border-white focus-within:ring-2 focus-within:ring-[#3B82F6]/40 transition-shadow"
                    style={{
                      boxShadow:
                        'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255, 255, 255, 0.92)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                      style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                    >
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="admin-email-input"
                      type="text"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Email or Staff ID"
                      className="ml-2.5 w-full text-xs sm:text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
                    />
                  </div>
                </div>

                {/* 3D Pill Input 2: Password + Eye Toggle + Right-Aligned Forgot Link */}
                <div>
                  <label htmlFor="admin-password-input" className="block text-[11px] font-extrabold text-[#5C667A] ml-3 mb-1">
                    Password
                  </label>
                  <div
                    className="flex items-center rounded-full bg-[#F3F5FA] p-1 pr-2.5 border border-white focus-within:ring-2 focus-within:ring-[#3B82F6]/40 transition-shadow"
                    style={{
                      boxShadow:
                        'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255, 255, 255, 0.92)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                      style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                    >
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="admin-password-input"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="ml-2.5 w-full text-xs sm:text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="p-1.5 text-[#64748B] hover:text-[#1D54D8] transition-colors cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="flex justify-end mt-1 pr-2">
                    <button
                      type="button"
                      onClick={() => setForgotSent(true)}
                      className="text-[11px] font-extrabold text-[#1D54D8] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-2.5 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-xs font-bold">
                    {errorMsg}
                  </div>
                )}

                {forgotSent && (
                  <div className="p-2.5 rounded-2xl bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] border border-white text-[#2B7A4B] text-xs font-bold shadow-xs">
                    Password reset link sent to your registered admin email.
                  </div>
                )}

                {/* Primary 3D Glossy Cobalt-Blue Pill CTA Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all cursor-pointer"
                  style={{
                    boxShadow: '0 4px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
                  }}
                >
                  <Lock className="w-4 h-4" />
                  <span>Sign In to School Dashboard</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.8]" />
                </button>

                {/* Soft Divider + Role Auto-Detection Quick Switchers */}
                <div className="pt-1 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-px flex-1 bg-[#E2E8F0]" />
                    <span className="text-[10.5px] font-bold text-[#64748B]">Role Auto-Detection</span>
                    <div className="h-px flex-1 bg-[#E2E8F0]" />
                  </div>
                  <div className="p-2.5 rounded-2xl bg-[#F3F6FD] border border-white text-center text-[11px] text-[#475569] leading-relaxed shadow-[inset_0_2px_4px_rgba(37,99,235,0.06)]">
                    Use{' '}
                    <button
                      type="button"
                      onClick={() => selectRoleEmail('principal@thulirmontessori.in')}
                      className={`underline font-extrabold cursor-pointer ${
                        !email.toLowerCase().includes('account')
                          ? 'text-[#1D4ED8]'
                          : 'text-[#3B82F6] hover:text-[#1D4ED8]'
                      }`}
                    >
                      principal@thulirmontessori.in
                    </button>{' '}
                    or{' '}
                    <button
                      type="button"
                      onClick={() => selectRoleEmail('accounts@thulirmontessori.in')}
                      className={`underline font-extrabold cursor-pointer ${
                        email.toLowerCase().includes('account')
                          ? 'text-[#1D4ED8]'
                          : 'text-[#3B82F6] hover:text-[#1D4ED8]'
                      }`}
                    >
                      accounts@thulirmontessori.in
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Principal / Admin Home Dashboard (3D Claymorphic Pastel UI — All Workflows & Content Preserved)
export const AdminHomeDashboard: React.FC = () => {
  const {
    students,
    staff,
    fees,
    admissions,
    leaves,
    albums,
    plans,
    setAdminScreen,
    updateStudentAttendance,
    runAutoAbsentJob,
    rfidCutoffTime,
  } = useApp();

  const presentStudents = students.filter((s) => s.attendanceToday.status === 'Present').length;
  const studentPct = Math.round((presentStudents / Math.max(1, students.length)) * 100);
  const presentStaff = staff.filter((s) => s.status === 'Present').length;
  const paidFeesMonth = fees.filter((f) => f.status === 'Paid').reduce((s, f) => s + f.amount, 0);
  const dueFeesTotal = fees.filter((f) => f.status === 'Due').reduce((s, f) => s + f.amount, 0);
  const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length;
  const pendingAlbums = albums.filter((a) => a.moderationStatus === 'Pending').length;
  const submittedPlans = plans.filter((p) => p.status === 'Submitted').length;

  const unmarkedStudent = students.find((s) => s.attendanceToday.status === 'Unmarked');

  return (
    <div className="space-y-6">
      {/* Top Bar: Dashboard Title + 3D Clay Action Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-extrabold text-[#2D1F54] tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            Morning Briefing
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#6D5D93]">
            Friday, 7 August 2026 · Thulir Montessori House of Children
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setAdminScreen('admissions')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95 transition-transform"
          >
            <UserPlus className="w-4 h-4" /> New Admission
          </button>
          <button
            onClick={() => setAdminScreen('notices')}
            className="px-4 py-2.5 rounded-full bg-white text-[#33274D] text-xs font-extrabold clay-card clay-card-hover flex items-center gap-1.5 active:scale-95"
          >
            <Send className="w-4 h-4 text-[#7F5CEB]" /> Send Notice
          </button>
          <button
            onClick={() => setAdminScreen('mis-finance')}
            className="px-4 py-2.5 rounded-full clay-icon-peach text-white text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition-transform"
          >
            <TrendingUp className="w-4 h-4" /> View Reports
          </button>
        </div>
      </div>

      {/* Lavender 3D Clay Hero Greeting Banner (Matches Reference Image 1 Top Banner) */}
      <div className="relative rounded-[30px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] px-4 sm:px-6 pt-5 pb-0 clay-card border border-white/80 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-3 sm:gap-5 text-center sm:text-left">
            <div className="w-28 sm:w-40 shrink-0 select-none pointer-events-none">
              <img
                src="/teacher-login-hero.png"
                alt="Principal Greeting"
                className="w-full h-auto object-contain drop-shadow-[0_8px_14px_rgba(74,52,130,0.2)]"
              />
            </div>
            <div className="pb-5 space-y-1.5">
              <div className="text-xs font-extrabold text-[#533D88]">☀️ Good Morning, Principal!</div>
              <h2
                className="text-xl sm:text-2xl font-extrabold text-[#2D1F54] leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
              >
                Your campus is active & syncing live
              </h2>
              <p className="text-xs font-semibold text-[#5C498B]">
                {presentStudents}/{students.length} students punched in · {pendingLeaves + submittedPlans + pendingAlbums} items ready for your review.
              </p>
              <div className="pt-1">
                <button
                  onClick={() => setAdminScreen('attendance-reports')}
                  className="px-4 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95 transition-transform"
                >
                  Open Live Attendance →
                </button>
              </div>
            </div>
          </div>

          {/* Cute 3D Clay Potted Sprout Plant on Right */}
          <svg viewBox="0 0 64 76" className="hidden md:block w-16 h-20 shrink-0 mr-2 mb-1 pointer-events-none" aria-hidden="true">
            <ellipse cx="32" cy="64" rx="18" ry="9" fill="#E8C7A5" />
            <path d="M16 52 L48 52 L44 68 Q32 73 20 68 Z" fill="#F2D4B3" stroke="#E0BC96" strokeWidth="1.2" />
            <ellipse cx="32" cy="52" rx="16" ry="5" fill="#D5AF86" />
            <path d="M32 50 V26" stroke="#539A52" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="20" cy="34" rx="11" ry="6" transform="rotate(-28 20 34)" fill="#6EC264" />
            <ellipse cx="44" cy="31" rx="11" ry="6" transform="rotate(26 44 31)" fill="#58AE53" />
            <ellipse cx="32" cy="20" rx="7.5" ry="11" fill="#7BD16F" />
          </svg>
        </div>
      </div>

      {/* Top 4 Pastel 3D Clay KPI Widgets (Lavender, Peach, Butter, Sky — Reference Image 1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          onClick={() => setAdminScreen('attendance-reports')}
          className="rounded-[26px] bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC] p-5 text-left clay-card clay-card-hover border border-white/90"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-11 h-11 rounded-2xl clay-icon-purple text-white flex items-center justify-center">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-[10.5px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#2F7D4E] shadow-xs">Live RFID</span>
          </div>
          <div className="text-xs font-bold text-[#64558A]">Live Student Attendance</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">{studentPct}%</div>
          <div className="text-xs font-semibold text-[#64558A] mt-1">{presentStudents} of {students.length} punched in today</div>
        </button>

        <button
          onClick={() => setAdminScreen('attendance-reports')}
          className="rounded-[26px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] p-5 text-left clay-card clay-card-hover border border-white/90"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-11 h-11 rounded-2xl clay-icon-peach text-white flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </span>
            <span className="text-[10.5px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#D8516B] shadow-xs">WhatsApp Active</span>
          </div>
          <div className="text-xs font-bold text-[#7A545E]">Live Staff Attendance</div>
          <div className="text-3xl font-extrabold text-[#3D2531] mt-1">{presentStaff} / {staff.length}</div>
          <div className="text-xs font-semibold text-[#7A545E] mt-1">1 on approved leave · 1 late &gt;10m</div>
        </button>

        <button
          onClick={() => setAdminScreen('fee-collection')}
          className="rounded-[26px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] p-5 text-left clay-card clay-card-hover border border-white/90"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-11 h-11 rounded-2xl clay-icon-butter text-white flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </span>
            <span className="text-[10.5px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#B2760E] shadow-xs">
              Due ₹{(dueFeesTotal / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="text-xs font-bold text-[#856527]">Fee Collection (Term)</div>
          <div className="text-3xl font-extrabold text-[#4E3912] mt-1">₹{paidFeesMonth.toLocaleString('en-IN')}</div>
          <div className="text-xs font-semibold text-[#856527] mt-1">UPI auto-reconciled + Cash counter</div>
        </button>

        <button
          onClick={() => setAdminScreen('admissions')}
          className="rounded-[26px] bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE] p-5 text-left clay-card clay-card-hover border border-white/90"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-11 h-11 rounded-2xl clay-icon-sky text-white flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </span>
            <span className="text-[10.5px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#2F7D4E] shadow-xs">+14% MoM</span>
          </div>
          <div className="text-xs font-bold text-[#4B688F]">Admissions Pipeline</div>
          <div className="text-3xl font-extrabold text-[#243B5E] mt-1">{admissions.length} Active</div>
          <div className="text-xs font-semibold text-[#4B688F] mt-1">
            {admissions.filter((a) => a.stage === 'Enquiry').length} Enquiry · {admissions.filter((a) => a.stage === 'Admitted').length} Admitted
          </div>
        </button>
      </div>

      {/* Revenue / Expense / Profit Snapshot + Action Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-[28px] bg-white p-6 clay-card border border-white space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2
                className="text-lg font-extrabold text-[#2D1F54]"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
              >
                Revenue · Expense · Profit Snapshot
              </h2>
              <p className="text-xs font-semibold text-[#6D5D93]">August 2026 MTD Financial Health</p>
            </div>
            <button onClick={() => setAdminScreen('mis-finance')} className="px-3.5 py-1.5 rounded-full bg-[#F5F0FE] text-xs font-extrabold text-[#6D4BD8] hover:bg-[#EAE0FC]">
              Open MIS Cockpit →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-[22px] bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2] p-4 clay-card border border-white">
              <div className="text-xs font-extrabold text-[#2B7A4B]">Revenue</div>
              <div className="text-2xl font-extrabold text-[#1E4F33] mt-1">₹4,68,500</div>
              <div className="text-[11px] text-[#2F7D4E] font-bold mt-1">↑ 11.4% vs Jul</div>
            </div>
            <div className="rounded-[22px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] p-4 clay-card border border-white">
              <div className="text-xs font-extrabold text-[#C94B3A]">Expenses</div>
              <div className="text-2xl font-extrabold text-[#5E242E] mt-1">₹2,42,000</div>
              <div className="text-[11px] text-[#C94B3A] font-bold mt-1">Payroll + Materials</div>
            </div>
            <div className="rounded-[22px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] p-4 clay-card border border-white">
              <div className="text-xs font-extrabold text-[#B2760E]">Net Surplus</div>
              <div className="text-2xl font-extrabold text-[#4E3912] mt-1">₹2,26,500</div>
              <div className="text-[11px] text-[#B2760E] font-bold mt-1">48.3% Margin</div>
            </div>
          </div>

          {/* Live Cross-Cutting RFID & Auto-Absent Engine Control */}
          <div className="rounded-[22px] p-4 bg-[#F5F0FE] clay-inset flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs font-extrabold text-[#2D1F54]">Smart Card / RFID Attendance Engine (Live Simulator)</div>
                <div className="text-[11px] font-semibold text-[#64558A]">
                  Cutoff {rfidCutoffTime} · Test real-time sync across Teacher & Parent apps
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {unmarkedStudent && (
                <button
                  onClick={() => updateStudentAttendance(unmarkedStudent.id, 'Present', 'RFID')}
                  className="px-4 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
                >
                  Simulate RFID Tap ({unmarkedStudent.name.split(' ')[0]})
                </button>
              )}
              <button
                onClick={runAutoAbsentJob}
                className="px-4 py-2 rounded-full bg-white text-[#33274D] text-xs font-extrabold clay-card active:scale-95"
              >
                Run Auto-Absent Job
              </button>
            </div>
          </div>
        </div>

        {/* Needs Principal Review */}
        <div className="rounded-[28px] bg-white p-6 clay-card border border-white space-y-3.5">
          <h2
            className="text-lg font-extrabold text-[#2D1F54]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            Needs Review
          </h2>
          <button
            onClick={() => setAdminScreen('leave-approval')}
            className="w-full p-3.5 rounded-[20px] bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC] clay-card clay-card-hover border border-white flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-extrabold text-[#3D2531]">Staff Leave Queue</div>
              <div className="text-[11px] font-semibold text-[#7A545E]">Approve or reject with comment</div>
            </div>
            <span className="w-8 h-8 rounded-full clay-icon-peach text-white text-xs font-extrabold flex items-center justify-center shrink-0">
              {pendingLeaves}
            </span>
          </button>
          <button
            onClick={() => setAdminScreen('academic-planning')}
            className="w-full p-3.5 rounded-[20px] bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] clay-card clay-card-hover border border-white flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-extrabold text-[#4E3912]">Weekly Plan Submissions</div>
              <div className="text-[11px] font-semibold text-[#856527]">Casa Primary A awaiting review</div>
            </div>
            <span className="w-8 h-8 rounded-full clay-icon-butter text-white text-xs font-extrabold flex items-center justify-center shrink-0">
              {submittedPlans}
            </span>
          </button>
          <button
            onClick={() => setAdminScreen('gallery-moderation')}
            className="w-full p-3.5 rounded-[20px] bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE] clay-card clay-card-hover border border-white flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-extrabold text-[#243B5E]">Gallery Moderation Queue</div>
              <div className="text-[11px] font-semibold text-[#4B688F]">Optional approval gate</div>
            </div>
            <span className="w-8 h-8 rounded-full clay-icon-sky text-white text-xs font-extrabold flex items-center justify-center shrink-0">
              {pendingAlbums}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Student Admission & Enrollment (6-Step Guided Wizard + Pipeline)
export const AdminAdmissionsScreen: React.FC = () => {
  const { admissions, addStudentAdmission, pushSyncToast } = useApp();
  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    dob: '2023-03-10',
    className: 'Casa Primary A',
    guardianName: '',
    parentPhone: '98400 12345',
    allergies: 'None',
    docUploaded: true,
    feePlan: 'Casa Primary A (₹6,500/mo)',
    rfidCardId: `RFID-TM-${Math.floor(1070 + Math.random() * 90)}`,
  });

  const steps = ['Basic Info', 'Family / Guardian', 'Medical & Allergies', 'Documents', 'Fee Plan', 'Smart Card RFID'];

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    addStudentAdmission({
      name: form.name.trim(),
      className: form.className,
      dob: form.dob,
      guardianName: form.guardianName || 'Parent Guardian',
      parentPhone: form.parentPhone,
      allergies: form.allergies,
      rfidCardId: form.rfidCardId,
    });
    setWizardOpen(false);
    setStep(1);
    setForm({ ...form, name: '', guardianName: '' });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Student Admission & Enrollment</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Guided 6-step admission flow + live enquiries pipeline</p>
        </div>
        <button
          onClick={() => setWizardOpen((v) => !v)}
          className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
        >
          <Plus className="w-4 h-4" /> New Admission
        </button>
      </div>

      {wizardOpen && (
        <div className="rounded-[28px] bg-white p-6 clay-card border border-white space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#2D1F54]">Guided Admission Wizard — Step {step} of 6</h2>
            <button onClick={() => setWizardOpen(false)} className="px-3 py-1 rounded-full bg-[#F5F0FE] text-xs font-extrabold text-[#5B478F]">Close</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {steps.map((label, idx) => {
              const sNum = idx + 1;
              return (
                <button
                  key={label}
                  onClick={() => setStep(sNum)}
                  className={`p-2.5 rounded-full text-[11px] font-extrabold text-center transition-all ${
                    step === sNum
                      ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                      : step > sNum
                      ? 'bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2] text-[#2B7A4B] clay-card'
                      : 'bg-[#F5F1FC] text-[#6D5D93] clay-inset'
                  }`}
                >
                  {sNum}. {label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#F7F3FD] rounded-[22px] p-4 clay-inset">
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">Child Full Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Siddharth Menon" className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold text-[#2D1F54] outline-none shadow-xs" />
                </div>
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">Date of Birth</label>
                  <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold text-[#2D1F54] outline-none shadow-xs" />
                </div>
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">Assign Class</label>
                  <select value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold text-[#2D1F54] outline-none shadow-xs">
                    <option>Toddler Nido</option>
                    <option>Casa Primary A</option>
                    <option>Casa Primary B</option>
                  </select>
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">Primary Guardian Name</label>
                  <input value={form.guardianName} onChange={(e) => setForm({ ...form, guardianName: e.target.value })} placeholder="Father / Mother full name" className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold outline-none shadow-xs" />
                </div>
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">WhatsApp / Parent App Mobile</label>
                  <input value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold outline-none shadow-xs" />
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <label className="text-xs font-extrabold text-[#5F4F83]">Allergies & Medical Notes (Field-Level Protected)</label>
                <input value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold outline-none shadow-xs" />
                <p className="text-[11px] font-semibold text-[#6D5D93] mt-1.5">Note: Vaccination records are intentionally omitted per Launch v1 scope.</p>
              </div>
            )}
            {step === 4 && (
              <div className="flex flex-wrap gap-3">
                {['Birth Certificate.pdf', 'Parent ID Proof.pdf', 'Signed Consent.pdf'].map((d) => (
                  <div key={d} className="px-4 py-2.5 rounded-full bg-white text-xs font-extrabold text-[#2B7A4B] clay-card flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3E9D62]" /> {d}
                  </div>
                ))}
              </div>
            )}
            {step === 5 && (
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5F4F83]">Auto-Assigned Term Fee Plan</label>
                <select value={form.feePlan} onChange={(e) => setForm({ ...form, feePlan: e.target.value })} className="w-full px-3.5 py-2.5 rounded-2xl bg-white text-sm font-semibold outline-none shadow-xs">
                  <option>Casa Primary A (₹6,500/mo + ₹12,000 Term)</option>
                  <option>Toddler Nido (₹5,500/mo + ₹10,000 Term)</option>
                </select>
              </div>
            )}
            {step === 6 && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label className="text-xs font-extrabold text-[#5F4F83]">Assign Smart Card / RFID ID</label>
                  <input value={form.rfidCardId} onChange={(e) => setForm({ ...form, rfidCardId: e.target.value })} className="block mt-1 px-3.5 py-2.5 rounded-2xl bg-white text-sm font-mono font-extrabold outline-none shadow-xs" />
                </div>
                <div className="text-xs text-[#2B7A4B] font-extrabold flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-xs">
                  <CreditCard className="w-4 h-4" /> Ready to pair with Entrance Reader #1
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => pushSyncToast('Admission saved as Draft', 'Admissions')}
              className="px-4 py-2 rounded-full bg-[#F5F0FE] text-xs font-extrabold text-[#5B478F]"
            >
              Save as Draft
            </button>
            <div className="flex gap-2">
              {step > 1 && (
                <button onClick={() => setStep((s) => s - 1)} className="px-4 py-2 rounded-full bg-white clay-card text-xs font-extrabold text-[#33274D]">
                  Back
                </button>
              )}
              {step < 6 ? (
                <button onClick={() => setStep((s) => s + 1)} className="px-5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn">
                  Next Step →
                </button>
              ) : (
                <button onClick={handleSubmit} className="px-5 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn">
                  Complete Enrollment & Issue RFID
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admissions Pipeline — 4 Pastel 3D Clay Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { stage: 'Enquiry' as const, bg: 'bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE]', pill: 'clay-icon-sky' },
          { stage: 'Interview' as const, bg: 'bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6]', pill: 'clay-icon-butter' },
          { stage: 'Admitted' as const, bg: 'bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2]', pill: 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' },
          { stage: 'Rejected' as const, bg: 'bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC]', pill: 'clay-icon-peach' },
        ].map(({ stage, bg, pill }) => {
          const items = admissions.filter((a) => a.stage === stage);
          return (
            <div key={stage} className={`rounded-[26px] ${bg} p-4 clay-card border border-white/90 space-y-3`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#2D1F54]">{stage}</span>
                <span className={`w-7 h-7 rounded-full ${pill} text-white text-xs font-extrabold flex items-center justify-center`}>{items.length}</span>
              </div>
              {items.length === 0 ? (
                <div className="text-xs font-semibold text-[#7A6D99] py-4 text-center">No entries</div>
              ) : (
                items.map((lead) => (
                  <div key={lead.id} className="p-3.5 rounded-[20px] bg-white/95 clay-card border border-white space-y-1">
                    <div className="text-sm font-extrabold text-[#2D1F54]">{lead.childName}</div>
                    <div className="text-[11px] font-bold text-[#64558A]">{lead.targetClass} · {lead.parentName}</div>
                    <div className="text-[10px] font-semibold text-[#7A6D99]">{lead.phone} · {lead.date}</div>
                    <p className="text-[11px] font-medium text-[#544675] pt-1">{lead.notes}</p>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 4. Student Master List & Digital Profile
export const AdminStudentsScreen: React.FC = () => {
  const { students, fees, updateStudentProfile } = useApp();
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [selectedId, setSelectedId] = useState<string>(students[0]?.id || 'stu-1');
  const [editingAllergy, setEditingAllergy] = useState(false);
  const [allergyDraft, setAllergyDraft] = useState('');

  const filtered = students.filter(
    (s) =>
      (classFilter === 'All' || s.className === classFilter) &&
      (s.name.toLowerCase().includes(query.toLowerCase()) || s.rfidCardId.toLowerCase().includes(query.toLowerCase()))
  );
  const active = students.find((s) => s.id === selectedId) || students[0];
  const activeDue = fees.filter((f) => f.studentId === active.id && f.status === 'Due').reduce((s, f) => s + f.amount, 0);

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Student Master List & Digital Profile</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Single source of truth per child · Click any row to edit</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 clay-card">
            <Search className="w-4 h-4 text-[#7F5CEB]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or RFID..."
              className="text-xs font-semibold text-[#2D1F54] outline-none bg-transparent w-44"
            />
          </div>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-white/95 clay-card text-xs font-extrabold text-[#2D1F54] outline-none"
          >
            <option value="All">All Classes</option>
            <option value="Casa Primary A">Casa Primary A</option>
            <option value="Toddler Nido">Toddler Nido</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Table */}
        <div className="xl:col-span-2 montessori-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Class</th>
                  <th className="py-3.5 px-4">RFID Smart Card</th>
                  <th className="py-3.5 px-4">Today</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EEFA] text-xs">
                {filtered.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`cursor-pointer transition-colors ${
                      selectedId === s.id ? 'bg-[#F5EFFF]' : 'hover:bg-[#FAF7FF]'
                    }`}
                  >
                    <td className="py-3 px-4 font-extrabold text-[#2D1F54]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-xl text-white font-extrabold text-[11px] flex items-center justify-center shadow-xs" style={{ backgroundColor: s.avatarColor }}>
                          {s.initials}
                        </span>
                        <div>
                          <div>{s.name}</div>
                          <div className="text-[10px] font-semibold text-[#7A6D99]">{s.guardianName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#64558A]">{s.className}</td>
                    <td className="py-3 px-4 font-mono text-[11px] font-bold text-[#2D1F54]">{s.rfidCardId}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${
                        s.attendanceToday.status === 'Present' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : 'clay-icon-butter'
                      }`}>
                        {s.attendanceToday.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F5F0FE] text-[#5B478F]">{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Full Digital Profile Panel */}
        <div className="montessori-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl text-white font-extrabold flex items-center justify-center shadow-sm" style={{ backgroundColor: active.avatarColor }}>
                {active.initials}
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#2D1F54]">{active.name}</h2>
                <div className="text-xs font-semibold text-[#6D5D93]">{active.className} · DOB {active.dob}</div>
              </div>
            </div>
            <button
              onClick={() => updateStudentProfile(active.id, { status: active.status === 'Active' ? 'Transferred' : 'Active' })}
              className="px-3 py-1.5 rounded-full clay-icon-peach text-white text-[10px] font-extrabold active:scale-95"
            >
              {active.status === 'Active' ? 'Deactivate / Transfer' : 'Reactivate'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-[20px] bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC] clay-card border border-white">
              <div className="text-[10px] font-bold text-[#64558A]">Smart Card</div>
              <div className="font-mono font-extrabold text-[#2D1F54] mt-0.5">{active.rfidCardId}</div>
            </div>
            <div className="p-3 rounded-[20px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] clay-card border border-white">
              <div className="text-[10px] font-bold text-[#7A545E]">Fee Balance Due</div>
              <div className="font-extrabold text-[#D84C5B] mt-0.5">₹{activeDue.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div className="text-xs space-y-1 bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE] rounded-[20px] p-3.5 clay-card border border-white">
            <div className="font-extrabold text-[#243B5E] mb-1">Family & Guardian</div>
            <div>Primary: <strong>{active.guardianName}</strong> ({active.guardianRelation})</div>
            <div>Phone: +91 {active.parentPhone}</div>
            <div>Address: {active.address}</div>
          </div>

          <div className="text-xs space-y-1.5 bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC] rounded-[20px] p-3.5 clay-card border border-white">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-[#3D2531] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#D8516B]" /> Medical & Allergies
              </span>
              <button
                onClick={() => {
                  setEditingAllergy(!editingAllergy);
                  setAllergyDraft(active.allergies);
                }}
                className="px-2.5 py-1 rounded-full bg-white text-[10.5px] font-extrabold text-[#D8516B] shadow-xs flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            {editingAllergy ? (
              <div className="flex gap-1.5">
                <input value={allergyDraft} onChange={(e) => setAllergyDraft(e.target.value)} className="flex-1 px-3 py-1.5 rounded-full bg-white text-xs outline-none shadow-xs" />
                <button
                  onClick={() => {
                    updateStudentProfile(active.id, { allergies: allergyDraft });
                    setEditingAllergy(false);
                  }}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold"
                >
                  Save
                </button>
              </div>
            ) : (
              <div>Blood: <strong>{active.bloodGroup}</strong> · Allergies: <strong className="text-[#C83B4A]">{active.allergies}</strong></div>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-extrabold text-[#2D1F54]">Document Vault</div>
            {active.documents.length === 0 ? (
              <div className="text-xs font-medium text-[#7A6D99]">No documents uploaded yet.</div>
            ) : (
              active.documents.map((d) => (
                <div key={d.id} className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-[#F7F3FD] clay-inset text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#2D1F54]"><FileText className="w-3.5 h-3.5 text-[#7F5CEB]" /> {d.name}</span>
                  <span className="text-[10px] font-bold text-[#6D5D93]">{d.type}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Staff Master List & Profile
export const AdminStaffScreen: React.FC = () => {
  const { staff, addStaffMember } = useApp();
  const [selectedId, setSelectedId] = useState(staff[0]?.id || 'stf-1');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Assistant Montessori Guide');
  const [assignedClass, setAssignedClass] = useState('Casa Primary B');
  const [phone, setPhone] = useState('98401 99112');
  const [rfid, setRfid] = useState('RFID-STF-025');

  const active = staff.find((s) => s.id === selectedId) || staff[0];

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Staff Master List & HR Profile</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Qualifications, certifications, Smart Card RFID & class assignment</p>
        </div>
        <button onClick={() => setShowAdd((v) => !v)} className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95">
          <Plus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      {showAdd && (
        <div className="montessori-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <input value={assignedClass} onChange={(e) => setAssignedClass(e.target.value)} placeholder="Assigned Class" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <input value={rfid} onChange={(e) => setRfid(e.target.value)} placeholder="Smart Card ID" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-mono font-bold outline-none" />
          <button
            onClick={() => {
              if (!name.trim()) return;
              addStaffMember({ name: name.trim(), role, assignedClass, phone, email: `${name.split(' ')[0].toLowerCase()}@thulirmontessori.in`, rfidCardId: rfid, baseSalary: 25000, deductions: 0 });
              setName('');
              setShowAdd(false);
            }}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
          >
            Save Staff
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 montessori-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Staff Member</th>
                <th className="py-3.5 px-4">Class / Dept</th>
                <th className="py-3.5 px-4">RFID Card</th>
                <th className="py-3.5 px-4">Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EEFA]">
              {staff.map((st) => (
                <tr key={st.id} onClick={() => setSelectedId(st.id)} className={`cursor-pointer transition-colors ${selectedId === st.id ? 'bg-[#F5EFFF]' : 'hover:bg-[#FAF7FF]'}`}>
                  <td className="py-3 px-4 font-extrabold text-[#2D1F54]">
                    <div>{st.name}</div>
                    <div className="text-[10px] font-semibold text-[#7A6D99]">{st.role}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#64558A]">{st.assignedClass}</td>
                  <td className="py-3 px-4 font-mono text-[11px] font-bold">{st.rfidCardId}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${st.status === 'Present' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : 'clay-icon-butter'}`}>
                      {st.status} {st.punchIn ? `(${st.punchIn})` : ''}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>
        </div>

        <div className="montessori-card p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl text-white font-extrabold flex items-center justify-center shadow-sm" style={{ backgroundColor: active.avatarColor }}>
              {active.initials}
            </div>
            <div>
              <h2 className="font-extrabold text-base text-[#2D1F54]">{active.name}</h2>
              <div className="text-xs font-semibold text-[#6D5D93]">{active.role} · {active.assignedClass}</div>
            </div>
          </div>
          <div className="text-xs space-y-1 bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC] p-3.5 rounded-[20px] clay-card border border-white">
            <div>Email: <strong>{active.email}</strong></div>
            <div>Phone: +91 {active.phone}</div>
            <div>Smart Card: <strong className="font-mono">{active.rfidCardId}</strong></div>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-[#2D1F54]">Qualifications & Certifications</div>
            {active.qualifications.map((q) => (
              <div key={q.id} className="p-3 rounded-[18px] bg-[#F7F3FD] clay-inset text-xs">
                <div className="font-extrabold text-[#2D1F54]">{q.title}</div>
                <div className="text-[10.5px] font-semibold text-[#64558A]">{q.institution} ({q.year}) · {q.docName}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. Staff Leave Approval (3D Claymorphic Pastel UI)
export const AdminLeaveApprovalScreen: React.FC = () => {
  const { leaves, staff, decideLeave } = useApp();
  const [commentMap, setCommentMap] = useState<Record<string, string>>({});

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Staff Leave Approval Queue</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Approve or reject in 1 click · Staff auto-notified in Teacher App & WhatsApp</p>
      </div>

      <div className="space-y-3.5">
        {leaves.map((lv) => {
          const member = staff.find((s) => s.id === lv.staffId);
          return (
            <div key={lv.id} className="montessori-card p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[#2D1F54]">{lv.staffName}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-[#F5F0FE] text-[#5B478F]">{lv.leaveType} ({lv.days}d)</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold text-white ${
                    lv.status === 'Approved' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : lv.status === 'Rejected' ? 'clay-icon-peach' : 'clay-icon-butter'
                  }`}>
                    {lv.status}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#64558A]">{lv.fromDate} → {lv.toDate} · Reason: <strong className="text-[#2D1F54]">{lv.reason}</strong></div>
                {member && (
                  <div className="text-[11px] font-bold text-[#7A6D99]">
                    Balance: Casual {member.leaveBalance.casual} · Sick {member.leaveBalance.sick} · Earned {member.leaveBalance.earned}
                  </div>
                )}
              </div>

              {lv.status === 'Pending' ? (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={commentMap[lv.id] || ''}
                    onChange={(e) => setCommentMap({ ...commentMap, [lv.id]: e.target.value })}
                    placeholder="Optional comment..."
                    className="px-3.5 py-2 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none"
                  />
                  <button
                    onClick={() => decideLeave(lv.id, 'Approved', commentMap[lv.id] || 'Approved by Principal')}
                    className="px-4 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1 active:scale-95"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => decideLeave(lv.id, 'Rejected', commentMap[lv.id] || 'Please reschedule')}
                    className="px-4 py-2 rounded-full clay-icon-peach text-white text-xs font-extrabold flex items-center gap-1 active:scale-95"
                  >
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              ) : (
                <div className="text-xs font-semibold text-[#6D5D93] italic bg-[#F7F3FD] px-3.5 py-1.5 rounded-full">{lv.adminComment}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 7. Performance Reviews (3D Claymorphic Pastel UI)
export const AdminPerformanceReviewsScreen: React.FC = () => {
  const { staff, addStaffReview } = useApp();
  const [staffId, setStaffId] = useState(staff[0]?.id || 'stf-1');
  const [pedagogy, setPedagogy] = useState(5);
  const [punctuality, setPunctuality] = useState(5);
  const [comm, setComm] = useState(5);
  const [comments, setComments] = useState('');

  const selected = staff.find((s) => s.id === staffId) || staff[0];

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Staff Performance Reviews</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Periodic structured evaluations · Saved directly to Staff & Teacher Profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card p-5 space-y-4">
          <h2 className="text-lg font-extrabold text-[#2D1F54]">+ New Periodic Review (Q3 2026)</h2>
          <select value={staffId} onChange={(e) => setStaffId(e.target.value)} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none">
            {staff.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
          </select>

          {[
            { label: 'Montessori Pedagogy & Environment', val: pedagogy, set: setPedagogy },
            { label: 'Punctuality & Reliability', val: punctuality, set: setPunctuality },
            { label: 'Parent Communication & Warmth', val: comm, set: setComm },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#33274D]">{row.label}</span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => row.set(n)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                      n <= row.val ? 'clay-icon-butter text-white' : 'bg-[#F5F1FC] text-[#B7AACF] clay-inset'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <textarea
            rows={3}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Qualitative observations & growth goals..."
            className="w-full p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs outline-none"
          />
          <button
            onClick={() => {
              addStaffReview(staffId, pedagogy, punctuality, comm, comments || 'Consistent Montessori excellence.');
              setComments('');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
          >
            Save Performance Review
          </button>
        </div>

        <div className="montessori-card p-5 space-y-3">
          <h2 className="text-lg font-extrabold text-[#2D1F54]">Review History — {selected.name}</h2>
          {selected.reviews.length === 0 ? (
            <div className="text-xs font-semibold text-[#7A6D99] py-6 text-center">No completed reviews yet for this staff member.</div>
          ) : (
            selected.reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-[22px] bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white space-y-1.5 text-xs">
                <div className="flex justify-between font-extrabold text-[#2D1F54]">
                  <span>{r.period} · {r.date}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2F7D4E] shadow-xs">Avg ★ {((r.pedagogyRating + r.punctualityRating + r.parentCommRating) / 3).toFixed(1)}</span>
                </div>
                <p className="text-[#4E3912] font-medium">“{r.comments}”</p>
                <div className="text-[11px] font-bold text-[#856527]">Pedagogy {r.pedagogyRating}/5 · Punctuality {r.punctualityRating}/5 · Parent Comm {r.parentCommRating}/5</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
