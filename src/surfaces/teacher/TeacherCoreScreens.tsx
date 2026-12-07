import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  ImagePlus,
  Megaphone,
  Mic,
  NotebookPen,
  Plus,
  Radio,
  Sparkles,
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

// 1. Login / Punch In
export const TeacherLoginScreen: React.FC = () => {
  const { language, setLanguage, activeTeacherId, teacherPunchIn, setTeacherLoggedIn, setTeacherScreen } = useApp();
  const t = useT(language);
  const [staffId, setStaffId] = useState('STF-KAVITHA-01');
  const [pin, setPin] = useState('');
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
    <div className="min-h-full bg-[#FAF7F2] px-5 pt-6 pb-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <BrandLeafMark className="w-9 h-9" />
            <div>
              <div className="font-display font-bold text-base text-[#2C241E]">{t('schoolName')}</div>
              <div className="text-[11px] text-[#6B5E54]">Teacher Companion App</div>
            </div>
          </div>
          <div className="inline-flex rounded-full bg-[#EFE8DC] p-1 border border-[#E3D7C5]">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full text-xs font-bold ${language === 'en' ? 'bg-white text-[#2C241E]' : 'text-[#6B5E54]'}`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`px-2.5 py-1 rounded-full text-xs font-bold ${language === 'ta' ? 'bg-white text-[#2C241E]' : 'text-[#6B5E54]'}`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#EEF5F0] via-[#FAF7F2] to-[#FDF1EC] p-5 border border-[#DCE7DF] mb-6 text-center">
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">{t('teacherPunchTitle')}</h1>
          <p className="text-xs text-[#6B5E54] mt-1.5 leading-relaxed">{t('teacherPunchSubtitle')}</p>

          <button
            onClick={handleRfidTap}
            className={`mt-5 w-full tap-target py-5 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all active:scale-[0.98] ${
              tapping
                ? 'bg-[#4A7C59] border-[#4A7C59] text-white'
                : 'bg-white border-[#4A7C59] text-[#326141] hover:bg-[#EEF5F0]'
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tapping ? 'bg-white/20' : 'bg-[#E9F4EC]'}`}>
              <Radio className={`w-6 h-6 ${tapping ? 'animate-ping' : ''}`} />
            </div>
            <div className="font-bold text-sm">{tapping ? 'Reading RFID Card...' : t('tapSmartCard')}</div>
            <div className="text-[11px] opacity-80">Card ID: RFID-STF-011 · Login + Punch-In</div>
          </button>
        </div>

        <div className="space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A8D82] text-center">{t('pinFallback')}</div>
          <input
            value={staffId}
            onChange={(e) => setStaffId(e.target.value)}
            placeholder="Staff ID or Mobile"
            className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#EAE1D3] text-xs font-semibold"
          />
          <input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="4-digit Staff PIN (e.g. 1234)"
            className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#EAE1D3] text-xs font-semibold tracking-widest"
          />
          <button
            onClick={handlePinLogin}
            className="w-full tap-target py-3.5 rounded-2xl bg-[#2C241E] text-white font-bold text-xs"
          >
            Log In & Punch Attendance
          </button>
        </div>
      </div>

      <p className="text-[11px] text-center text-[#9A8D82] mt-6">
        Offline-tolerant queue · Instant Management WhatsApp Attendance Alert
      </p>
    </div>
  );
};

// 2. Teacher Home Dashboard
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      {/* My Class Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#C86446] text-white font-bold flex items-center justify-center shadow-sm">
            {me.initials}
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#4A7C59] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Punched In {me.punchIn || '08:12 AM'}
            </div>
            <h1 className="font-display text-lg font-bold text-[#2C241E] leading-tight">Casa Primary A</h1>
            <div className="text-xs text-[#6B5E54]">{me.name} · {myStudents.length} Children</div>
          </div>
        </div>
        <button
          onClick={() => setTeacherScreen('broadcast')}
          className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] text-[#C86446] flex items-center justify-center shadow-xs"
          title="Class Broadcast"
        >
          <Megaphone className="w-4 h-4" />
        </button>
      </div>

      {/* Today's Class Attendance % Card */}
      <button
        onClick={() => setTeacherScreen('attendance')}
        className="w-full rounded-3xl p-4 bg-gradient-to-br from-[#2C241E] to-[#4A3B31] text-white text-left shadow-md active:scale-[0.99] transition-transform"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-[#E4D7C8] font-medium">Today’s Class Attendance</div>
            <div className="font-display text-3xl font-bold mt-0.5">{pct}%</div>
            <div className="text-xs text-[#D7C7B5] mt-1">
              {presentCount} Present · {unmarkedCount} Unmarked (RFID pre-filled)
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#C86446] text-xs font-bold">
            Review →
          </div>
        </div>
      </button>

      {/* 2x2 Quick Action Grid (1-tap classroom workflows) */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={() => setTeacherScreen('attendance')}
          className="montessori-card montessori-card-hover rounded-2xl p-4 text-left space-y-2 tap-target active:scale-[0.98]"
        >
          <span className="w-10 h-10 rounded-xl bg-[#E9F4EC] text-[#4A7C59] flex items-center justify-center">
            <ClipboardCheck className="w-5 h-5" />
          </span>
          <div className="text-sm font-bold text-[#2C241E]">{t('markAttendance')}</div>
          <div className="text-[11px] text-[#6B5E54]">Confirm RFID punches</div>
        </button>

        <button
          onClick={() => setTeacherScreen('observations')}
          className="montessori-card montessori-card-hover rounded-2xl p-4 text-left space-y-2 tap-target active:scale-[0.98]"
        >
          <span className="w-10 h-10 rounded-xl bg-[#FDF1EC] text-[#C86446] flex items-center justify-center">
            <NotebookPen className="w-5 h-5" />
          </span>
          <div className="text-sm font-bold text-[#2C241E]">{t('addObservation')}</div>
          <div className="text-[11px] text-[#6B5E54]">Voice, text or photo</div>
        </button>

        <button
          onClick={() => setTeacherScreen('daily-entry')}
          className="montessori-card montessori-card-hover rounded-2xl p-4 text-left space-y-2 tap-target active:scale-[0.98]"
        >
          <span className="w-10 h-10 rounded-xl bg-[#FDF5E2] text-[#B87D14] flex items-center justify-center">
            <Utensils className="w-5 h-5" />
          </span>
          <div className="text-sm font-bold text-[#2C241E]">{t('dailyReportShort')}</div>
          <div className="text-[11px] text-[#6B5E54]">1-tap meals & notes</div>
        </button>

        <button
          onClick={() => setTeacherScreen('gallery-upload')}
          className="montessori-card montessori-card-hover rounded-2xl p-4 text-left space-y-2 tap-target active:scale-[0.98]"
        >
          <span className="w-10 h-10 rounded-xl bg-[#EBF4F9] text-[#3B7A9E] flex items-center justify-center">
            <ImagePlus className="w-5 h-5" />
          </span>
          <div className="text-sm font-bold text-[#2C241E]">{t('galleryUpload')}</div>
          <div className="text-[11px] text-[#6B5E54]">Share moments live</div>
        </button>
      </div>

      {/* Fastest Montessori Tracker Direct Banner */}
      <button
        onClick={() => setTeacherScreen('montessori-tracker')}
        className="w-full rounded-2xl p-3.5 bg-gradient-to-r from-[#EEF5F0] to-[#FDF6E4] border border-[#D8E6DC] flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#4A7C59]" />
          <div>
            <div className="text-xs font-bold text-[#2C241E]">{t('montessoriTracker')}</div>
            <div className="text-[11px] text-[#6B5E54]">1-tap Introduced → Practicing → Mastered</div>
          </div>
        </div>
        <span className="text-xs font-bold text-[#326141]">Open →</span>
      </button>

      {/* Pending Tasks */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B5E54] mb-2">{t('pendingTasks')}</h2>
        <div className="space-y-2">
          {unmarkedCount > 0 && (
            <button
              onClick={() => setTeacherScreen('attendance')}
              className="w-full montessori-card rounded-2xl p-3.5 flex items-center justify-between border-[#F0D69A] bg-[#FDF5E2]/60"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#B87D14]" />
                <span className="text-xs font-bold text-[#2C241E]">{unmarkedCount} children not punched in yet</span>
              </div>
              <span className="text-[11px] font-bold text-[#A46B0E]">Mark →</span>
            </button>
          )}
          <button
            onClick={() => setTeacherScreen('conferences')}
            className="w-full montessori-card rounded-2xl p-3.5 flex items-center justify-between"
          >
            <span className="text-xs font-bold text-[#2C241E]">🗓 {pendingConfs} parent conference(s) pending</span>
            <span className="text-[11px] font-bold text-[#C86446]">View →</span>
          </button>
          <button
            onClick={() => setTeacherScreen('work-cycle')}
            className="w-full montessori-card rounded-2xl p-3.5 flex items-center justify-between"
          >
            <span className="text-xs font-bold text-[#2C241E]">🪵 Log morning Work Cycle completions</span>
            <span className="text-[11px] font-bold text-[#4A7C59]">Log →</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Classroom Attendance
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-[#2C241E]">Classroom Attendance</h1>
            <p className="text-xs text-[#6B5E54]">Casa Primary A · Pre-filled via RFID</p>
          </div>
        </div>
        <button
          onClick={() => markAllClassPresent('Casa Primary A')}
          className="px-3 py-2 rounded-xl bg-[#E9F4EC] text-[#326141] text-[11px] font-bold flex items-center gap-1"
        >
          <CheckCheck className="w-3.5 h-3.5" /> {t('markAllPresent')}
        </button>
      </div>

      {/* Auto-absent banner */}
      {unmarked.length > 0 && (
        <div className="rounded-2xl p-3 bg-[#FDF5E2] border border-[#F0D69A] flex items-center gap-2.5 text-xs text-[#A46B0E]">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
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
            <div key={stu.id} className="montessori-card rounded-2xl p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-10 h-10 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0"
                  style={{ backgroundColor: stu.avatarColor }}
                >
                  {stu.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2C241E]">{stu.name}</div>
                  <div className="text-[11px] text-[#6B5E54] flex items-center gap-1">
                    {stu.attendanceToday.source === 'RFID' && (
                      <span className="inline-flex items-center gap-0.5 text-[#4A7C59] font-semibold">
                        <CreditCard className="w-3 h-3" /> {stu.attendanceToday.punchIn}
                      </span>
                    )}
                    {stu.attendanceToday.status === 'Unmarked' && (
                      <span className="text-[#B87D14] font-semibold">No card tap yet</span>
                    )}
                    {isAbsent && <span className="text-[#C94A4A] font-semibold">Marked Absent</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => updateStudentAttendance(stu.id, 'Present', 'Manual')}
                  className={`tap-target px-3 rounded-xl text-xs font-bold border transition-all ${
                    isPresent
                      ? 'bg-[#4A7C59] text-white border-[#4A7C59]'
                      : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
                  }`}
                >
                  P
                </button>
                <button
                  onClick={() => updateStudentAttendance(stu.id, 'Absent', 'Manual')}
                  className={`tap-target px-3 rounded-xl text-xs font-bold border transition-all ${
                    isAbsent
                      ? 'bg-[#C94A4A] text-white border-[#C94A4A]'
                      : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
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
        className="w-full tap-target py-3.5 rounded-2xl bg-[#C86446] hover:bg-[#AD5136] text-white font-bold text-sm shadow-md"
      >
        {t('submit')} Attendance & Sync Parents
      </button>
    </div>
  );
};

// 5. Daily Activity Entry
export const TeacherDailyEntryScreen: React.FC = () => {
  const { language, students, updateDailyReport, applyNoteToClass, setTeacherScreen } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A');
  const [commonNote, setCommonNote] = useState('');
  const [voiceActiveId, setVoiceActiveId] = useState<string | null>(null);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Daily Activity Entry</h1>
          <p className="text-xs text-[#6B5E54]">Tap meal badge to cycle · Instant parent diary sync</p>
        </div>
      </div>

      {/* Apply to All Bar */}
      <div className="montessori-card rounded-2xl p-3 space-y-2 bg-[#FDF5E2]/50">
        <div className="text-[11px] font-bold text-[#2C241E]">Apply Common Note to Whole Class</div>
        <div className="flex gap-2">
          <input
            value={commonNote}
            onChange={(e) => setCommonNote(e.target.value)}
            placeholder="e.g., Enjoyed garden seed planting today!"
            className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs"
          />
          <button
            onClick={() => {
              if (!commonNote.trim()) return;
              applyNoteToClass('Casa Primary A', commonNote.trim());
              setCommonNote('');
            }}
            className="px-3 py-2 rounded-xl bg-[#2C241E] text-white text-xs font-bold shrink-0"
          >
            {t('applyToAll')}
          </button>
        </div>
      </div>

      {/* Roster Quick-Tap Meal & Note Cards */}
      <div className="space-y-3">
        {classStudents.map((stu) => (
          <div key={stu.id} className="montessori-card rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl text-white font-bold text-xs flex items-center justify-center"
                  style={{ backgroundColor: stu.avatarColor }}
                >
                  {stu.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2C241E]">{stu.name}</div>
                  <div className="text-[10px] text-[#6B5E54]">Arrival: {stu.attendanceToday.punchIn || 'Pending'}</div>
                </div>
              </div>
              <button
                onClick={() => updateDailyReport(stu.id, MEAL_CYCLE[stu.dailyReport.meal])}
                className="active:scale-95 transition-transform"
                title="Tap to cycle meal state"
              >
                <MealBadge meal={stu.dailyReport.meal} />
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <input
                value={stu.dailyReport.teacherNote}
                onChange={(e) => updateDailyReport(stu.id, stu.dailyReport.meal, e.target.value)}
                placeholder="Add quick diary note..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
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
                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                  voiceActiveId === stu.id
                    ? 'bg-[#C86446] text-white border-[#C86446] animate-pulse'
                    : 'bg-white text-[#C86446] border-[#EAE1D3]'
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

// 6. Montessori Tracker Entry (Fastest 1-tap chip flow)
export const TeacherMontessoriTrackerScreen: React.FC = () => {
  const { language, students, activities, cycleMontessoriActivity, setTeacherScreen } = useApp();
  const t = useT(language);
  const classStudents = students.filter((s) => s.className === 'Casa Primary A' || s.id === 'stu-2');
  const [selectedStudentId, setSelectedStudentId] = useState('stu-1');
  const [selectedArea, setSelectedArea] = useState<MontessoriArea>('Practical Life');

  const filtered = activities.filter((a) => a.studentId === selectedStudentId && a.area === selectedArea);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('montessoriTracker')}</h1>
          <p className="text-xs text-[#6B5E54]">Tap chip to cycle status · Auto-syncs to Parent App</p>
        </div>
      </div>

      {/* Child Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {classStudents.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedStudentId(s.id)}
            className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 border ${
              selectedStudentId === s.id
                ? 'bg-[#C86446] text-white border-[#C86446]'
                : 'bg-white text-[#2C241E] border-[#EAE1D3]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-current opacity-70" />
            {s.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* 7 Development Area Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {MONTESSORI_AREAS.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area)}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 border ${
              selectedArea === area
                ? 'bg-[#2C241E] text-white border-[#2C241E]'
                : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
            }`}
          >
            {t(area)}
          </button>
        ))}
      </div>

      {/* Single-Tap Cycling Activity List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="montessori-card rounded-2xl p-5 text-center text-xs text-[#6B5E54]">
            No {selectedArea} activities assigned to this child yet.
          </div>
        ) : (
          filtered.map((act) => (
            <div key={act.id} className="montessori-card rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#2C241E] truncate">
                  {language === 'ta' ? act.nameTa : act.name}
                </div>
                <div className="text-[11px] text-[#9A8D82] mt-0.5">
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

      <div className="rounded-2xl p-3 bg-[#E9F4EC] border border-[#BCDCC4] text-[11px] text-[#326141] font-medium">
        💡 Try tapping a chip above, then switch to the <strong>Parent App → Progress</strong> tab to see it update instantaneously!
      </div>
    </div>
  );
};

// 7. Observation Journal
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('observationJournal')}</h1>
            <p className="text-xs text-[#6B5E54]">Capture moments before they fade</p>
          </div>
        </div>
        <button
          onClick={() => setComposerOpen((v) => !v)}
          className="px-3 py-2 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1"
        >
          <Plus className="w-4 h-4" /> New
        </button>
      </div>

      {composerOpen && (
        <div className="montessori-card rounded-2xl p-4 space-y-3 border-[#C86446]">
          <div className="text-xs font-bold text-[#2C241E]">Tag Child(ren)</div>
          <div className="flex flex-wrap gap-1.5">
            {classStudents.map((s) => {
              const active = taggedIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleTag(s.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 ${
                    active ? 'bg-[#4A7C59] text-white border-[#4A7C59]' : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
                  }`}
                >
                  {active && <Check className="w-3 h-3" />} {s.name.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-bold text-[#2C241E]">Development Area</div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {MONTESSORI_AREAS.map((a) => (
              <button
                key={a}
                onClick={() => setArea(a)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border ${
                  area === a ? 'bg-[#2C241E] text-white border-[#2C241E]' : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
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
              className="w-full p-3 pr-11 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs outline-none focus:border-[#C86446]"
            />
            <button
              onClick={() => {
                setHasVoice(true);
                setText('Independently selected the Sandpaper Letters tray, traced three vowels smoothly, and returned the box neatly to the shelf.');
              }}
              className="absolute right-2 bottom-2 w-8 h-8 rounded-lg bg-[#FDF1EC] text-[#C86446] flex items-center justify-center"
              title="Voice-to-text dictation"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setPhotoTheme(photoTheme ? undefined : 'art')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${
                photoTheme ? 'bg-[#E9F4EC] text-[#326141] border-[#BCDCC4]' : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" /> {photoTheme ? 'Photo Attached ✓' : 'Attach Photo'}
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold shadow-sm"
            >
              Save to Portfolio
            </button>
          </div>
        </div>
      )}

      {/* Recent Observations */}
      <div className="space-y-2.5">
        {observations.map((obs) => (
          <div key={obs.id} className="montessori-card rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-[#EEF5F0] text-[#326141] text-[10px] font-bold">{obs.area}</span>
              <span className="text-[10px] text-[#9A8D82]">{obs.date} · {obs.time}</span>
            </div>
            <p className="text-xs text-[#2C241E]">{obs.text}</p>
            {obs.photoTheme && <MontessoriPhotoArt theme={obs.photoTheme} className="h-24 w-full" />}
          </div>
        ))}
      </div>
    </div>
  );
};
