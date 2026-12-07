import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Image,
  Mic,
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

// 1. Login / OTP Verification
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
    // Simulate OTP auto-read after 700ms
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
    <div className="min-h-full bg-[#FAF7F2] px-5 pt-6 pb-8 flex flex-col justify-between">
      <div>
        {/* Language selector shown before login */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <BrandLeafMark className="w-9 h-9" />
            <div>
              <div className="font-display font-bold text-base text-[#2C241E] leading-tight">{t('schoolName')}</div>
              <div className="text-[11px] text-[#6B5E54]">{t('schoolTagline')}</div>
            </div>
          </div>
          <div className="inline-flex rounded-full bg-[#EFE8DC] p-1 border border-[#E3D7C5]">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                language === 'en' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                language === 'ta' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'
              }`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#FDF1EC] via-[#FAF2E8] to-[#EEF5F0] p-5 border border-[#EAE1D3] mb-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#C86446] mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Parent App · Mobile-First
          </span>
          <h1 className="font-display text-2xl font-bold text-[#2C241E] leading-snug mb-1.5">
            {t('welcomeBack')}
          </h1>
          <p className="text-xs text-[#6B5E54] leading-relaxed">{t('otpSubtitle')}</p>
        </div>

        {!otpSent ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#6B5E54] mb-1.5">
                {language === 'ta' ? 'பதிவு செய்யப்பட்ட அலைபேசி எண்' : 'Registered Mobile Number'}
              </label>
              <div className="flex items-center bg-white border-2 border-[#E3D7C5] focus-within:border-[#C86446] rounded-2xl px-3.5 py-3 gap-2">
                <span className="text-sm font-bold text-[#6B5E54] border-r border-[#EAE1D3] pr-2.5">+91</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('mobilePlaceholder')}
                  className="w-full text-base font-semibold text-[#2C241E] outline-none bg-transparent"
                />
              </div>
            </div>
            <button
              onClick={handleSendOtp}
              className="w-full tap-target py-3.5 rounded-2xl bg-[#C86446] hover:bg-[#AD5136] active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-[#C86446]/20 transition-all"
            >
              {t('sendOtp')}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-xs text-[#6B5E54]">
              {t('otpSentTo')} <strong className="text-[#2C241E]">+91 {phone}</strong>
              <button onClick={() => setOtpSent(false)} className="ml-2 text-[#C86446] font-semibold underline">
                Change
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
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
                  className="h-12 text-center text-lg font-bold bg-white border-2 border-[#C86446]/60 rounded-xl text-[#2C241E] outline-none focus:border-[#C86446]"
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 text-[#4A7C59] font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> {t('autoReadHint')}
              </span>
              <button
                disabled={timer > 0}
                onClick={() => setTimer(30)}
                className={`font-semibold ${timer > 0 ? 'text-[#9A8D82]' : 'text-[#C86446]'}`}
              >
                {t('resendOtp')} {timer > 0 ? `(${timer}s)` : ''}
              </button>
            </div>
            <button
              onClick={handleVerify}
              className="w-full tap-target py-3.5 rounded-2xl bg-[#4A7C59] hover:bg-[#3C6649] text-white font-bold text-sm shadow-md transition-all"
            >
              {t('verifyOtp')}
            </button>
          </div>
        )}
      </div>

      <p className="text-[11px] text-center text-[#9A8D82] mt-8">
        Multi-Child Ready · Secure OTP Login · English & தமிழ்
      </p>
    </div>
  );
};

// 2. Home / Today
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
  const dueTotal = fees
    .filter((f) => f.studentId === child.id && f.status === 'Due')
    .reduce((sum, f) => sum + f.amount, 0);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      pushSyncToast('All today cards synced live', 'Parent App');
    }, 550);
  };

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      {/* Child Header + Multi-child Switcher */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-base shadow-sm"
            style={{ backgroundColor: child.avatarColor }}
          >
            {child.initials}
          </div>
          <div>
            <div className="text-[11px] font-semibold text-[#6B5E54] flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-[#D99B26]" /> {t('goodMorning')}
            </div>
            <h1 className="font-display text-lg font-bold text-[#2C241E] leading-tight">
              {language === 'ta' ? child.tamilName : child.name}
            </h1>
            <div className="text-xs text-[#6B5E54]">{child.className} · {child.ageLabel}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleRefresh}
            title="Pull to refresh"
            className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center text-[#6B5E54] hover:text-[#C86446] active:scale-95"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-[#C86446]' : ''}`} />
          </button>
          <button
            onClick={() => setParentScreen('notices')}
            className="relative w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center text-[#2C241E] active:scale-95"
          >
            <Bell className="w-4 h-4" />
            {notices.some((n) => !n.read) && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#C86446]" />
            )}
          </button>
        </div>
      </div>

      {/* Multi-Child Switcher Pill */}
      {familyChildren.length > 1 && (
        <div className="flex items-center gap-2 bg-[#F2EBE0] p-1 rounded-2xl border border-[#E5DAC8]">
          {familyChildren.map((c) => {
            const active = c.id === child.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveChildId(c.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  active ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.avatarColor }} />
                {language === 'ta' ? c.tamilName.split(' ')[0] : c.name.split(' ')[0]}
                <span className="text-[10px] font-medium opacity-70">({c.className.split(' ')[0]})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Notice Ticker */}
      {latestNotice && (
        <button
          onClick={() => setParentScreen('notices')}
          className="w-full text-left flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#FDF5E2] border border-[#F0D69A] active:scale-[0.99] transition-transform"
        >
          <span className="px-2 py-0.5 rounded-lg bg-[#D99B26] text-white text-[10px] font-bold uppercase shrink-0">
            {latestNotice.category}
          </span>
          <span className="text-xs font-semibold text-[#2C241E] truncate flex-1">
            {language === 'ta' ? latestNotice.titleTa : latestNotice.title}
          </span>
          <ChevronRight className="w-4 h-4 text-[#A46B0E] shrink-0" />
        </button>
      )}

      {/* Today's Status Cards */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B5E54]">{t('todaysSnapshot')}</h2>
          <span className="text-[11px] font-semibold text-[#4A7C59] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C59] animate-soft-pulse" /> Live Sync
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {/* Attendance Card */}
          <button
            onClick={() => setParentScreen('attendance')}
            className="montessori-card montessori-card-hover rounded-2xl p-3.5 text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-xl bg-[#E9F4EC] text-[#4A7C59] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  child.attendanceToday.status === 'Present'
                    ? 'bg-[#E9F4EC] text-[#326141]'
                    : 'bg-[#FCECE9] text-[#B34331]'
                }`}
              >
                {child.attendanceToday.status === 'Present' ? t('present') : t('absent')}
              </span>
            </div>
            <div className="text-xs font-bold text-[#2C241E]">{t('attendance')}</div>
            <div className="text-[11px] text-[#6B5E54] mt-0.5">
              {child.attendanceToday.punchIn ? `${t('inTime')}: ${child.attendanceToday.punchIn}` : 'Not punched yet'}
            </div>
            {child.attendanceToday.punchOut && (
              <div className="text-[11px] text-[#6B5E54]">{t('outTime')}: {child.attendanceToday.punchOut}</div>
            )}
          </button>

          {/* Meal & Nap Card */}
          <button
            onClick={() => setParentScreen('daily-report')}
            className="montessori-card montessori-card-hover rounded-2xl p-3.5 text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-xl bg-[#FDF1EC] text-[#C86446] flex items-center justify-center">
                <Utensils className="w-4 h-4" />
              </span>
              <ChevronRight className="w-4 h-4 text-[#9A8D82]" />
            </div>
            <div className="text-xs font-bold text-[#2C241E] mb-1">{t('meal')} & {t('nap')}</div>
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
              <div className="text-[10px] text-[#6B5E54] mt-1.5 truncate">🌙 {child.dailyReport.nap}</div>
            )}
          </button>
        </div>

        {/* Teacher's Note Today Preview -> Daily Activity Report */}
        <button
          onClick={() => setParentScreen('daily-report')}
          className="mt-2.5 w-full montessori-card montessori-card-hover rounded-2xl p-3.5 text-left"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-[#2C241E]">{t('dailyReport')}</span>
            <span className="text-[11px] font-semibold text-[#C86446]">Open Timeline →</span>
          </div>
          <p className="text-xs text-[#6B5E54] line-clamp-2 leading-relaxed">
            “{language === 'ta' ? child.dailyReport.teacherNoteTa : child.dailyReport.teacherNote}”
          </p>
        </button>
      </div>

      {/* Light AI-Assisted Progress Insight Card */}
      <div className="rounded-2xl p-3.5 bg-gradient-to-r from-[#EEF5F0] to-[#FDF6E4] border border-[#D8E6DC]">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#326141] mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#D99B26]" /> {t('aiInsightTitle')}
        </div>
        <p className="text-xs text-[#2C241E] leading-relaxed">
          {language === 'ta' ? child.aiSummaryTa : child.aiSummaryEn}
        </p>
      </div>

      {/* Quick Action Row (2-tap promise) */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B5E54] mb-2">{t('quickActions')}</h2>
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => setParentScreen('fees')}
            className="montessori-card rounded-2xl p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target active:scale-95 transition-transform relative"
          >
            {dueTotal > 0 && (
              <span className="absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-[#C86446] text-white text-[9px] font-bold">
                ₹{(dueTotal / 1000).toFixed(1)}k
              </span>
            )}
            <span className="w-9 h-9 rounded-xl bg-[#FDF1EC] text-[#C86446] flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#2C241E] text-center leading-tight">{t('payFee')}</span>
          </button>

          <button
            onClick={() => setParentScreen('gallery')}
            className="montessori-card rounded-2xl p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target active:scale-95 transition-transform"
          >
            <span className="w-9 h-9 rounded-xl bg-[#EBF4F9] text-[#3B7A9E] flex items-center justify-center">
              <Image className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#2C241E] text-center leading-tight">{t('viewGallery')}</span>
          </button>

          <button
            onClick={() => setParentScreen('progress')}
            className="montessori-card rounded-2xl p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target active:scale-95 transition-transform"
          >
            <span className="w-9 h-9 rounded-xl bg-[#E9F4EC] text-[#4A7C59] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#2C241E] text-center leading-tight">{t('viewProgress')}</span>
          </button>

          <button
            onClick={() => setParentScreen('events')}
            className="montessori-card rounded-2xl p-2.5 flex flex-col items-center justify-center gap-1.5 tap-target active:scale-95 transition-transform"
          >
            <span className="w-9 h-9 rounded-xl bg-[#FDF5E2] text-[#B87D14] flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#2C241E] text-center leading-tight">{t('events')}</span>
          </button>
        </div>
      </div>

      {/* Direct shortcut to Child Portfolio */}
      <button
        onClick={() => setParentScreen('portfolio')}
        className="w-full montessori-card montessori-card-hover rounded-2xl p-3.5 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-lg flex items-center justify-center">🌿</span>
          <div className="text-left">
            <div className="text-xs font-bold text-[#2C241E]">{t('childPortfolio')}</div>
            <div className="text-[11px] text-[#6B5E54]">Observations, photos & milestone badges</div>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#9A8D82]" />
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

// 5. Learning Progress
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[#2C241E]">{t('progress')}</h1>
          <p className="text-xs text-[#6B5E54]">Montessori mastery journey — no grades or marks</p>
        </div>
        <button
          onClick={() => setParentScreen('portfolio')}
          className="px-3 py-2 rounded-xl bg-[#FDF1EC] text-[#C86446] text-xs font-bold"
        >
          Portfolio →
        </button>
      </div>

      {/* Progress-over-time Dots Visual (Not grades!) */}
      <div className="montessori-card rounded-2xl p-4">
        <div className="text-xs font-bold text-[#2C241E] mb-2.5">Development Journey Snapshot</div>
        <div className="flex items-center gap-1.5 flex-wrap mb-3">
          {childActivities.map((a) => (
            <span
              key={a.id}
              title={`${a.name}: ${a.status}`}
              className={`w-4 h-4 rounded-full transition-all ${
                a.status === 'Mastered'
                  ? 'bg-[#4A7C59]'
                  : a.status === 'Practicing'
                  ? 'bg-[#D99B26]'
                  : 'bg-[#3B7A9E]'
              }`}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-[#EBF4F9] py-2">
            <div className="text-sm font-bold text-[#2F6686]">{introducedCount}</div>
            <div className="text-[10px] font-semibold text-[#2F6686]">{t('introduced')}</div>
          </div>
          <div className="rounded-xl bg-[#FDF5E2] py-2">
            <div className="text-sm font-bold text-[#A46B0E]">{practicingCount}</div>
            <div className="text-[10px] font-semibold text-[#A46B0E]">{t('practicing')}</div>
          </div>
          <div className="rounded-xl bg-[#E9F4EC] py-2">
            <div className="text-sm font-bold text-[#326141]">{masteredCount}</div>
            <div className="text-[10px] font-semibold text-[#326141]">{t('mastered')}</div>
          </div>
        </div>
      </div>

      {/* 7 Montessori Development Area Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {MONTESSORI_AREAS.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 border transition-all ${
              selectedArea === area
                ? 'bg-[#2C241E] text-white border-[#2C241E]'
                : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
            }`}
          >
            {t(area)}
          </button>
        ))}
      </div>

      {/* Activities List */}
      <div className="space-y-2.5">
        {areaActivities.length === 0 ? (
          <div className="montessori-card rounded-2xl p-5 text-center text-xs text-[#6B5E54]">
            New {t(selectedArea)} materials will be introduced soon this term.
          </div>
        ) : (
          areaActivities.map((act) => {
            const expanded = expandedId === act.id;
            return (
              <button
                key={act.id}
                onClick={() => setExpandedId(expanded ? null : act.id)}
                className="w-full text-left montessori-card rounded-2xl p-3.5 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#2C241E]">
                      {language === 'ta' ? act.nameTa : act.name}
                    </div>
                    <div className="text-[11px] text-[#9A8D82] mt-0.5">Updated {act.updatedDate}</div>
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
                  <div className="mt-3 pt-3 border-t border-[#F0E8DC] space-y-1.5 text-xs">
                    <div className="flex gap-4 text-[11px] text-[#6B5E54]">
                      <span>Introduced: <strong>{act.introducedDate}</strong></span>
                      {act.masteredDate && <span>Mastered: <strong className="text-[#4A7C59]">{act.masteredDate}</strong></span>}
                    </div>
                    <p className="text-[#2C241E] bg-[#FAF7F2] rounded-xl p-2.5 border border-[#EAE1D3]">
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
      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-[#2C241E]">🌱 Individual Learning Plan (ILP)</div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F4EFE6] text-[#6B5E54]">
            Review: {child.ilp.reviewDate}
          </span>
        </div>
        <div>
          <div className="text-[11px] font-bold text-[#4A7C59] mb-1">Current Focus Goals</div>
          <ul className="space-y-1">
            {child.ilp.focusGoals.map((g, idx) => (
              <li key={idx} className="text-xs text-[#2C241E] flex items-start gap-1.5">
                <span className="text-[#4A7C59]">•</span> {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-bold text-[#C86446] mb-1">Strengths Observed</div>
          <p className="text-xs text-[#6B5E54]">{child.ilp.strengths.join(' · ')}</p>
        </div>
      </div>
    </div>
  );
};

// 6. Child Portfolio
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

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setParentScreen('progress')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('childPortfolio')}</h1>
          <p className="text-xs text-[#6B5E54]">Living timeline of observations & firsts</p>
        </div>
      </div>

      {/* Milestone Badges Highlight Strip */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-[#6B5E54] mb-2">✨ Milestone Highlights</div>
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {childMilestones.map((ms) => (
            <button
              key={ms.id}
              onClick={() => setSelectedMilestone(ms.id === selectedMilestone ? null : ms.id)}
              className={`shrink-0 w-36 rounded-2xl p-3 text-left border transition-all ${
                selectedMilestone === ms.id
                  ? 'bg-[#FDF5E2] border-[#D99B26] shadow-sm'
                  : 'bg-white border-[#EAE1D3]'
              }`}
            >
              <div className="text-xl mb-1">{ms.icon}</div>
              <div className="text-xs font-bold text-[#2C241E] leading-snug line-clamp-2">{ms.title}</div>
              <div className="text-[10px] text-[#9A8D82] mt-1">{ms.date}</div>
            </button>
          ))}
        </div>
        {activeMs && (
          <div className="mt-2 rounded-2xl p-3.5 bg-[#FDF5E2] border border-[#F0D69A] text-xs">
            <div className="font-bold text-[#2C241E]">{activeMs.icon} {activeMs.title}</div>
            <p className="text-[#6B5E54] mt-1">{activeMs.note}</p>
            <div className="text-[10px] text-[#A46B0E] font-semibold mt-1">{activeMs.category} · {activeMs.date}</div>
          </div>
        )}
      </div>

      {/* Filter by Development Area */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {(['All', ...MONTESSORI_AREAS] as const).map((area) => (
          <button
            key={area}
            onClick={() => setAreaFilter(area)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 border ${
              areaFilter === area
                ? 'bg-[#C86446] text-white border-[#C86446]'
                : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
            }`}
          >
            {area === 'All' ? 'All Areas' : t(area)}
          </button>
        ))}
      </div>

      {/* Chronological Observations Feed */}
      <div className="space-y-3">
        {childObs.map((obs) => (
          <div key={obs.id} className="montessori-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EEF5F0] text-[#326141]">
                {t(obs.area)}
              </span>
              <span className="text-[10px] text-[#9A8D82]">{obs.date} · {obs.time}</span>
            </div>
            <p className="text-xs text-[#2C241E] leading-relaxed">{obs.text}</p>
            {obs.hasVoice && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
                <span className="w-7 h-7 rounded-full bg-[#C86446] text-white flex items-center justify-center">
                  <Mic className="w-3.5 h-3.5" />
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-[#E3D7C5] overflow-hidden">
                  <div className="w-2/3 h-full bg-[#C86446]" />
                </div>
                <span className="text-[10px] font-bold text-[#6B5E54]">0:18</span>
              </div>
            )}
            {obs.photoTheme && <MontessoriPhotoArt theme={obs.photoTheme} className="h-32 w-full" />}
            <div className="text-[11px] text-[#9A8D82]">Recorded by {obs.teacherName}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
