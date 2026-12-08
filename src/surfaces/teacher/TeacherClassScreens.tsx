import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  Copy,
  FileText,
  Globe,
  LogOut,
  Megaphone,
  Play,
  Plus,
  Send,
  Sparkles,
  Star,
  Target,
  Upload,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { MONTESSORI_AREAS } from '../../store/seedData';
import { MontessoriPhotoArt } from '../../components/shared/Visuals';
import { LeaveRequest, MontessoriArea } from '../../types';

// My Class Hub (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const TeacherMyClassHubScreen: React.FC = () => {
  const { setTeacherScreen } = useApp();
  const tools = [
    { id: 'montessori-tracker', title: 'Montessori Tracker Entry', desc: '1-tap Introduced / Practicing / Mastered', emoji: '🧱', bg: 'bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC]', badge: 'clay-icon-purple', chev: 'text-[#6D4BD8]' },
    { id: 'work-cycle', title: 'Work Cycle Tracker', desc: 'Log materials chosen & duration', emoji: '⏱️', bg: 'bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE]', badge: 'clay-icon-sky', chev: 'text-[#2E7AD1]' },
    { id: 'ilp', title: 'Individual Learning Plan (ILP)', desc: 'Strengths, support areas & goals', emoji: '🌱', bg: 'bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2]', badge: 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] shadow-sm', chev: 'text-[#2F7D4E]' },
    { id: 'milestones', title: 'Milestone Tracker', desc: 'Celebrate & publish firsts to Portfolio', emoji: '✨', bg: 'bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6]', badge: 'clay-icon-butter', chev: 'text-[#C28412]' },
    { id: 'conferences', title: 'Parent Conference Log', desc: 'Schedule meetings & publish notes', emoji: '🤝', bg: 'bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC]', badge: 'clay-icon-peach', chev: 'text-[#D8516B]' },
    { id: 'gallery-upload', title: 'Gallery Upload', desc: 'Publish class photos & tag children', emoji: '📸', bg: 'bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE]', badge: 'clay-icon-sky', chev: 'text-[#2E7AD1]' },
    { id: 'broadcast', title: 'Class Broadcast (WhatsApp)', desc: 'One-tap official message to class parents', emoji: '📣', bg: 'bg-white', badge: 'clay-icon-purple', chev: 'text-[#6D4BD8]' },
  ];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] px-4 py-3.5 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div>
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            My Class · Casa Primary A
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] mt-0.5">Montessori pedagogy & parent tools</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/95 clay-card p-1 overflow-hidden flex items-end justify-center shrink-0 border-2 border-white">
          <img src="/teacher-login-hero.png" alt="Teacher" className="w-11 h-11 object-contain" />
        </div>
      </div>

      <div className="space-y-2.5">
        {tools.map((item) => (
          <button
            key={item.id}
            onClick={() => setTeacherScreen(item.id)}
            className={`w-full rounded-[24px] ${item.bg} p-3.5 clay-card clay-card-hover active:scale-[0.99] border border-white/90 flex items-center justify-between gap-2.5`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`w-11 h-11 rounded-2xl ${item.badge} text-lg flex items-center justify-center shrink-0`}>
                {item.emoji}
              </span>
              <div className="text-left min-w-0">
                <div className="text-sm font-extrabold text-[#2D1F54] truncate">{item.title}</div>
                <div className="text-[11px] font-semibold text-[#64558A] truncate">{item.desc}</div>
              </div>
            </div>
            <span className={`w-8 h-8 rounded-full bg-white/90 ${item.chev} flex items-center justify-center shadow-xs shrink-0`}>
              <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

// 8. Work Cycle Tracker (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherWorkCycleScreen: React.FC = () => {
  const { students, workCycles, addWorkCycle, toggleWorkCycleComplete, setTeacherScreen } = useApp();
  const [studentId, setStudentId] = useState('stu-1');
  const [material, setMaterial] = useState('Pink Tower Grading');
  const [area, setArea] = useState<MontessoriArea>('Sensorial');
  const [notes, setNotes] = useState('');

  const materials = [
    { name: 'Glass Pitcher Pouring', area: 'Practical Life' as MontessoriArea },
    { name: 'Pink Tower Grading', area: 'Sensorial' as MontessoriArea },
    { name: 'Sandpaper Letters', area: 'Language' as MontessoriArea },
    { name: 'Number Rods 1–10', area: 'Mathematics' as MontessoriArea },
    { name: 'Botany Leaf Cabinet', area: 'Culture' as MontessoriArea },
  ];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Work Cycle Tracker
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Uninterrupted morning cycle activity log</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-sky text-white flex items-center justify-center shrink-0">
          <Play className="w-4 h-4" />
        </span>
      </div>

      <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1.5 pt-0.5 px-0.5">
          {students.slice(0, 5).map((s) => (
            <button
              key={s.id}
              onClick={() => setStudentId(s.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 transition-all active:scale-95 ${
                studentId === s.id
                  ? 'clay-icon-peach text-white'
                  : 'bg-[#F5F1FC] text-[#5F4F83] clay-inset'
              }`}
            >
              {s.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <select
          value={material}
          onChange={(e) => {
            const found = materials.find((m) => m.name === e.target.value);
            setMaterial(e.target.value);
            if (found) setArea(found.area);
          }}
          className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none"
        >
          {materials.map((m) => (
            <option key={m.name} value={m.name}>{m.name} ({m.area})</option>
          ))}
        </select>

        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Focus & concentration notes..."
          className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
        />

        <button
          onClick={() => {
            addWorkCycle({
              studentId,
              material,
              area,
              startTime: '10:05 AM',
              durationMin: 15,
              completed: false,
              notes: notes || 'Engaged calmly with material.',
            });
            setNotes('');
          }}
          className="w-full tap-target py-3 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Play className="w-3.5 h-3.5" /> Start Work Cycle Session
        </button>
      </div>

      <div className="space-y-2.5">
        {workCycles.map((wc) => {
          const stu = students.find((s) => s.id === wc.studentId);
          return (
            <div key={wc.id} className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-[#2D1F54]">{wc.material}</div>
                <div className="text-[11px] font-semibold text-[#6D5D93] mt-0.5">{stu?.name} · {wc.startTime} · {wc.durationMin} mins</div>
                <div className="text-[11px] text-[#7A6D99] mt-0.5">{wc.notes}</div>
              </div>
              <button
                onClick={() => toggleWorkCycleComplete(wc.id)}
                className={`px-3.5 py-2 rounded-full text-[11px] font-extrabold shrink-0 active:scale-95 transition-all ${
                  wc.completed
                    ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white shadow-xs'
                    : 'clay-icon-butter text-white'
                }`}
              >
                {wc.completed ? 'Completed ✓' : 'Complete'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 9. Individual Learning Plan (ILP) (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherIlpScreen: React.FC = () => {
  const { students, addIlpGoal, updateIlpReviewDate, setTeacherScreen } = useApp();
  const [studentId, setStudentId] = useState('stu-1');
  const [bucket, setBucket] = useState<'strengths' | 'supportAreas' | 'focusGoals'>('focusGoals');
  const [goalText, setGoalText] = useState('');

  const stu = students.find((s) => s.id === studentId) || students[0];
  const templates = ['Independent buttoning frame', 'Count Golden Beads to 20', 'Identify 5 Tamil vowels'];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Individual Learning Plan
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Visible read-only to parents</p>
        </div>
        <span className="w-10 h-10 rounded-2xl bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white flex items-center justify-center shadow-sm shrink-0">
          <Target className="w-4 h-4" />
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1.5 pt-0.5 px-0.5">
        {students.slice(0, 5).map((s) => (
          <button
            key={s.id}
            onClick={() => setStudentId(s.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-extrabold shrink-0 transition-all active:scale-95 ${
              studentId === s.id
                ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                : 'bg-white text-[#33274D] clay-card border border-white'
            }`}
          >
            {s.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Child Summary + Review Date */}
      <div className="rounded-[24px] bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC] p-4 clay-card border border-white/90 flex items-center justify-between gap-2">
        <div>
          <div className="text-sm font-extrabold text-[#2D1F54]">{stu.name}</div>
          <div className="text-[11px] font-semibold text-[#64558A]">{stu.ageLabel} · {stu.className}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-extrabold text-[#6D5D93]">Review Reminder</div>
          <input
            type="date"
            value={stu.ilp.reviewDate}
            onChange={(e) => updateIlpReviewDate(stu.id, e.target.value)}
            className="text-xs font-extrabold text-[#6D4BD8] bg-white px-2.5 py-1 rounded-full mt-0.5 shadow-xs outline-none"
          />
        </div>
      </div>

      {/* Add Goal Card */}
      <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
        <div className="grid grid-cols-3 gap-1.5 bg-[#EFEAFA] p-1 rounded-full clay-inset">
          {[
            { k: 'strengths' as const, label: 'Strength' },
            { k: 'supportAreas' as const, label: 'Support' },
            { k: 'focusGoals' as const, label: 'Focus Goal' },
          ].map((b) => (
            <button
              key={b.k}
              onClick={() => setBucket(b.k)}
              className={`py-2 rounded-full text-[11px] font-extrabold transition-all ${
                bucket === b.k ? 'bg-white text-[#33274D] clay-card' : 'text-[#6D5D93]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={goalText}
            onChange={(e) => setGoalText(e.target.value)}
            placeholder="Type goal or pick template below..."
            className="flex-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
          />
          <button
            onClick={() => {
              addIlpGoal(stu.id, bucket, goalText);
              setGoalText('');
            }}
            className="px-4 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
          >
            + Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {templates.map((tpl) => (
            <button
              key={tpl}
              onClick={() => setGoalText(tpl)}
              className="px-3 py-1 rounded-full bg-[#F5F0FE] text-[10.5px] font-bold text-[#5B478F] hover:bg-[#EAE0FC]"
            >
              + {tpl}
            </button>
          ))}
        </div>
      </div>

      {/* Existing ILP Buckets */}
      <div className="space-y-3">
        <div className="rounded-[24px] bg-gradient-to-br from-[#ECF9F1] to-[#D8F2E2] p-4 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#2B7A4B] mb-1.5 flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> Current Focus Goals</div>
          <ul className="space-y-1 text-xs font-medium text-[#244E36]">
            {stu.ilp.focusGoals.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
        <div className="rounded-[24px] bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC] p-4 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#C94B3A] mb-1.5">Strengths</div>
          <ul className="space-y-1 text-xs font-medium text-[#5E2D35]">
            {stu.ilp.strengths.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
        <div className="rounded-[24px] bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6] p-4 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#B2760E] mb-1.5">Areas Needing Support</div>
          <ul className="space-y-1 text-xs font-medium text-[#5C4111]">
            {stu.ilp.supportAreas.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

// 10. Milestone Tracker (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherMilestonesScreen: React.FC = () => {
  const { students, milestones, addMilestone, setTeacherScreen } = useApp();
  const [studentId, setStudentId] = useState('stu-1');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MontessoriArea>('Practical Life');
  const [note, setNote] = useState('');

  const cardBg = [
    'bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6]',
    'bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC]',
    'bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE]',
    'bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC]',
  ];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Milestone Tracker
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Celebrate firsts · Syncs to Parent Portfolio strip</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
      </div>

      <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none"
          >
            {students.slice(0, 5).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as MontessoriArea)}
            className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none"
          >
            {MONTESSORI_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Milestone title (e.g., Completed 10-piece puzzle)"
          className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Short joyful note..."
          className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
        />
        <button
          onClick={() => {
            if (!title.trim()) return;
            addMilestone({ studentId, title: title.trim(), category, note: note || 'Recorded during morning work cycle.', icon: '🌟' });
            setTitle('');
            setNote('');
          }}
          className="w-full tap-target py-3 rounded-full clay-icon-butter text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Sparkles className="w-4 h-4" /> + Add Milestone Badge
        </button>
      </div>

      <div className="space-y-2.5">
        {milestones.map((m, idx) => {
          const stu = students.find((s) => s.id === m.studentId);
          return (
            <div key={m.id} className={`rounded-[24px] ${cardBg[idx % cardBg.length]} p-3.5 clay-card border border-white flex items-start gap-3`}>
              <div className="w-11 h-11 rounded-2xl bg-white/90 clay-card flex items-center justify-center text-lg shrink-0">{m.icon}</div>
              <div>
                <div className="text-xs font-extrabold text-[#2D1F54]">{m.title}</div>
                <div className="text-[11px] font-bold text-[#64558A] mt-0.5">{stu?.name} · {m.category} · {m.date}</div>
                <p className="text-[11px] font-medium text-[#544675] mt-1">{m.note}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 11. Parent Conference Log (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherConferencesScreen: React.FC = () => {
  const { students, conferences, scheduleConference, completeConference, setTeacherScreen } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [stuId, setStuId] = useState('stu-1');
  const [date, setDate] = useState('2026-08-14');
  const [time, setTime] = useState('02:30 PM');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [actionItem, setActionItem] = useState('');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
              Parent Conferences
            </h1>
            <p className="text-[11px] font-semibold text-[#5C498B] truncate">Schedule & publish meeting notes</p>
          </div>
        </div>
        <button onClick={() => setShowNew((v) => !v)} className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn shrink-0 active:scale-95">
          + Schedule
        </button>
      </div>

      {showNew && (
        <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
          <select value={stuId} onChange={(e) => setStuId(e.target.value)} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none">
            {students.slice(0, 5).map((s) => <option key={s.id} value={s.id}>{s.name} ({s.guardianName})</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none" />
            <input value={time} onChange={(e) => setTime(e.target.value)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none" />
          </div>
          <button
            onClick={() => {
              scheduleConference(stuId, date, time);
              setShowNew(false);
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
          >
            Confirm Slot
          </button>
        </div>
      )}

      <div className="space-y-3">
        {conferences.map((c) => {
          const stu = students.find((s) => s.id === c.studentId);
          return (
            <div key={c.id} className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-[#2D1F54]">{stu?.name} · {c.parentName}</div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold text-white ${
                  c.status === 'Completed' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : 'clay-icon-butter'
                }`}>
                  {c.status}
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#6D5D93]">{c.date} · {c.time}</div>
              <p className="text-xs font-medium text-[#33274D] bg-[#F7F3FD] clay-inset p-3 rounded-2xl">{c.notes}</p>
              {c.status !== 'Completed' && (
                editingId === c.id ? (
                  <div className="space-y-2.5 pt-2 border-t border-[#F4EFFB]">
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Meeting discussion summary..."
                      className="w-full p-3 rounded-2xl bg-[#F5F1FC] clay-inset text-xs outline-none"
                    />
                    <input
                      value={actionItem}
                      onChange={(e) => setActionItem(e.target.value)}
                      placeholder="Action item for home/school..."
                      className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none"
                    />
                    <button
                      onClick={() => {
                        completeConference(c.id, notes || c.notes, actionItem ? [actionItem] : ['Follow up in 3 weeks']);
                        setEditingId(null);
                        setNotes('');
                        setActionItem('');
                      }}
                      className="w-full py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
                    >
                      Mark Completed & Share with Parent
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(c.id);
                      setNotes(c.notes);
                    }}
                    className="w-full py-2.5 rounded-full bg-[#F5F0FE] text-[#6D4BD8] text-xs font-extrabold clay-card active:scale-95"
                  >
                    Log Notes & Mark Completed
                  </button>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 12. Weekly / Monthly Planner (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherPlannerScreen: React.FC = () => {
  const { plans, updatePlanSlot, submitWeeklyPlan, pushSyncToast } = useApp();
  const plan = plans[0];
  const [viewMode, setViewMode] = useState<'Week' | 'Month'>('Week');
  const [addingDay, setAddingDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | null>(null);
  const [activity, setActivity] = useState('');
  const [area, setArea] = useState<MontessoriArea>('Practical Life');
  const [materials, setMaterials] = useState('');

  const days: Array<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'> = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayPill = ['clay-icon-purple', 'clay-icon-peach', 'clay-icon-butter', 'clay-icon-sky', 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-4 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Curriculum Planner
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">{plan.weekLabel} · {plan.status}</p>
        </div>
        <div className="inline-flex rounded-full bg-white/80 p-1 clay-inset shrink-0">
          {(['Week', 'Month'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all ${
                viewMode === m ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white shadow-xs' : 'text-[#5C498B]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2.5">
        <button
          onClick={() => pushSyncToast('Copied this week’s activities to Week of 17–21 Aug', 'Planner')}
          className="flex-1 py-2.5 rounded-full bg-white clay-card text-xs font-extrabold text-[#33274D] flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Copy className="w-3.5 h-3.5 text-[#7F5CEB]" /> Copy to Next Week
        </button>
        <button
          onClick={() => submitWeeklyPlan(plan.id)}
          className="flex-1 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Send className="w-3.5 h-3.5" /> Submit for Review
        </button>
      </div>

      {plan.adminComment && (
        <div className="rounded-[22px] p-3.5 bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE] clay-card border border-white text-xs font-semibold text-[#24598A]">
          <strong>Principal Feedback:</strong> {plan.adminComment}
        </div>
      )}

      {viewMode === 'Month' ? (
        <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
          <div className="text-xs font-extrabold text-[#2D1F54]">August 2026 Montessori Theme Overview</div>
          {[
            { wk: 'Week 1 (3–7 Aug)', theme: 'Practical Life Independence & Pouring', status: 'Completed' },
            { wk: 'Week 2 (10–14 Aug)', theme: 'Color Grading, Tamil Vowels & Clay Craft', status: plan.status },
            { wk: 'Week 3 (17–21 Aug)', theme: 'Botany Leaf Cabinet & Number Rods', status: 'Draft' },
            { wk: 'Week 4 (24–28 Aug)', theme: 'Grace & Courtesy + Grandparents Prep', status: 'Draft' },
          ].map((w) => (
            <div key={w.wk} className="p-3.5 rounded-[20px] bg-[#F7F3FD] clay-inset flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-[#2D1F54]">{w.wk}</div>
                <div className="text-[11px] font-medium text-[#64558A]">{w.theme}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-extrabold text-[#2F7D4E] shadow-xs shrink-0">
                {w.status}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {days.map((day, idx) => {
            const slots = plan.slots.filter((s) => s.day === day);
            return (
              <div key={day} className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-[10.5px] font-extrabold text-white uppercase ${dayPill[idx]}`}>
                    {day}
                  </span>
                  <button
                    onClick={() => setAddingDay(addingDay === day ? null : day)}
                    className="px-3 py-1 rounded-full bg-[#F5F0FE] text-[11px] font-extrabold text-[#6D4BD8] flex items-center gap-0.5 active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Activity
                  </button>
                </div>
                {slots.map((sl) => (
                  <div key={sl.id} className="p-3 rounded-[18px] bg-[#F7F3FD] clay-inset">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#2D1F54]">{sl.activity}</span>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white text-[#6D4BD8] shadow-xs shrink-0">{sl.area}</span>
                    </div>
                    <div className="text-[10.5px] font-medium text-[#64558A] mt-1">Materials: {sl.materials}</div>
                  </div>
                ))}
                {addingDay === day && (
                  <div className="pt-2.5 space-y-2 border-t border-[#F4EFFB]">
                    <input
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="Activity name"
                      className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select value={area} onChange={(e) => setArea(e.target.value as MontessoriArea)} className="px-3 py-2 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold outline-none">
                        {MONTESSORI_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                      <input
                        value={materials}
                        onChange={(e) => setMaterials(e.target.value)}
                        placeholder="Materials needed"
                        className="px-3 py-2 rounded-2xl bg-[#F5F1FC] clay-inset text-xs outline-none"
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (!activity.trim()) return;
                        updatePlanSlot(plan.id, day, activity.trim(), area, materials || 'Classroom shelf set');
                        setActivity('');
                        setMaterials('');
                        setAddingDay(null);
                      }}
                      className="w-full py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn"
                    >
                      Save Slot
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// 13. Gallery Upload (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherGalleryUploadScreen: React.FC = () => {
  const { students, albums, uploadGalleryPhoto, galleryRequireApproval, setTeacherScreen } = useApp();
  const [albumTitle, setAlbumTitle] = useState(albums[0]?.title || 'Morning Montessori Work Cycle');
  const [caption, setCaption] = useState('');
  const [taggedIds, setTaggedIds] = useState<string[]>(['stu-1', 'stu-3']);
  const [theme, setTheme] = useState<'wood' | 'garden' | 'art' | 'beads' | 'reading'>('garden');

  const toggleTag = (id: string) =>
    setTaggedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Gallery Upload
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">
            {galleryRequireApproval ? 'Moderation ON → sends to Principal queue' : 'Auto-publish ON → live to Parent Gallery'}
          </p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-sky text-white flex items-center justify-center shrink-0">
          <Camera className="w-4 h-4" />
        </span>
      </div>

      <div className="rounded-[28px] bg-white p-4 clay-card border border-white space-y-3.5">
        <div className="rounded-[22px] overflow-hidden shadow-xs">
          <MontessoriPhotoArt theme={theme} className="h-36 w-full" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1.5 pt-0.5 px-0.5">
          {(['wood', 'garden', 'art', 'beads', 'reading'] as const).map((th) => (
            <button
              key={th}
              onClick={() => setTheme(th)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold capitalize shrink-0 active:scale-95 transition-all ${
                theme === th
                  ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                  : 'bg-[#F5F1FC] text-[#5F4F83]'
              }`}
            >
              <Camera className="w-3 h-3 inline mr-1" /> {th}
            </button>
          ))}
        </div>

        <div>
          <label className="text-[11px] font-extrabold text-[#5F4F83]">Album (Existing or New)</label>
          <input
            value={albumTitle}
            onChange={(e) => setAlbumTitle(e.target.value)}
            className="w-full mt-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none"
          />
        </div>

        <div>
          <label className="text-[11px] font-extrabold text-[#5F4F83]">Tag Children (Manual multi-select)</label>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {students.slice(0, 5).map((s) => {
              const active = taggedIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleTag(s.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1 active:scale-95 transition-all ${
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
        </div>

        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Add a warm caption for parents..."
          className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
        />

        <button
          onClick={() => {
            uploadGalleryPhoto(
              albumTitle.trim() || 'Daily Class Photos',
              'Casa Primary A',
              caption.trim() || 'Joyful Montessori exploration in Casa Primary A',
              taggedIds,
              theme
            );
            setCaption('');
            setTeacherScreen('home');
          }}
          className="w-full tap-target py-3.5 rounded-full clay-icon-peach text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-95"
        >
          <Upload className="w-4 h-4" /> Publish to Gallery
        </button>
      </div>
    </div>
  );
};

// 14. Class Broadcast (WhatsApp) (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherBroadcastScreen: React.FC = () => {
  const { sendNotice, setTeacherScreen } = useApp();
  const [scope, setScope] = useState<'Casa Primary A' | 'Selected Parents'>('Casa Primary A');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            Class Broadcast
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Delivered via WhatsApp + Official Parent Notice</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center shrink-0">
          <Megaphone className="w-4 h-4" />
        </span>
      </div>

      <div className="rounded-[28px] bg-white p-4 clay-card border border-white space-y-3.5">
        <div className="grid grid-cols-2 gap-1.5 bg-[#EFEAFA] p-1 rounded-full clay-inset">
          {(['Casa Primary A', 'Selected Parents'] as const).map((sc) => (
            <button
              key={sc}
              onClick={() => setScope(sc)}
              className={`py-2.5 rounded-full text-xs font-extrabold transition-all ${
                scope === sc ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'
              }`}
            >
              {sc}
            </button>
          ))}
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Short subject (e.g., Bring extra cotton apron tomorrow)"
          className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none"
        />
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message to parents..."
          className="w-full p-3.5 rounded-[22px] bg-[#F5F1FC] clay-inset text-xs font-medium text-[#2D1F54] outline-none"
        />
        <button
          onClick={() => {
            if (!message.trim()) return;
            sendNotice(title.trim() || 'Message from Ms. Kavitha (Casa Primary A)', message.trim(), 'General', scope);
            setTitle('');
            setMessage('');
            setTeacherScreen('home');
          }}
          className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#34D873] to-[#1DB954] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
          style={{
            boxShadow: '0 6px 14px -2px rgba(29, 185, 84, 0.38), inset 0 2px 2px rgba(255,255,255,0.4)',
          }}
        >
          <Megaphone className="w-4 h-4" /> Send via WhatsApp
        </button>
      </div>
    </div>
  );
};

// 4. My Attendance & Leave (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherMyAttendanceScreen: React.FC = () => {
  const { staff, activeTeacherId, toggleTeacherBreak, leaves, applyStaffLeave, setTeacherScreen } = useApp();
  const me = staff.find((s) => s.id === activeTeacherId) || staff[0];
  const myLeaves = leaves.filter((l) => l.staffId === me.id);
  const [showApply, setShowApply] = useState(false);
  const [leaveType, setLeaveType] = useState<LeaveRequest['leaveType']>('Casual');
  const [fromDate, setFromDate] = useState('2026-08-20');
  const [toDate, setToDate] = useState('2026-08-20');
  const [reason, setReason] = useState('');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button onClick={() => setTeacherScreen('profile')} className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 shrink-0">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-[#2D1F54] leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            My Attendance & Leave
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Self-serve log, breaks & leave balance</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4" />
        </span>
      </div>

      {/* Punch Log + Break Tracker */}
      <div className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2">
        <div>
          <div className="text-xs font-extrabold text-[#2D1F54]">Today’s RFID Log</div>
          <div className="text-xs text-[#2F7D4E] font-bold mt-0.5">Punch-In: {me.punchIn || '08:12 AM'}</div>
        </div>
        <button
          onClick={() => toggleTeacherBreak(me.id)}
          className={`px-4 py-2.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition-all ${
            me.onBreak ? 'clay-icon-peach text-white' : 'clay-icon-butter text-white'
          }`}
        >
          <Coffee className="w-4 h-4" /> {me.onBreak ? `End Break (${me.breakStart})` : 'Start Break'}
        </button>
      </div>

      {/* Leave Balance — 3 Pastel Clay KPI Tiles */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-[22px] bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC] p-3.5 clay-card border border-white">
          <div className="text-xl font-extrabold text-[#5B478F]">{me.leaveBalance.casual}</div>
          <div className="text-[10.5px] font-bold text-[#6D5D93]">Casual</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] p-3.5 clay-card border border-white">
          <div className="text-xl font-extrabold text-[#D8516B]">{me.leaveBalance.sick}</div>
          <div className="text-[10.5px] font-bold text-[#8E5663]">Sick</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE] p-3.5 clay-card border border-white">
          <div className="text-xl font-extrabold text-[#24598A]">{me.leaveBalance.earned}</div>
          <div className="text-[10.5px] font-bold text-[#4C688A]">Earned</div>
        </div>
      </div>

      <button
        onClick={() => setShowApply((v) => !v)}
        className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white font-extrabold text-xs clay-pill-btn active:scale-95"
      >
        + Apply Leave
      </button>

      {showApply && (
        <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
          <select value={leaveType} onChange={(e) => setLeaveType(e.target.value as LeaveRequest['leaveType'])} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none">
            <option value="Casual">Casual Leave</option>
            <option value="Sick">Sick Leave</option>
            <option value="Earned">Earned Leave</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold outline-none" />
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold outline-none" />
          </div>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for leave" className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none" />
          <button
            onClick={() => {
              applyStaffLeave(me.id, leaveType, fromDate, toDate, reason || 'Personal leave');
              setShowApply(false);
              setReason('');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
          >
            Submit Leave Request
          </button>
        </div>
      )}

      {/* Leave Status List */}
      <div className="space-y-2.5">
        {myLeaves.map((lv) => (
          <div key={lv.id} className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-extrabold text-[#2D1F54]">{lv.leaveType} Leave · {lv.fromDate}</div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${
                lv.status === 'Approved'
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'
                  : lv.status === 'Rejected'
                  ? 'clay-icon-peach'
                  : 'clay-icon-butter'
              }`}>
                {lv.status}
              </span>
            </div>
            <div className="text-[11px] font-medium text-[#64558A]">{lv.reason}</div>
            {lv.adminComment && <div className="text-[10.5px] font-bold text-[#2F7D4E] pt-0.5">Admin: {lv.adminComment}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

// 15. Teacher My Profile (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const TeacherProfileScreen: React.FC = () => {
  const {
    language,
    setLanguage,
    staff,
    activeTeacherId,
    addStaffQualification,
    setTeacherLoggedIn,
    setTeacherScreen,
  } = useApp();
  const me = staff.find((s) => s.id === activeTeacherId) || staff[0];
  const [showCertForm, setShowCertForm] = useState(false);
  const [certTitle, setCertTitle] = useState('');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Teacher Profile Banner */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-4 clay-card border border-white/80 flex items-center gap-3.5">
        <div className="w-16 h-16 rounded-2xl bg-white/95 clay-card p-1 flex items-end justify-center overflow-hidden shrink-0 border-2 border-white">
          <img src="/teacher-login-hero.png" alt={me.name} className="w-14 h-14 object-contain" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-extrabold text-[#2D1F54] truncate" style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}>
            {me.name}
          </h1>
          <div className="text-xs font-semibold text-[#5C498B] truncate">{me.role} · {me.assignedClass}</div>
          <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-white text-[10.5px] font-extrabold text-[#2F7D4E] shadow-xs">
            Smart Card: {me.rfidCardId}
          </span>
        </div>
      </div>

      {/* My Attendance & Leave Shortcut */}
      <button
        onClick={() => setTeacherScreen('my-attendance')}
        className="w-full rounded-[24px] bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC] p-4 clay-card clay-card-hover border border-white/90 flex items-center justify-between gap-2.5"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </span>
          <div className="text-left min-w-0">
            <div className="text-xs font-extrabold text-[#3D2531]">My Attendance, Breaks & Leave</div>
            <div className="text-[11px] font-semibold text-[#7A545E]">Casual: {me.leaveBalance.casual} · Sick: {me.leaveBalance.sick}</div>
          </div>
        </div>
        <span className="w-8 h-8 rounded-full bg-white/90 text-[#D8516B] flex items-center justify-center shadow-xs shrink-0">
          <ChevronRight className="w-4 h-4" />
        </span>
      </button>

      {/* Qualifications & Certifications */}
      <div className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-[#2D1F54] flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl clay-icon-butter text-white flex items-center justify-center">
              <Award className="w-3.5 h-3.5" />
            </span>
            Qualifications & Certifications
          </div>
          <button onClick={() => setShowCertForm((v) => !v)} className="px-2.5 py-1 rounded-full bg-[#F5F0FE] text-[11px] font-extrabold text-[#6D4BD8]">
            + Upload Doc
          </button>
        </div>
        {showCertForm && (
          <div className="flex gap-2">
            <input
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              placeholder="Certificate name..."
              className="flex-1 px-3 py-2 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none"
            />
            <button
              onClick={() => {
                if (!certTitle.trim()) return;
                addStaffQualification(me.id, certTitle.trim(), 'Verified Upload', '2026', `${certTitle.trim().replace(/\s+/g, '_')}.pdf`);
                setCertTitle('');
                setShowCertForm(false);
              }}
              className="px-4 py-2 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
            >
              Save
            </button>
          </div>
        )}
        {me.qualifications.map((q) => (
          <div key={q.id} className="p-3 rounded-[18px] bg-[#F7F3FD] clay-inset flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-[#2D1F54]">{q.title}</div>
              <div className="text-[10.5px] font-semibold text-[#64558A]">{q.institution} · {q.year}</div>
            </div>
            <FileText className="w-4 h-4 text-[#6D4BD8] shrink-0" />
          </div>
        ))}
      </div>

      {/* Performance Review Summary (Read-only) */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6] p-4 clay-card border border-white space-y-2.5">
        <div className="text-xs font-extrabold text-[#4E3912] flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl clay-icon-butter text-white flex items-center justify-center">
            <Star className="w-3.5 h-3.5" />
          </span>
          Performance Review Summary (View Only)
        </div>
        {me.reviews.map((r) => (
          <div key={r.id} className="p-3 rounded-[18px] bg-white/85 clay-inset text-xs space-y-1">
            <div className="flex justify-between font-extrabold text-[#2D1F54]">
              <span>{r.period}</span>
              <span className="text-[#2F7D4E]">★ {((r.pedagogyRating + r.punctualityRating + r.parentCommRating) / 3).toFixed(1)} / 5</span>
            </div>
            <p className="text-[#544675] font-medium">“{r.comments}”</p>
            <div className="text-[10px] font-bold text-[#7A6D99]">— {r.reviewer}</div>
          </div>
        ))}
      </div>

      {/* Language Toggle */}
      <div className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[#2D1F54] flex items-center gap-2">
          <span className="w-9 h-9 rounded-2xl clay-icon-sky text-white flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </span>
          Language / மொழி
        </span>
        <div className="inline-flex rounded-full bg-[#EFEAFA] p-1 clay-inset">
          <button onClick={() => setLanguage('en')} className={`px-3 py-1 rounded-full text-xs font-extrabold ${language === 'en' ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'}`}>English</button>
          <button onClick={() => setLanguage('ta')} className={`px-3 py-1 rounded-full text-xs font-extrabold ${language === 'ta' ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'}`}>தமிழ்</button>
        </div>
      </div>

      <button
        onClick={() => {
          setTeacherLoggedIn(false);
          setTeacherScreen('login');
        }}
        className="w-full tap-target py-3.5 rounded-full clay-icon-peach text-white font-extrabold text-xs flex items-center justify-center gap-2 active:scale-95"
      >
        <LogOut className="w-4 h-4" /> Log Out (Test RFID Punch-In Screen)
      </button>
    </div>
  );
};
