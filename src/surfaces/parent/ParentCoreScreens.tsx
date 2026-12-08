import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Image,
  Mic,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Utensils,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import { MONTESSORI_AREAS } from '../../store/seedData';
import { MasteryBadge, MealBadge, MontessoriPhotoArt, BrandLeafMark } from '../../components/shared/Visuals';
import { MontessoriArea } from '../../types';

// 1. Login / OTP Verification (3D Claymorphic Reference Model + Thulir Montessori OTP Flow)
export const ParentLoginScreen: React.FC = () => {
  const { language, setLanguage, setParentLoggedIn, setParentScreen, pushSyncToast } = useApp();
  const t = useT(language);
  const [phone, setPhone] = useState('98401 23456');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (!otpSent || timer <= 0) return;
    const id = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [otpSent, timer]);

  const handleSendOtp = () => {
    setOtpSent(true);
    setTimer(30);
    setTimeout(() => {
      setOtp(['4', '8', '2', '9', '1', '6']);
    }, 650);
  };

  const handleVerify = () => {
    setParentLoggedIn(true);
    setParentScreen('home');
    pushSyncToast('Signed in via OTP · 2 children linked (Aarav & Meera)', 'Parent App');
  };

  return (
    <div className="min-h-full bg-[#F5F2EF] px-4 pt-3 pb-5 flex flex-col justify-between relative overflow-hidden">
      {/* Top Bar: Subtle School Mark + EN / தமிழ் Toggle */}
      <div className="flex items-center justify-between mb-1 z-10">
        <div className="flex items-center gap-2">
          <BrandLeafMark className="w-7 h-7" />
          <div className="text-[11px] font-bold text-[#2C241E] leading-tight">
            {t('schoolName')}
          </div>
        </div>
        <div className="inline-flex rounded-full bg-white/90 p-0.5 border border-[#E4DDD4] shadow-xs">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
              language === 'en'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'text-[#6B5E54]'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
              language === 'ta'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'text-[#6B5E54]'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Main 3D Claymorphic Hero + Card Stack */}
      <div className="flex-1 flex flex-col justify-center">
        {/* Bold Blue Welcome Back Title (Crown removed per user request) */}
        <div className="text-center mb-3 mt-2">
          <h1
            className="text-[29px] font-extrabold tracking-tight text-[#1D54D8] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {language === 'ta' ? 'மீண்டும் வருக' : 'Welcome Back'}
          </h1>
          <p className="text-xs font-semibold text-[#5C667A] mt-1">
            {language === 'ta'
              ? 'துளிர் மாண்டிசோரி · OTP மூலம் தொடரவும்'
              : 'Login to continue your child’s journey'}
          </p>
        </div>

        {/* Peeking 3D Montessori School Kids + ABC Blocks & Book sitting flush on top of card */}
        <div className="relative z-10 -mb-2 px-1 select-none pointer-events-none">
          <img
            src="/login-hero.png"
            alt="Cheerful 3D Montessori school children with wooden ABC blocks and book"
            className="w-full h-auto object-contain mx-auto max-h-[195px]"
          />
        </div>

        {/* Elevated Puffy 3D White Form Card */}
        <div
          className="relative z-20 rounded-[28px] bg-gradient-to-b from-[#FFFFFF] to-[#F7F5F2] p-5 border border-white"
          style={{
            boxShadow:
              '0 -4px 16px rgba(44, 36, 30, 0.06), 0 18px 36px -8px rgba(30, 58, 138, 0.16), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
          }}
        >
          {!otpSent ? (
            <div className="space-y-4">
              {/* Single Clean 3D Pill Input: Registered Mobile Number (No password box) */}
              <div
                className="flex items-center rounded-full bg-[#F3F4F8] p-1.5 pr-4 border border-white"
                style={{
                  boxShadow: 'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255,255,255,0.9)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                  style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                >
                  <Phone className="w-4 h-4" />
                </div>
                <span className="ml-3 mr-2 text-xs font-extrabold text-[#475569] border-r border-[#CBD5E1] pr-2">
                  +91
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('mobilePlaceholder')}
                  className="w-full text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
                />
              </div>

              {/* Primary 3D Glossy Blue Pill CTA Button */}
              <button
                onClick={handleSendOtp}
                className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
                style={{
                  boxShadow: '0 5px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
                }}
              >
                <span>{t('sendOtp')}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </button>

              {/* Soft Divider + Trust Chips */}
              <div className="pt-2">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="h-px flex-1 bg-[#E2E8F0]" />
                  <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                    {language === 'ta' ? 'பாதுகாப்பான பெற்றோர் அணுகல்' : 'Thulir Parent Access'}
                  </span>
                  <div className="h-px flex-1 bg-[#E2E8F0]" />
                </div>
                <div className="flex items-center justify-center gap-4">
                  {[
                    { icon: '👶', label: 'Multi-Child' },
                    { icon: '🔐', label: 'OTP Only' },
                    { icon: '🌐', label: 'EN & தமிழ்' },
                  ].map((b) => (
                    <div
                      key={b.label}
                      className="flex flex-col items-center gap-1"
                    >
                      <span
                        className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-base"
                        style={{ boxShadow: '0 4px 10px rgba(15, 23, 42, 0.08)' }}
                      >
                        {b.icon}
                      </span>
                      <span className="text-[9.5px] font-bold text-[#64748B]">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#475569] font-medium">
                  {t('otpSentTo')} <strong className="text-[#1E293B]">+91 {phone}</strong>
                </span>
                <button
                  onClick={() => setOtpSent(false)}
                  className="text-[#2563EB] font-bold hover:underline"
                >
                  Edit
                </button>
              </div>

              <div className="grid grid-cols-6 gap-1.5">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    value={digit}
                    maxLength={1}
                    onChange={(e) => {
                      const next = [...otp];
                      next[i] = e.target.value.replace(/\D/, '');
                      setOtp(next);
                    }}
                    className="h-11 text-center text-base font-extrabold bg-[#F3F4F8] border-2 border-[#93C5FD] focus:border-[#2563EB] rounded-2xl text-[#1E293B] outline-none"
                    style={{ boxShadow: 'inset 0 2px 4px rgba(15,23,42,0.06)' }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 text-[#16A34A] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t('autoReadHint')}
                </span>
                <button
                  disabled={timer > 0}
                  onClick={() => setTimer(30)}
                  className={`font-bold ${timer > 0 ? 'text-[#94A3B8]' : 'text-[#2563EB]'}`}
                >
                  {t('resendOtp')} {timer > 0 ? `(${timer}s)` : ''}
                </button>
              </div>

              <button
                onClick={handleVerify}
                className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
                style={{
                  boxShadow: '0 5px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
                }}
              >
                <span>{t('verifyOtp')}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-[10.5px] text-center text-[#64748B] font-semibold mt-3">
        {t('schoolTagline')} · Secure Parent Portal
      </p>
    </div>
  );
};

// 2. Home / Today (3D Claymorphic Soft Pastel UI — All Content & Workflows Preserved)
export const ParentHomeScreen: React.FC = () => {
  const {
    language,
    students,
    activeChildId,
    setActiveChildId,
    notices,
    fees,
    setParentScreen,
    pushSyncToast,
  } = useApp();
  const t = useT(language);
  const [refreshing, setRefreshing] = useState(false);

  const familyChildren = students.filter((s) => s.parentPhone === '98401 23456');
  const child = familyChildren.find((c) => c.id === activeChildId) || familyChildren[0];
  const latestNotice = notices[0];
  const unreadCount = notices.filter((n) => !n.read).length;
  const dueTotal = fees
    .filter((f) => f.studentId === child.id && f.status === 'Due')
    .reduce((sum, f) => sum + f.amount, 0);

  const childAvatarSrc = child.id === 'stu-2' ? '/avatar-meera.png' : '/avatar-aarav.png';

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      pushSyncToast('All today cards synced live', 'Parent App');
    }, 550);
  };

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-3.5 pb-6 space-y-4">
      {/* Top Bar: Dashboard Title + 3D Clay Circular Refresh & Bell Buttons */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl clay-icon-purple text-white font-extrabold text-xs flex items-center justify-center">
            {child.initials}
          </div>
          <span
            className="text-lg font-extrabold text-[#33274D] tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('home')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            title="Pull to refresh"
            className="w-10 h-10 rounded-full bg-white clay-card flex items-center justify-center text-[#6D5B97] hover:text-[#7F5CEB] active:scale-95 transition-transform"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-[#7F5CEB]' : ''}`} />
          </button>
          <button
            onClick={() => setParentScreen('notices')}
            className="relative w-10 h-10 rounded-full bg-white clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-b from-[#FF8B8B] to-[#EE5D6C] text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm border border-white">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 3D Claymorphic Lavender Greeting Hero Banner (Inspired by Reference Image 1) */}
      <div className="relative rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] pt-3.5 px-3.5 pb-0 clay-card overflow-hidden border border-white/80">
        <div className="flex items-end gap-2.5">
          {/* 3D Child Character sitting along banner floor */}
          <div className="w-[96px] shrink-0 -ml-1 select-none pointer-events-none">
            <img
              src={childAvatarSrc}
              alt={child.name}
              className="w-full h-auto object-contain drop-shadow-[0_6px_10px_rgba(74,52,130,0.2)]"
            />
          </div>

          {/* Greeting + Child Name + Class + Pill Action */}
          <div className="flex-1 min-w-0 pb-3.5 pt-0.5 z-10">
            <div className="text-[11px] font-bold text-[#533D88] flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-[#F59E0B] fill-[#FBBF24]" />
              <span>{t('goodMorning')}!</span>
            </div>
            <h1
              className="text-[18px] font-extrabold text-[#2D1F54] leading-tight truncate mt-0.5"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
            >
              {language === 'ta' ? child.tamilName : child.name}
            </h1>
            <div className="text-[11px] font-semibold text-[#5C498B] mt-0.5">
              {child.className} · {child.ageLabel}
            </div>
            <button
              onClick={() => setParentScreen('daily-report')}
              className="mt-2.5 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-[11px] font-extrabold clay-pill-btn active:scale-95 transition-transform inline-flex items-center gap-1"
            >
              <span>{t('dailyReport')}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Cute 3D Clay Sprout Plant Accent (Bottom-Right Corner) */}
        <svg viewBox="0 0 46 56" className="w-9 h-11 absolute right-2 bottom-1 opacity-95 pointer-events-none" aria-hidden="true">
          <ellipse cx="23" cy="48" rx="12" ry="7" fill="#E8C7A5" />
          <path d="M12 40 L34 40 L31 52 Q23 55 15 52 Z" fill="#F2D4B3" stroke="#E0BC96" strokeWidth="1" />
          <ellipse cx="23" cy="40" rx="11" ry="3.5" fill="#D5AF86" />
          <path d="M23 39 V22" stroke="#539A52" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="15" cy="27" rx="8" ry="4.5" transform="rotate(-28 15 27)" fill="#6EC264" />
          <ellipse cx="31" cy="25" rx="8" ry="4.5" transform="rotate(26 31 25)" fill="#58AE53" />
          <ellipse cx="23" cy="17" rx="5.5" ry="8" fill="#7BD16F" />
        </svg>
      </div>

      {/* Multi-Child Switcher Pill (Claymorphic Track + Elevated White Pill) */}
      {familyChildren.length > 1 && (
        <div className="flex items-center gap-1.5 bg-[#EFEAFA] p-1.5 rounded-full clay-inset border border-white/70">
          {familyChildren.map((c) => {
            const active = c.id === child.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveChildId(c.id)}
                className={`flex-1 py-2 px-3 rounded-full text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
                  active
                    ? 'bg-white text-[#33274D] clay-card'
                    : 'text-[#6D5D93] hover:text-[#33274D]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full shadow-xs" style={{ backgroundColor: c.avatarColor }} />
                <span>{language === 'ta' ? c.tamilName.split(' ')[0] : c.name.split(' ')[0]}</span>
                <span className="text-[10px] font-semibold opacity-70">({c.className.split(' ')[0]})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Notice Ticker (Soft Pastel Buttercream Clay Card) */}
      {latestNotice && (
        <button
          onClick={() => setParentScreen('notices')}
          className="w-full text-left flex items-center gap-2.5 px-3.5 py-2.5 rounded-[20px] bg-gradient-to-r from-[#FEF6DB] to-[#FFF9E8] clay-card clay-card-hover border border-white active:scale-[0.99]"
        >
          <span className="px-2.5 py-1 rounded-full clay-icon-butter text-white text-[10px] font-extrabold uppercase shrink-0">
            {latestNotice.category}
          </span>
          <span className="text-xs font-bold text-[#3D2E57] truncate flex-1">
            {language === 'ta' ? latestNotice.titleTa : latestNotice.title}
          </span>
          <ChevronRight className="w-4 h-4 text-[#B87D14] shrink-0" />
        </button>
      )}

      {/* Today's Status Cards (Pastel Lavender & Peach 3D Clay Tiles) */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2
            className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('todaysSnapshot')}
          </h2>
          <span className="text-[11px] font-bold text-[#4A8D62] flex items-center gap-1 bg-[#EBF7EF] px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4A8D62] animate-soft-pulse" /> Live Sync
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Attendance Card — Pastel Lavender Clay */}
          <button
            onClick={() => setParentScreen('attendance')}
            className="rounded-[24px] bg-gradient-to-b from-[#F4EEFF] to-[#EAE0FC] p-3.5 text-left clay-card clay-card-hover border border-white/90"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <span
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs ${
                  child.attendanceToday.status === 'Present'
                    ? 'bg-white text-[#2F7D4E]'
                    : 'bg-white text-[#C94A4A]'
                }`}
              >
                {child.attendanceToday.status === 'Present' ? t('present') : t('absent')}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[#33274D]">{t('attendance')}</div>
            <div className="text-[11px] font-semibold text-[#64558A] mt-1">
              {child.attendanceToday.punchIn ? `${t('inTime')}: ${child.attendanceToday.punchIn}` : 'Not punched yet'}
            </div>
            {child.attendanceToday.punchOut && (
              <div className="text-[11px] font-semibold text-[#64558A]">{t('outTime')}: {child.attendanceToday.punchOut}</div>
            )}
          </button>

          {/* Meal & Nap Card — Pastel Peach Clay */}
          <button
            onClick={() => setParentScreen('daily-report')}
            className="rounded-[24px] bg-gradient-to-b from-[#FFF0EB] to-[#FCE2DA] p-3.5 text-left clay-card clay-card-hover border border-white/90"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center">
                <Utensils className="w-5 h-5" />
              </span>
              <ChevronRight className="w-4 h-4 text-[#C66B5A]" />
            </div>
            <div className="text-xs font-extrabold text-[#3D2531] mb-1.5">{t('meal')} & {t('nap')}</div>
            <MealBadge
              meal={child.dailyReport.meal}
              label={
                child.dailyReport.meal === 'Ate well'
                  ? t('ateWell')
                  : child.dailyReport.meal === 'Partially'
                  ? t('partially')
                  : t('notMuch')
              }
            />
            {child.dailyReport.napEnabled && (
              <div className="text-[10.5px] font-semibold text-[#7A545E] mt-1.5 truncate">🌙 {child.dailyReport.nap}</div>
            )}
          </button>
        </div>

        {/* Daily Activity Report — Plush White 3D Clay Card */}
        <button
          onClick={() => setParentScreen('daily-report')}
          className="mt-3 w-full rounded-[24px] bg-white p-4 text-left clay-card clay-card-hover border border-white"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-extrabold text-[#33274D]">{t('dailyReport')}</span>
            <span className="text-[11px] font-extrabold text-[#7F5CEB]">Open Timeline →</span>
          </div>
          <p className="text-xs text-[#64558A] line-clamp-2 leading-relaxed">
            “{language === 'ta' ? child.dailyReport.teacherNoteTa : child.dailyReport.teacherNote}”
          </p>
        </button>
      </div>

      {/* Plain-Language Progress Note — Soft Buttercream-Sky 3D Clay Card */}
      <div className="rounded-[24px] p-4 bg-gradient-to-br from-[#FEF8E2] via-[#FAF6EC] to-[#EAF3FE] clay-card border border-white">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-7 h-7 rounded-xl clay-icon-butter text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-extrabold text-[#33274D]">{t('aiInsightTitle')}</span>
        </div>
        <p className="text-xs text-[#544675] leading-relaxed">
          {language === 'ta' ? child.aiSummaryTa : child.aiSummaryEn}
        </p>
      </div>

      {/* Quick Actions — 4 Pastel 3D Clay Tiles (Peach, Sky, Lavender, Butter) */}
      <div>
        <h2
          className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83] mb-2.5 px-0.5"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          {t('quickActions')}
        </h2>
        <div className="grid grid-cols-4 gap-2.5">
          <button
            onClick={() => setParentScreen('fees')}
            className="rounded-[22px] bg-gradient-to-b from-[#FFF0EB] to-[#FCE2DA] p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target clay-card clay-card-hover active:scale-95 relative border border-white/90"
          >
            {dueTotal > 0 && (
              <span className="absolute -top-2 -right-1 px-2 py-0.5 rounded-full bg-gradient-to-b from-[#FF8B8B] to-[#E54D5D] text-white text-[9.5px] font-extrabold shadow-sm border border-white">
                ₹{(dueTotal / 1000).toFixed(1)}k
              </span>
            )}
            <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </span>
            <span className="text-[10.5px] font-extrabold text-[#3D2531] text-center leading-tight">{t('payFee')}</span>
          </button>

          <button
            onClick={() => setParentScreen('gallery')}
            className="rounded-[22px] bg-gradient-to-b from-[#EEF6FF] to-[#DFEEFE] p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target clay-card clay-card-hover active:scale-95 border border-white/90"
          >
            <span className="w-10 h-10 rounded-2xl clay-icon-sky text-white flex items-center justify-center">
              <Image className="w-4 h-4" />
            </span>
            <span className="text-[10.5px] font-extrabold text-[#243B5E] text-center leading-tight">{t('viewGallery')}</span>
          </button>

          <button
            onClick={() => setParentScreen('progress')}
            className="rounded-[22px] bg-gradient-to-b from-[#F4EEFF] to-[#EAE0FC] p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target clay-card clay-card-hover active:scale-95 border border-white/90"
          >
            <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
            <span className="text-[10.5px] font-extrabold text-[#33274D] text-center leading-tight">{t('viewProgress')}</span>
          </button>

          <button
            onClick={() => setParentScreen('events')}
            className="rounded-[22px] bg-gradient-to-b from-[#FFF8E1] to-[#FDEEC4] p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target clay-card clay-card-hover active:scale-95 border border-white/90"
          >
            <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
            <span className="text-[10.5px] font-extrabold text-[#4E3912] text-center leading-tight">{t('events')}</span>
          </button>
        </div>
      </div>

      {/* Child Portfolio — Plush 3D Lavender Bottom Feature Banner (Matches Reference Image 1 Bottom Strip) */}
      <button
        onClick={() => setParentScreen('portfolio')}
        className="w-full rounded-[24px] bg-gradient-to-r from-[#B39CF0] via-[#C1ADF5] to-[#D1C1FA] p-3.5 flex items-center justify-between gap-2.5 clay-card clay-card-hover active:scale-[0.99] border border-white/70"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 rounded-2xl clay-icon-butter text-xl flex items-center justify-center shrink-0">
            ⭐
          </span>
          <div className="text-left min-w-0">
            <div className="text-xs font-extrabold text-white drop-shadow-xs">{t('childPortfolio')}</div>
            <div className="text-[10.5px] font-semibold text-white/90 truncate">
              Observations, photos & milestone badges
            </div>
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-white/90 text-[#5C3EC9] text-[10.5px] font-extrabold shrink-0 shadow-xs">
          Explore
        </span>
      </button>
    </div>
  );
};

// 3. Attendance View
export const ParentAttendanceScreen: React.FC = () => {
  const { language, students, activeChildId, setParentScreen } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const [monthIdx, setMonthIdx] = useState(0); // 0 = Aug 2026, -1 = Jul 2026
  const [selectedDay, setSelectedDay] = useState('2026-08-07');

  const months = [
    { label: 'July 2026', pct: 95, present: 21, absent: 1, holiday: 2 },
    { label: 'August 2026', pct: 92, present: 11, absent: 1, holiday: 2 },
  ];
  const activeMonth = months[monthIdx === 0 ? 1 : 0];

  const days = Array.from({ length: 28 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-08-${String(dayNum).padStart(2, '0')}`;
    const rec = child.attendanceHistory.find((h) => h.date === dateStr);
    const status =
      dateStr === '2026-08-07'
        ? child.attendanceToday.status === 'Present'
          ? 'Present'
          : 'Absent'
        : rec?.status || (dayNum % 7 === 1 || dayNum % 7 === 2 ? 'Holiday' : dayNum > 12 ? undefined : 'Present');
    return {
      dayNum,
      dateStr,
      status,
      punchIn: dateStr === '2026-08-07' ? child.attendanceToday.punchIn : rec?.punchIn || (status === 'Present' ? '08:50 AM' : undefined),
      punchOut: dateStr === '2026-08-07' ? child.attendanceToday.punchOut : rec?.punchOut || (status === 'Present' ? '01:05 PM' : undefined),
    };
  });

  const selected = days.find((d) => d.dateStr === selectedDay) || days[6];

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setParentScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('attendance')}</h1>
          <p className="text-xs text-[#6B5E54]">{child.name} · Smart Card Verified</p>
        </div>
      </div>

      {/* Monthly Summary Card */}
      <div className="montessori-card rounded-2xl p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-[#6B5E54] font-medium">{activeMonth.label} Attendance</div>
          <div className="font-display text-3xl font-bold text-[#4A7C59] mt-0.5">{activeMonth.pct}%</div>
          <div className="flex gap-3 mt-1.5 text-[11px] font-semibold">
            <span className="text-[#4A7C59]">● {activeMonth.present} {t('present')}</span>
            <span className="text-[#C94A4A]">● {activeMonth.absent} {t('absent')}</span>
            <span className="text-[#7B5EA7]">● {activeMonth.holiday} {t('holiday')}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMonthIdx(-1)}
            className="w-9 h-9 rounded-xl bg-[#F4EFE6] flex items-center justify-center text-[#2C241E]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMonthIdx(0)}
            className="w-9 h-9 rounded-xl bg-[#F4EFE6] flex items-center justify-center text-[#2C241E]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="montessori-card rounded-2xl p-4">
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-[#9A8D82] mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((d) => {
            const isSel = d.dateStr === selectedDay;
            const bg =
              d.status === 'Present'
                ? 'bg-[#E9F4EC] text-[#326141]'
                : d.status === 'Absent'
                ? 'bg-[#FCECE9] text-[#B34331]'
                : d.status === 'Holiday'
                ? 'bg-[#F1ECF8] text-[#6B4E96]'
                : 'bg-[#F7F4EE] text-[#9A8D82]';
            return (
              <button
                key={d.dateStr}
                onClick={() => setSelectedDay(d.dateStr)}
                className={`h-10 rounded-xl text-xs font-bold flex flex-col items-center justify-center transition-all ${bg} ${
                  isSel ? 'ring-2 ring-[#C86446] scale-105' : ''
                }`}
              >
                {d.dayNum}
                {d.dateStr === '2026-08-07' && <span className="w-1 h-1 rounded-full bg-[#C86446] mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Detail */}
      <div className="montessori-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold text-[#2C241E]">Selected Date: {selected.dateStr}</div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F4EFE6] text-[#2C241E]">
            {selected.status || 'Upcoming'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#FAF7F2] p-3 border border-[#EAE1D3]">
            <div className="text-[11px] text-[#6B5E54] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#4A7C59]" /> Punch-In Time
            </div>
            <div className="text-base font-bold text-[#2C241E] mt-1">{selected.punchIn || '—'}</div>
          </div>
          <div className="rounded-xl bg-[#FAF7F2] p-3 border border-[#EAE1D3]">
            <div className="text-[11px] text-[#6B5E54] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C86446]" /> Punch-Out Time
            </div>
            <div className="text-base font-bold text-[#2C241E] mt-1">{selected.punchOut || 'In Campus'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Daily Activity Report
export const ParentDailyReportScreen: React.FC = () => {
  const { language, students, activeChildId, setParentScreen } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const [selectedDate, setSelectedDate] = useState('2026-08-07');

  const isToday = selectedDate === '2026-08-07';

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setParentScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('dailyReport')}</h1>
            <p className="text-xs text-[#6B5E54]">Digital Montessori Diary · {child.name}</p>
          </div>
        </div>
      </div>

      {/* Date Picker Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { d: '2026-08-07', label: 'Today · 7 Aug' },
          { d: '2026-08-06', label: 'Thu · 6 Aug' },
          { d: '2026-08-05', label: 'Wed · 5 Aug' },
        ].map((item) => (
          <button
            key={item.d}
            onClick={() => setSelectedDate(item.d)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 border transition-all ${
              selectedDate === item.d
                ? 'bg-[#C86446] text-white border-[#C86446]'
                : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Vertical Timeline (Most recent first) */}
      <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E3D7C5]">
        {/* Teacher's Note */}
        <div className="relative montessori-card rounded-2xl p-4">
          <span className="absolute -left-[21px] top-4 w-3 h-3 rounded-full bg-[#C86446] ring-4 ring-[#FAF7F2]" />
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-[#2C241E]">📝 Teacher’s Note of the Day</span>
            <span className="text-[11px] text-[#9A8D82]">12:45 PM</span>
          </div>
          <p className="text-xs text-[#2C241E] leading-relaxed mb-3">
            {isToday
              ? language === 'ta'
                ? child.dailyReport.teacherNoteTa
                : child.dailyReport.teacherNote
              : 'Enjoyed botany leaf sorting and sang Tamil circle songs happily with friends.'}
          </p>
          {isToday && child.dailyReport.hasPhoto && <MontessoriPhotoArt theme="wood" className="h-32 w-full" />}
        </div>

        {/* Nap */}
        {child.dailyReport.napEnabled && (
          <div className="relative montessori-card rounded-2xl p-4">
            <span className="absolute -left-[21px] top-4 w-3 h-3 rounded-full bg-[#7B5EA7] ring-4 ring-[#FAF7F2]" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#2C241E]">🌙 Rest / Nap Time</span>
              <span className="text-[11px] text-[#9A8D82]">11:45 AM</span>
            </div>
            <p className="text-xs text-[#6B5E54] mt-1">{isToday ? child.dailyReport.nap : '40 mins peaceful rest'}</p>
          </div>
        )}

        {/* Meal */}
        <div className="relative montessori-card rounded-2xl p-4">
          <span className="absolute -left-[21px] top-4 w-3 h-3 rounded-full bg-[#D99B26] ring-4 ring-[#FAF7F2]" />
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-[#2C241E]">🥣 Snack & Meal</span>
            <MealBadge meal={isToday ? child.dailyReport.meal : 'Ate well'} />
          </div>
          <p className="text-xs text-[#6B5E54]">{isToday ? child.dailyReport.mealDetail : 'Millet pongal & fresh papaya cubes'}</p>
        </div>

        {/* Arrival */}
        <div className="relative montessori-card rounded-2xl p-4">
          <span className="absolute -left-[21px] top-4 w-3 h-3 rounded-full bg-[#4A7C59] ring-4 ring-[#FAF7F2]" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#2C241E]">🏫 Arrival at Campus</span>
            <span className="text-xs font-bold text-[#4A7C59]">{isToday ? child.dailyReport.arrival : '08:50 AM'}</span>
          </div>
          <p className="text-[11px] text-[#6B5E54] mt-0.5">Verified via RFID Smart Card ({child.rfidCardId})</p>
        </div>
      </div>
    </div>
  );
};

// 5. Learning Progress (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentProgressScreen: React.FC = () => {
  const { language, students, activeChildId, activities, setParentScreen } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const [selectedArea, setSelectedArea] = useState<MontessoriArea>('Practical Life');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const childActivities = activities.filter((a) => a.studentId === child.id);
  const areaActivities = childActivities.filter((a) => a.area === selectedArea);

  const masteredCount = childActivities.filter((a) => a.status === 'Mastered').length;
  const practicingCount = childActivities.filter((a) => a.status === 'Practicing').length;
  const introducedCount = childActivities.filter((a) => a.status === 'Introduced').length;

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-4 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1
            className="text-xl font-extrabold text-[#2D1F54] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('progress')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] mt-0.5">
            Montessori mastery journey — no grades or marks
          </p>
        </div>
        <button
          onClick={() => setParentScreen('portfolio')}
          className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95 transition-transform shrink-0"
        >
          Portfolio →
        </button>
      </div>

      {/* Progress-over-time Dots Visual (Plush White Clay Card + 3 Pastel Tiles) */}
      <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
        <div className="text-xs font-extrabold text-[#2D1F54]">Development Journey Snapshot</div>
        <div className="flex items-center gap-2 flex-wrap">
          {childActivities.map((a) => (
            <span
              key={a.id}
              title={`${a.name}: ${a.status}`}
              className={`w-4 h-4 rounded-full transition-all shadow-xs ${
                a.status === 'Mastered'
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'
                  : a.status === 'Practicing'
                  ? 'clay-icon-butter'
                  : 'clay-icon-sky'
              }`}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-[20px] bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE] py-2.5 clay-card border border-white">
            <div className="text-base font-extrabold text-[#24598A]">{introducedCount}</div>
            <div className="text-[10.5px] font-bold text-[#46709B]">{t('introduced')}</div>
          </div>
          <div className="rounded-[20px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] py-2.5 clay-card border border-white">
            <div className="text-base font-extrabold text-[#B2760E]">{practicingCount}</div>
            <div className="text-[10.5px] font-bold text-[#9A6A18]">{t('practicing')}</div>
          </div>
          <div className="rounded-[20px] bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2] py-2.5 clay-card border border-white">
            <div className="text-base font-extrabold text-[#2B7A4B]">{masteredCount}</div>
            <div className="text-[10.5px] font-bold text-[#3B7D56]">{t('mastered')}</div>
          </div>
        </div>
      </div>

      {/* 7 Montessori Development Area Tabs — 3D Clay Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 pt-0.5 px-0.5">
        {MONTESSORI_AREAS.map((area) => {
          const active = selectedArea === area;
          return (
            <button
              key={area}
              onClick={() => setSelectedArea(area)}
              className={`px-3.5 py-2 rounded-full text-xs font-extrabold shrink-0 transition-all active:scale-95 ${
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

      {/* Activities List */}
      <div className="space-y-3">
        {areaActivities.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 text-center text-xs font-semibold text-[#6D5D93] clay-card border border-white">
            New {t(selectedArea)} materials will be introduced soon this term.
          </div>
        ) : (
          areaActivities.map((act) => {
            const expanded = expandedId === act.id;
            return (
              <button
                key={act.id}
                onClick={() => setExpandedId(expanded ? null : act.id)}
                className="w-full text-left rounded-[24px] bg-white p-4 clay-card clay-card-hover border border-white transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold text-[#2D1F54]">
                      {language === 'ta' ? act.nameTa : act.name}
                    </div>
                    <div className="text-[11px] font-semibold text-[#7A6D99] mt-0.5">Updated {act.updatedDate}</div>
                  </div>
                  <MasteryBadge
                    status={act.status}
                    label={
                      act.status === 'Introduced'
                        ? t('introduced')
                        : act.status === 'Practicing'
                        ? t('practicing')
                        : t('mastered')
                    }
                  />
                </div>
                {expanded && (
                  <div className="mt-3 pt-3 border-t border-[#F3EEFA] space-y-2 text-xs">
                    <div className="flex gap-4 text-[11px] font-semibold text-[#6D5D93]">
                      <span>Introduced: <strong className="text-[#2D1F54]">{act.introducedDate}</strong></span>
                      {act.masteredDate && <span>Mastered: <strong className="text-[#2F7D4E]">{act.masteredDate}</strong></span>}
                    </div>
                    <p className="text-[#33274D] font-medium bg-[#F7F3FD] clay-inset rounded-2xl p-3">
                      “{act.teacherComment}”
                    </p>
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Individual Learning Plan (ILP) Read-Only Summary Card */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#F5EFFF] via-[#FAF6FC] to-[#FFF9E6] p-4 clay-card border border-white space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-[#2D1F54]">🌱 Individual Learning Plan (ILP)</div>
          <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#6D4BD8] shadow-xs">
            Review: {child.ilp.reviewDate}
          </span>
        </div>
        <div>
          <div className="text-[11px] font-extrabold text-[#2F7D4E] mb-1">Current Focus Goals</div>
          <ul className="space-y-1">
            {child.ilp.focusGoals.map((g, idx) => (
              <li key={idx} className="text-xs font-medium text-[#33274D] flex items-start gap-1.5">
                <span className="text-[#3E9D62] font-bold">•</span> {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-extrabold text-[#7F5CEB] mb-1">Strengths Observed</div>
          <p className="text-xs font-medium text-[#544675]">{child.ilp.strengths.join(' · ')}</p>
        </div>
      </div>
    </div>
  );
};

// 6. Child Portfolio (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentPortfolioScreen: React.FC = () => {
  const { language, students, activeChildId, observations, milestones, setParentScreen } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const [areaFilter, setAreaFilter] = useState<'All' | MontessoriArea>('All');
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);

  const childMilestones = milestones.filter((m) => m.studentId === child.id);
  const childObs = observations.filter(
    (o) => o.studentIds.includes(child.id) && (areaFilter === 'All' || o.area === areaFilter)
  );
  const activeMs = childMilestones.find((m) => m.id === selectedMilestone);

  const milestonePalettes = [
    { card: 'bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE]', badge: 'clay-icon-sky' },
    { card: 'bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC]', badge: 'clay-icon-peach' },
    { card: 'bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC]', badge: 'clay-icon-purple' },
    { card: 'bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6]', badge: 'clay-icon-butter' },
  ];

  const areaPillStyle = (area: MontessoriArea) => {
    switch (area) {
      case 'Practical Life':
        return 'clay-icon-purple';
      case 'Sensorial':
        return 'clay-icon-peach';
      case 'Culture':
        return 'clay-icon-butter';
      default:
        return 'clay-icon-sky';
    }
  };

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setParentScreen('progress')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('childPortfolio')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">
            Living timeline of observations & firsts
          </p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
      </div>

      {/* Milestone Badges Highlight Strip */}
      <div>
        <div
          className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83] mb-2.5 px-0.5"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          ✨ Milestone Highlights
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 pt-0.5 px-0.5">
          {childMilestones.map((ms, idx) => {
            const pal = milestonePalettes[idx % milestonePalettes.length];
            const isSelected = selectedMilestone === ms.id;
            return (
              <button
                key={ms.id}
                onClick={() => setSelectedMilestone(isSelected ? null : ms.id)}
                className={`shrink-0 w-36 rounded-[24px] p-3.5 text-left clay-card clay-card-hover border transition-all ${pal.card} ${
                  isSelected ? 'ring-2 ring-[#7F5CEB] border-white scale-[1.01]' : 'border-white/90'
                }`}
              >
                <span className={`w-10 h-10 rounded-2xl ${pal.badge} flex items-center justify-center text-lg mb-2`}>
                  {ms.icon}
                </span>
                <div className="text-xs font-extrabold text-[#2D1F54] leading-snug line-clamp-2">{ms.title}</div>
                <div className="text-[10px] font-bold text-[#6D5D93] mt-1.5">{ms.date}</div>
              </button>
            );
          })}
        </div>
        {activeMs && (
          <div className="mt-2 rounded-[22px] p-3.5 bg-gradient-to-r from-[#FFF8E1] to-[#FDEEC4] clay-card border border-white text-xs space-y-1">
            <div className="font-extrabold text-[#2D1F54]">{activeMs.icon} {activeMs.title}</div>
            <p className="text-[#544675] font-medium">{activeMs.note}</p>
            <div className="text-[10px] text-[#B87D14] font-extrabold">{activeMs.category} · {activeMs.date}</div>
          </div>
        )}
      </div>

      {/* Filter by Development Area — 3D Clay Pill Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 pt-0.5 px-0.5">
        {(['All', ...MONTESSORI_AREAS] as const).map((area) => {
          const active = areaFilter === area;
          return (
            <button
              key={area}
              onClick={() => setAreaFilter(area)}
              className={`px-3.5 py-2 rounded-full text-[11px] font-extrabold shrink-0 transition-all active:scale-95 ${
                active
                  ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                  : 'bg-white text-[#5F4F83] clay-card border border-white'
              }`}
            >
              {area === 'All' ? 'All Areas' : t(area)}
            </button>
          );
        })}
      </div>

      {/* Chronological Observations Feed */}
      <div className="space-y-3.5">
        {childObs.map((obs) => (
          <div
            key={obs.id}
            className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold text-white ${areaPillStyle(obs.area)}`}>
                {t(obs.area)}
              </span>
              <span className="text-[10.5px] font-bold text-[#7A6D99] bg-[#F5F1FC] px-2.5 py-0.5 rounded-full">
                {obs.date} · {obs.time}
              </span>
            </div>

            <p className="text-xs font-medium text-[#33274D] leading-relaxed">{obs.text}</p>

            {/* 3D Claymorphic Voice Note Player Bar */}
            {obs.hasVoice && (
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-full bg-[#F5F0FE] clay-inset border border-white/80">
                <span className="w-8 h-8 rounded-full clay-icon-purple text-white flex items-center justify-center shrink-0">
                  <Mic className="w-4 h-4" />
                </span>
                <div className="flex-1 h-2 rounded-full bg-white/90 clay-inset overflow-hidden">
                  <div className="w-2/3 h-full rounded-full bg-gradient-to-r from-[#8E6EF2] via-[#B48CF7] to-[#FF9282]" />
                </div>
                <span className="text-[10.5px] font-extrabold text-[#5B478F] bg-white px-2 py-0.5 rounded-full shadow-xs">
                  0:18
                </span>
              </div>
            )}

            {obs.photoTheme && (
              <div className="rounded-[22px] overflow-hidden shadow-sm border border-[#F2ECFA]">
                <MontessoriPhotoArt theme={obs.photoTheme} className="h-36 w-full" />
              </div>
            )}

            <div className="flex items-center justify-between pt-1 border-t border-[#F4EFFB]">
              <span className="text-[11px] font-bold text-[#7A6D99]">Recorded by {obs.teacherName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
