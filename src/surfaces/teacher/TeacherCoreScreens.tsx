import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  Megaphone,
  Mic,
  NotebookPen,
  Plus,
  Radio,
  Sparkles,
  User,
  Utensils,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import { MONTESSORI_AREAS } from '../../store/seedData';
import { BrandLeafMark, MasteryBadge, MealBadge, MontessoriPhotoArt } from '../../components/shared/Visuals';
import { MealStatus, MontessoriArea } from '../../types';

const MEAL_CYCLE: Record<MealStatus, MealStatus> = {
  'Ate well': 'Partially',
  Partially: 'Not much',
  'Not much': 'Ate well',
};

// 1. Login / Punch In (3D Claymorphic Reference Model — All Content & Workflows Preserved)
export const TeacherLoginScreen: React.FC = () => {
  const { language, setLanguage, activeTeacherId, teacherPunchIn, setTeacherLoggedIn, setTeacherScreen } = useApp();
  const t = useT(language);
  const [staffId, setStaffId] = useState('STF-KAVITHA-01');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [tapping, setTapping] = useState(false);

  const handleRfidTap = () => {
    setTapping(true);
    setTimeout(() => {
      teacherPunchIn(activeTeacherId);
      setTapping(false);
      setTeacherLoggedIn(true);
      setTeacherScreen('home');
    }, 550);
  };

  const handlePinLogin = () => {
    teacherPunchIn(activeTeacherId);
    setTeacherLoggedIn(true);
    setTeacherScreen('home');
  };

  return (
    <div className="min-h-full bg-[#F5F2EF] px-4 pt-3 pb-5 flex flex-col justify-between relative overflow-hidden">
      {/* Top Bar: School Mark + EN / தமிழ் Toggle */}
      <div className="flex items-center justify-between mb-1 z-10">
        <div className="flex items-center gap-2">
          <BrandLeafMark className="w-7 h-7" />
          <div>
            <div className="text-[11px] font-extrabold text-[#2C241E] leading-tight">{t('schoolName')}</div>
            <div className="text-[9.5px] font-semibold text-[#64748B]">Teacher Companion App</div>
          </div>
        </div>
        <div className="inline-flex rounded-full bg-white/90 p-0.5 border border-[#E4DDD4] shadow-xs">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
              language === 'en' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-[#6B5E54]'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
              language === 'ta' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-[#6B5E54]'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Main 3D Claymorphic Hero + Card Stack */}
      <div className="flex-1 flex flex-col justify-center">
        {/* Bold Royal Blue Heading */}
        <div className="text-center mb-1.5 mt-1">
          <h1
            className="text-[24px] font-extrabold tracking-tight text-[#1D54D8] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('teacherPunchTitle')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C667A] mt-0.5 leading-snug px-2">
            {t('teacherPunchSubtitle')}
          </p>
        </div>

        {/* Peeking 3D Montessori Teacher with books, apple & wooden globe */}
        <div className="relative z-10 -mb-1.5 px-2 select-none pointer-events-none">
          <img
            src="/teacher-login-hero.png"
            alt="Friendly 3D Montessori teacher checking in with smart ID badge and classroom materials"
            className="w-full h-auto object-contain mx-auto max-h-[146px]"
          />
        </div>

        {/* Elevated Puffy 3D White Form Card */}
        <div
          className="relative z-20 rounded-[28px] bg-gradient-to-b from-[#FFFFFF] to-[#F7F5F2] p-4 border border-white space-y-3"
          style={{
            boxShadow:
              '0 -4px 16px rgba(44, 36, 30, 0.06), 0 18px 36px -8px rgba(30, 58, 138, 0.16), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
          }}
        >
          {/* RFID Smart Card Tap Button (3D Tactile Dashed Card) */}
          <button
            onClick={handleRfidTap}
            className={`w-full tap-target py-3 px-3.5 rounded-[22px] border-2 border-dashed flex items-center gap-3 text-left transition-all active:scale-[0.98] ${
              tapping
                ? 'bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] border-[#1D4ED8] text-white'
                : 'bg-[#EEF4FF] border-[#60A5FA] text-[#1E3A8A] hover:bg-[#E0ECFF]'
            }`}
            style={{
              boxShadow: tapping
                ? '0 8px 18px rgba(37, 99, 235, 0.35)'
                : 'inset 0 2px 5px rgba(37, 99, 235, 0.08)',
            }}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                tapping
                  ? 'bg-white/25 text-white'
                  : 'bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white shadow-md'
              }`}
            >
              <Radio className={`w-5 h-5 ${tapping ? 'animate-ping' : ''}`} />
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-xs leading-tight">
                {tapping ? 'Reading RFID Card...' : t('tapSmartCard')}
              </div>
              <div className="text-[10px] font-semibold opacity-80 truncate mt-0.5">
                Card ID: RFID-STF-011 · Login + Punch-In
              </div>
            </div>
          </button>

          {/* Divider: Or use 4-digit Staff PIN */}
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-[#E2E8F0]" />
            <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#64748B]">
              {t('pinFallback')}
            </span>
            <div className="h-px flex-1 bg-[#E2E8F0]" />
          </div>

          {/* 3D Pill Input 1: Staff ID / Mobile */}
          <div
            className="flex items-center rounded-full bg-[#F3F4F8] p-1.5 pr-4 border border-white"
            style={{
              boxShadow: 'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            <div
              className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
              style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
            >
              <User className="w-4 h-4" />
            </div>
            <input
              value={staffId}
              onChange={(e) => setStaffId(e.target.value)}
              placeholder="Staff ID or Mobile"
              className="ml-3 w-full text-xs font-extrabold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
            />
          </div>

          {/* 3D Pill Input 2: 4-digit Staff PIN */}
          <div
            className="flex items-center rounded-full bg-[#F3F4F8] p-1.5 pr-3 border border-white"
            style={{
              boxShadow: 'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            <div
              className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
              style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
            >
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPin ? 'text' : 'password'}
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="4-digit Staff PIN (e.g. 1234)"
              className="ml-3 w-full text-xs font-extrabold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent tracking-wider"
            />
            <button
              type="button"
              onClick={() => setShowPin((v) => !v)}
              className="p-1.5 text-[#64748B] hover:text-[#1D54D8]"
              aria-label="Toggle PIN visibility"
            >
              {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary 3D Glossy Blue Pill CTA Button */}
          <button
            onClick={handlePinLogin}
            className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-xs flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
            style={{
              boxShadow: '0 5px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
            }}
          >
            <span>Log In & Punch Attendance</span>
            <ArrowRight className="w-4 h-4 stroke-[2.8]" />
          </button>
        </div>
      </div>

      <p className="text-[10px] text-center text-[#64748B] font-semibold mt-3">
        Offline-tolerant queue · Instant Management WhatsApp Attendance Alert
      </p>
    </div>
  );
};

// 2. Teacher Home Dashboard (3D Claymorphic Soft Pastel UI — All Workflows & Content Preserved)
export const TeacherHomeScreen: React.FC = () => {
  const { language, students, staff, activeTeacherId, conferences, setTeacherScreen } = useApp();
  const t = useT(language);
  const me = staff.find((s) => s.id === activeTeacherId) || staff[0];
  const myStudents = students.filter((s) => s.className === 'Casa Primary A');
  const presentCount = myStudents.filter((s) => s.attendanceToday.status === 'Present').length;
  const unmarkedCount = myStudents.filter((s) => s.attendanceToday.status === 'Unmarked').length;
  const pct = Math.round((presentCount / Math.max(1, myStudents.length)) * 100);
  const pendingConfs = conferences.filter((c) => c.status === 'Requested' || c.status === 'Scheduled').length;

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-3.5 pb-6 space-y-4">
      {/* Top Bar: Teacher Avatar + Class Title + Broadcast Circle Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl clay-icon-purple text-white font-extrabold text-xs flex items-center justify-center shrink-0">
            {me.initials}
          </div>
          <div className="min-w-0">
            <div className="text-[10.5px] font-extrabold text-[#2F7D4E] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Punched In {me.punchIn || '08:12 AM'}
            </div>
            <h1
              className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
            >
              Casa Primary A
            </h1>
          </div>
        </div>
        <button
          onClick={() => setTeacherScreen('broadcast')}
          className="w-10 h-10 rounded-full bg-white clay-card text-[#7F5CEB] flex items-center justify-center active:scale-95 transition-transform shrink-0"
          title="Class Broadcast"
        >
          <Megaphone className="w-4 h-4" />
        </button>
      </div>

      {/* Pastel Lavender 3D Clay Hero Banner (Teacher + Live Class Attendance %) */}
      <button
        onClick={() => setTeacherScreen('attendance')}
        className="w-full relative rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] pt-3.5 px-3.5 pb-0 clay-card clay-card-hover border border-white/80 text-left overflow-hidden active:scale-[0.99]"
      >
        <div className="flex items-end gap-2.5">
          {/* Friendly 3D Teacher Artwork sitting cleanly along bottom rim */}
          <div className="w-[104px] shrink-0 -ml-1 select-none pointer-events-none">
            <img
              src="/teacher-login-hero.png"
              alt={me.name}
              className="w-full h-auto object-contain drop-shadow-[0_6px_10px_rgba(74,52,130,0.18)]"
            />
          </div>

          <div className="flex-1 min-w-0 pb-3.5 pt-0.5 z-10">
            <div className="text-[11px] font-bold text-[#533D88] truncate">
              {me.name} · {myStudents.length} Children
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span
                className="text-[28px] font-extrabold text-[#2D1F54] leading-none"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
              >
                {pct}%
              </span>
              <span className="text-[10.5px] font-bold text-[#5C498B]">Today’s Attendance</span>
            </div>
            <div className="text-[10.5px] font-semibold text-[#5C498B] mt-1">
              {presentCount} Present · {unmarkedCount} Unmarked (RFID)
            </div>
            <span className="mt-2.5 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-[11px] font-extrabold clay-pill-btn inline-flex items-center gap-1">
              <span>Review</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Cute 3D Clay Potted Sprout Plant Accent */}
        <svg viewBox="0 0 46 56" className="w-8 h-10 absolute right-2 bottom-1 opacity-95 pointer-events-none" aria-hidden="true">
          <ellipse cx="23" cy="48" rx="12" ry="7" fill="#E8C7A5" />
          <path d="M12 40 L34 40 L31 52 Q23 55 15 52 Z" fill="#F2D4B3" stroke="#E0BC96" strokeWidth="1" />
          <ellipse cx="23" cy="40" rx="11" ry="3.5" fill="#D5AF86" />
          <path d="M23 39 V22" stroke="#539A52" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="15" cy="27" rx="8" ry="4.5" transform="rotate(-28 15 27)" fill="#6EC264" />
          <ellipse cx="31" cy="25" rx="8" ry="4.5" transform="rotate(26 31 25)" fill="#58AE53" />
          <ellipse cx="23" cy="17" rx="5.5" ry="8" fill="#7BD16F" />
        </svg>
      </button>

      {/* 2x2 Pastel 3D Clay Quick Action Grid (Lavender, Peach, Butter, Sky) */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setTeacherScreen('attendance')}
          className="rounded-[24px] bg-gradient-to-b from-[#F4EEFF] to-[#EAE0FC] p-4 text-left space-y-2 tap-target clay-card clay-card-hover active:scale-[0.98] border border-white/90"
        >
          <span className="w-11 h-11 rounded-2xl clay-icon-purple text-white flex items-center justify-center">
            <ClipboardCheck className="w-5 h-5" />
          </span>
          <div className="text-sm font-extrabold text-[#2D1F54]">{t('markAttendance')}</div>
          <div className="text-[11px] font-semibold text-[#64558A]">Confirm RFID punches</div>
        </button>

        <button
          onClick={() => setTeacherScreen('observations')}
          className="rounded-[24px] bg-gradient-to-b from-[#FFF0EB] to-[#FCE2DA] p-4 text-left space-y-2 tap-target clay-card clay-card-hover active:scale-[0.98] border border-white/90"
        >
          <span className="w-11 h-11 rounded-2xl clay-icon-peach text-white flex items-center justify-center">
            <NotebookPen className="w-5 h-5" />
          </span>
          <div className="text-sm font-extrabold text-[#3D2531]">{t('addObservation')}</div>
          <div className="text-[11px] font-semibold text-[#7A545E]">Voice, text or photo</div>
        </button>

        <button
          onClick={() => setTeacherScreen('daily-entry')}
          className="rounded-[24px] bg-gradient-to-b from-[#FFF8E1] to-[#FDEEC4] p-4 text-left space-y-2 tap-target clay-card clay-card-hover active:scale-[0.98] border border-white/90"
        >
          <span className="w-11 h-11 rounded-2xl clay-icon-butter text-white flex items-center justify-center">
            <Utensils className="w-5 h-5" />
          </span>
          <div className="text-sm font-extrabold text-[#4E3912]">{t('dailyReportShort')}</div>
          <div className="text-[11px] font-semibold text-[#856527]">1-tap meals & notes</div>
        </button>

        <button
          onClick={() => setTeacherScreen('gallery-upload')}
          className="rounded-[24px] bg-gradient-to-b from-[#EEF6FF] to-[#DFEEFE] p-4 text-left space-y-2 tap-target clay-card clay-card-hover active:scale-[0.98] border border-white/90"
        >
          <span className="w-11 h-11 rounded-2xl clay-icon-sky text-white flex items-center justify-center">
            <ImagePlus className="w-5 h-5" />
          </span>
          <div className="text-sm font-extrabold text-[#243B5E]">{t('galleryUpload')}</div>
          <div className="text-[11px] font-semibold text-[#4B688F]">Share moments live</div>
        </button>
      </div>

      {/* Fastest Montessori Tracker Direct Banner — Plush Purple 3D Feature Strip */}
      <button
        onClick={() => setTeacherScreen('montessori-tracker')}
        className="w-full rounded-[24px] p-3.5 bg-gradient-to-r from-[#B39CF0] via-[#C1ADF5] to-[#D1C1FA] clay-card clay-card-hover border border-white/75 flex items-center justify-between gap-2 text-left active:scale-[0.99]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-white drop-shadow-xs">{t('montessoriTracker')}</div>
            <div className="text-[10.5px] font-semibold text-white/90 truncate">
              1-tap Introduced → Practicing → Mastered
            </div>
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-white/95 text-[#5C3EC9] text-[10.5px] font-extrabold shrink-0 shadow-xs">
          Open →
        </span>
      </button>

      {/* Pending Tasks */}
      <div>
        <h2
          className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83] mb-2.5 px-0.5"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          {t('pendingTasks')}
        </h2>
        <div className="space-y-2.5">
          {unmarkedCount > 0 && (
            <button
              onClick={() => setTeacherScreen('attendance')}
              className="w-full rounded-[22px] bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] p-3.5 clay-card clay-card-hover border border-white flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl clay-icon-butter text-white flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <span className="text-xs font-extrabold text-[#4E3912] truncate">
                  {unmarkedCount} children not punched in yet
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white text-[10.5px] font-extrabold text-[#B87D14] shadow-xs shrink-0">
                Mark →
              </span>
            </button>
          )}
          <button
            onClick={() => setTeacherScreen('conferences')}
            className="w-full rounded-[22px] bg-white p-3.5 clay-card clay-card-hover border border-white flex items-center justify-between gap-2"
          >
            <span className="text-xs font-extrabold text-[#2D1F54]">🗓 {pendingConfs} parent conference(s) pending</span>
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FE] text-[10.5px] font-extrabold text-[#6D4BD8] shrink-0">
              View →
            </span>
          </button>
          <button
            onClick={() => setTeacherScreen('work-cycle')}
            className="w-full rounded-[22px] bg-white p-3.5 clay-card clay-card-hover border border-white flex items-center justify-between gap-2"
          >
            <span className="text-xs font-extrabold text-[#2D1F54]">🪵 Log morning Work Cycle completions</span>
            <span className="px-2.5 py-1 rounded-full bg-[#EEF6FF] text-[10.5px] font-extrabold text-[#2E7AD1] shrink-0">
              Log →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Classroom Attendance (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherAttendanceScreen: React.FC = () => {
  const {
    language,
    students,
    updateStudentAttendance,
    markAllClassPresent,
    rfidCutoffTime,
    setTeacherScreen,
    pushSyncToast,
  } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A');
  const unmarked = classStudents.filter((s) => s.attendanceToday.status === 'Unmarked');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setTeacherScreen('home')}
            className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1
              className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
            >
              Classroom Attendance
            </h1>
            <p className="text-[11px] font-semibold text-[#5C498B] truncate">Casa Primary A · Pre-filled via RFID</p>
          </div>
        </div>
        <button
          onClick={() => markAllClassPresent('Casa Primary A')}
          className="px-3 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-[10.5px] font-extrabold clay-pill-btn active:scale-95 flex items-center gap-1 shrink-0"
        >
          <CheckCheck className="w-3.5 h-3.5" /> {t('markAllPresent')}
        </button>
      </div>

      {/* Auto-absent banner */}
      {unmarked.length > 0 && (
        <div className="rounded-[22px] p-3.5 bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white flex items-center gap-2.5 text-xs text-[#7E570E]">
          <span className="w-8 h-8 rounded-xl clay-icon-butter text-white flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </span>
          <span className="font-semibold">
            <strong>{unmarked.length} child(ren)</strong> without Smart Card punch will auto-mark Absent after {rfidCutoffTime}.
          </span>
        </div>
      )}

      {/* Roster */}
      <div className="space-y-2.5">
        {classStudents.map((stu) => {
          const isPresent = stu.attendanceToday.status === 'Present';
          const isAbsent = stu.attendanceToday.status === 'Absent';
          return (
            <div
              key={stu.id}
              className="rounded-[24px] bg-white p-3.5 clay-card border border-white flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-10 h-10 rounded-2xl text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: stu.avatarColor }}
                >
                  {stu.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#2D1F54] truncate">{stu.name}</div>
                  <div className="text-[11px] font-semibold text-[#6D5D93] flex items-center gap-1">
                    {stu.attendanceToday.source === 'RFID' && (
                      <span className="inline-flex items-center gap-1 text-[#2F7D4E] font-bold">
                        <CreditCard className="w-3 h-3" /> {stu.attendanceToday.punchIn}
                      </span>
                    )}
                    {stu.attendanceToday.status === 'Unmarked' && (
                      <span className="text-[#C28412] font-bold">No card tap yet</span>
                    )}
                    {isAbsent && <span className="text-[#D84C5B] font-bold">Marked Absent</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => updateStudentAttendance(stu.id, 'Present', 'Manual')}
                  className={`tap-target px-3.5 rounded-full text-xs font-extrabold active:scale-95 transition-all ${
                    isPresent
                      ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white clay-pill-btn'
                      : 'bg-[#F5F1FC] text-[#6D5D93] clay-inset'
                  }`}
                >
                  P
                </button>
                <button
                  onClick={() => updateStudentAttendance(stu.id, 'Absent', 'Manual')}
                  className={`tap-target px-3.5 rounded-full text-xs font-extrabold active:scale-95 transition-all ${
                    isAbsent
                      ? 'clay-icon-peach text-white'
                      : 'bg-[#F5F1FC] text-[#6D5D93] clay-inset'
                  }`}
                >
                  A
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => {
          pushSyncToast('Casa Primary A attendance submitted — synced to Parent & Admin apps', 'Live Sync');
          setTeacherScreen('home');
        }}
        className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white font-extrabold text-sm clay-pill-btn active:scale-[0.98] transition-transform"
      >
        {t('submit')} Attendance & Sync Parents
      </button>
    </div>
  );
};

// 5. Daily Activity Entry (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherDailyEntryScreen: React.FC = () => {
  const { language, students, updateDailyReport, applyNoteToClass, setTeacherScreen } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A');
  const [commonNote, setCommonNote] = useState('');
  const [voiceActiveId, setVoiceActiveId] = useState<string | null>(null);

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setTeacherScreen('home')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            Daily Activity Entry
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Tap meal badge to cycle · Instant parent diary sync</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center shrink-0">
          <Utensils className="w-4 h-4" />
        </span>
      </div>

      {/* Apply to All Bar */}
      <div className="rounded-[24px] bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] p-3.5 clay-card border border-white space-y-2">
        <div className="text-[11px] font-extrabold text-[#4E3912]">Apply Common Note to Whole Class</div>
        <div className="flex gap-2">
          <input
            value={commonNote}
            onChange={(e) => setCommonNote(e.target.value)}
            placeholder="e.g., Enjoyed garden seed planting today!"
            className="flex-1 px-3.5 py-2.5 rounded-full bg-white/95 clay-inset text-xs font-medium text-[#2D1F54] outline-none"
          />
          <button
            onClick={() => {
              if (!commonNote.trim()) return;
              applyNoteToClass('Casa Primary A', commonNote.trim());
              setCommonNote('');
            }}
            className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn shrink-0 active:scale-95"
          >
            {t('applyToAll')}
          </button>
        </div>
      </div>

      {/* Roster Quick-Tap Meal & Note Cards */}
      <div className="space-y-3">
        {classStudents.map((stu) => (
          <div key={stu.id} className="rounded-[24px] bg-white p-3.5 clay-card border border-white space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-9 h-9 rounded-2xl text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs"
                  style={{ backgroundColor: stu.avatarColor }}
                >
                  {stu.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#2D1F54] truncate">{stu.name}</div>
                  <div className="text-[10.5px] font-semibold text-[#7A6D99]">Arrival: {stu.attendanceToday.punchIn || 'Pending'}</div>
                </div>
              </div>
              <button
                onClick={() => updateDailyReport(stu.id, MEAL_CYCLE[stu.dailyReport.meal])}
                className="active:scale-95 transition-transform shrink-0"
                title="Tap to cycle meal state"
              >
                <MealBadge meal={stu.dailyReport.meal} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input
                value={stu.dailyReport.teacherNote}
                onChange={(e) => updateDailyReport(stu.id, stu.dailyReport.meal, e.target.value)}
                placeholder="Add quick diary note..."
                className="flex-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#33274D] outline-none"
              />
              <button
                onClick={() => {
                  setVoiceActiveId(stu.id);
                  setTimeout(() => {
                    updateDailyReport(
                      stu.id,
                      stu.dailyReport.meal,
                      `${stu.name.split(' ')[0]} had a joyful, focused morning work cycle and shared kindly with friends.`
                    );
                    setVoiceActiveId(null);
                  }, 500);
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition-all ${
                  voiceActiveId === stu.id
                    ? 'clay-icon-peach text-white animate-pulse'
                    : 'bg-[#FFF0EB] text-[#E65C4A] clay-card'
                }`}
                title="Voice-to-text"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 6. Montessori Tracker Entry (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherMontessoriTrackerScreen: React.FC = () => {
  const { language, students, activities, cycleMontessoriActivity, setTeacherScreen } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A' || s.id === 'stu-2');
  const [selectedStudentId, setSelectedStudentId] = useState('stu-1');
  const [selectedArea, setSelectedArea] = useState<MontessoriArea>('Practical Life');

  const filtered = activities.filter((a) => a.studentId === selectedStudentId && a.area === selectedArea);

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setTeacherScreen('my-class')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('montessoriTracker')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Tap chip to cycle status · Auto-syncs to Parent App</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
      </div>

      {/* Child Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 pt-0.5 px-0.5">
        {classStudents.map((s) => {
          const active = selectedStudentId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSelectedStudentId(s.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-extrabold shrink-0 flex items-center gap-1.5 transition-all active:scale-95 ${
                active
                  ? 'clay-icon-peach text-white'
                  : 'bg-white text-[#33274D] clay-card border border-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current opacity-75" />
              {s.name.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* 7 Development Area Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 pt-0.5 px-0.5">
        {MONTESSORI_AREAS.map((area) => {
          const active = selectedArea === area;
          return (
            <button
              key={area}
              onClick={() => setSelectedArea(area)}
              className={`px-3.5 py-2 rounded-full text-[11px] font-extrabold shrink-0 transition-all active:scale-95 ${
                active
                  ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                  : 'bg-white text-[#5F4F83] clay-card border border-white'
              }`}
            >
              {t(area)}
            </button>
          );
        })}
      </div>

      {/* Single-Tap Cycling Activity List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 text-center text-xs font-semibold text-[#6D5D93] clay-card border border-white">
            No {selectedArea} activities assigned to this child yet.
          </div>
        ) : (
          filtered.map((act) => (
            <div
              key={act.id}
              className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#2D1F54] truncate">
                  {language === 'ta' ? act.nameTa : act.name}
                </div>
                <div className="text-[11px] font-semibold text-[#7A6D99] mt-0.5">
                  Auto-stamped: {act.updatedDate}
                </div>
              </div>
              <button
                onClick={() => cycleMontessoriActivity(act.id)}
                className="shrink-0 tap-target flex items-center"
                title="Tap to advance Introduced → Practicing → Mastered"
              >
                <MasteryBadge status={act.status} interactive />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="rounded-[22px] p-3.5 bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] clay-card border border-white text-[11px] text-[#2B7A4B] font-bold">
        💡 Try tapping a chip above, then switch to the <strong>Parent App → Progress</strong> tab to see it update instantaneously!
      </div>
    </div>
  );
};

// 7. Observation Journal (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherObservationScreen: React.FC = () => {
  const { language, students, observations, addObservation, setTeacherScreen } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A' || s.id === 'stu-2');
  const [composerOpen, setComposerOpen] = useState(true);
  const [taggedIds, setTaggedIds] = useState<string[]>(['stu-1']);
  const [area, setArea] = useState<MontessoriArea>('Practical Life');
  const [text, setText] = useState('');
  const [hasVoice, setHasVoice] = useState(false);
  const [photoTheme, setPhotoTheme] = useState<'wood' | 'garden' | 'art' | 'beads' | undefined>(undefined);

  const toggleTag = (id: string) => {
    setTaggedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSave = () => {
    if (!text.trim() || taggedIds.length === 0) return;
    addObservation({
      studentIds: taggedIds,
      area,
      text: text.trim(),
      hasVoice,
      photoTheme,
      teacherName: 'Ms. Kavitha R.',
    });
    setText('');
    setHasVoice(false);
    setPhotoTheme(undefined);
    setComposerOpen(false);
  };

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setTeacherScreen('home')}
            className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1
              className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
            >
              {t('observationJournal')}
            </h1>
            <p className="text-[11px] font-semibold text-[#5C498B] truncate">Capture moments before they fade</p>
          </div>
        </div>
        <button
          onClick={() => setComposerOpen((v) => !v)}
          className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95 flex items-center gap-1 shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> New
        </button>
      </div>

      {composerOpen && (
        <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
          <div className="text-xs font-extrabold text-[#2D1F54]">Tag Child(ren)</div>
          <div className="flex flex-wrap gap-1.5">
            {classStudents.map((s) => {
              const active = taggedIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleTag(s.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1 transition-all active:scale-95 ${
                    active
                      ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white clay-pill-btn'
                      : 'bg-[#F5F1FC] text-[#5F4F83] clay-inset'
                  }`}
                >
                  {active && <Check className="w-3 h-3" />} {s.name.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-extrabold text-[#2D1F54]">Development Area</div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {MONTESSORI_AREAS.map((a) => (
              <button
                key={a}
                onClick={() => setArea(a)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 transition-all ${
                  area === a
                    ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                    : 'bg-[#F5F1FC] text-[#5F4F83]'
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="relative">
            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Speak or type what you observed..."
              className="w-full p-3.5 pr-12 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
            />
            <button
              onClick={() => {
                setHasVoice(true);
                setText('Independently selected the Sandpaper Letters tray, traced three vowels smoothly, and returned the box neatly to the shelf.');
              }}
              className="absolute right-2.5 bottom-2.5 w-9 h-9 rounded-full clay-icon-peach text-white flex items-center justify-center active:scale-95"
              title="Voice-to-text dictation"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setPhotoTheme(photoTheme ? undefined : 'art')}
              className={`px-3.5 py-2.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 active:scale-95 ${
                photoTheme
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white clay-pill-btn'
                  : 'bg-[#EEF6FF] text-[#24598A] clay-card'
              }`}
            >
              <Camera className="w-3.5 h-3.5" /> {photoTheme ? 'Photo Attached ✓' : 'Attach Photo'}
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
            >
              Save to Portfolio
            </button>
          </div>
        </div>
      )}

      {/* Recent Observations */}
      <div className="space-y-3">
        {observations.map((obs) => (
          <div key={obs.id} className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full clay-icon-purple text-white text-[10px] font-extrabold">{obs.area}</span>
              <span className="text-[10.5px] font-bold text-[#7A6D99] bg-[#F5F1FC] px-2.5 py-0.5 rounded-full">{obs.date} · {obs.time}</span>
            </div>
            <p className="text-xs font-medium text-[#33274D] leading-relaxed">{obs.text}</p>
            {obs.photoTheme && (
              <div className="rounded-[20px] overflow-hidden shadow-xs">
                <MontessoriPhotoArt theme={obs.photoTheme} className="h-28 w-full" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
