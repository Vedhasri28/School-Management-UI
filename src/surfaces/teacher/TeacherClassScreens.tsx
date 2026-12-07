import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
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
  Users,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import { MONTESSORI_AREAS } from '../../store/seedData';
import { MontessoriPhotoArt } from '../../components/shared/Visuals';
import { LeaveRequest, MontessoriArea } from '../../types';

// My Class Hub (Fast launcher for pedagogical tools)
export const TeacherMyClassHubScreen: React.FC = () => {
  const { setTeacherScreen } = useApp();
  const tools = [
    { id: 'montessori-tracker', title: 'Montessori Tracker Entry', desc: '1-tap Introduced / Practicing / Mastered', emoji: '🧱' },
    { id: 'work-cycle', title: 'Work Cycle Tracker', desc: 'Log materials chosen & duration', emoji: '⏱️' },
    { id: 'ilp', title: 'Individual Learning Plan (ILP)', desc: 'Strengths, support areas & goals', emoji: '🌱' },
    { id: 'milestones', title: 'Milestone Tracker', desc: 'Celebrate & publish firsts to Portfolio', emoji: '✨' },
    { id: 'conferences', title: 'Parent Conference Log', desc: 'Schedule meetings & publish notes', emoji: '🤝' },
    { id: 'gallery-upload', title: 'Gallery Upload', desc: 'Publish class photos & tag children', emoji: '📸' },
    { id: 'broadcast', title: 'Class Broadcast (WhatsApp)', desc: 'One-tap official message to class parents', emoji: '📣' },
  ];

  return (
    <div className="px-4 pt-4 pb-6 space-y-3">
      <div>
        <h1 className="font-display text-xl font-bold text-[#2C241E]">My Class · Casa Primary A</h1>
        <p className="text-xs text-[#6B5E54]">Montessori pedagogy & parent tools</p>
      </div>
      <div className="space-y-2">
        {tools.map((item) => (
          <button
            key={item.id}
            onClick={() => setTeacherScreen(item.id)}
            className="w-full montessori-card montessori-card-hover rounded-2xl p-3.5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-lg flex items-center justify-center">
                {item.emoji}
              </span>
              <div className="text-left">
                <div className="text-sm font-bold text-[#2C241E]">{item.title}</div>
                <div className="text-[11px] text-[#6B5E54]">{item.desc}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9A8D82]" />
          </button>
        ))}
      </div>
    </div>
  );
};

// 8. Work Cycle Tracker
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Work Cycle Tracker</h1>
          <p className="text-xs text-[#6B5E54]">Uninterrupted morning cycle activity log</p>
        </div>
      </div>

      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {students.slice(0, 5).map((s) => (
            <button
              key={s.id}
              onClick={() => setStudentId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 border ${
                studentId === s.id ? 'bg-[#C86446] text-white border-[#C86446]' : 'bg-[#FAF7F2] text-[#2C241E] border-[#EAE1D3]'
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
          className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-semibold"
        >
          {materials.map((m) => (
            <option key={m.name} value={m.name}>{m.name} ({m.area})</option>
          ))}
        </select>

        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Focus & concentration notes..."
          className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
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
          className="w-full tap-target py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Start Work Cycle Session
        </button>
      </div>

      <div className="space-y-2">
        {workCycles.map((wc) => {
          const stu = students.find((s) => s.id === wc.studentId);
          return (
            <div key={wc.id} className="montessori-card rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#2C241E]">{wc.material}</div>
                <div className="text-[11px] text-[#6B5E54]">{stu?.name} · {wc.startTime} · {wc.durationMin} mins</div>
                <div className="text-[11px] text-[#9A8D82] mt-0.5">{wc.notes}</div>
              </div>
              <button
                onClick={() => toggleWorkCycleComplete(wc.id)}
                className={`px-3 py-2 rounded-xl text-[11px] font-bold shrink-0 ${
                  wc.completed ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'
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

// 9. Individual Learning Plan (ILP)
export const TeacherIlpScreen: React.FC = () => {
  const { students, addIlpGoal, updateIlpReviewDate, setTeacherScreen } = useApp();
  const [studentId, setStudentId] = useState('stu-1');
  const [bucket, setBucket] = useState<'strengths' | 'supportAreas' | 'focusGoals'>('focusGoals');
  const [goalText, setGoalText] = useState('');

  const stu = students.find((s) => s.id === studentId) || students[0];
  const templates = ['Independent buttoning frame', 'Count Golden Beads to 20', 'Identify 5 Tamil vowels'];

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Individual Learning Plan</h1>
          <p className="text-xs text-[#6B5E54]">Visible read-only to parents</p>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {students.slice(0, 5).map((s) => (
          <button
            key={s.id}
            onClick={() => setStudentId(s.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 border ${
              studentId === s.id ? 'bg-[#2C241E] text-white border-[#2C241E]' : 'bg-white text-[#2C241E] border-[#EAE1D3]'
            }`}
          >
            {s.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Child Summary + Review Date */}
      <div className="montessori-card rounded-2xl p-3.5 flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-[#2C241E]">{stu.name}</div>
          <div className="text-[11px] text-[#6B5E54]">{stu.ageLabel} · {stu.className}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-bold text-[#6B5E54]">Review Reminder</div>
          <input
            type="date"
            value={stu.ilp.reviewDate}
            onChange={(e) => updateIlpReviewDate(stu.id, e.target.value)}
            className="text-xs font-bold text-[#C86446] bg-[#FDF1EC] px-2 py-1 rounded-lg mt-0.5"
          />
        </div>
      </div>

      {/* Add Goal Card */}
      <div className="montessori-card rounded-2xl p-4 space-y-2.5">
        <div className="grid grid-cols-3 gap-1">
          {[
            { k: 'strengths' as const, label: 'Strength' },
            { k: 'supportAreas' as const, label: 'Support' },
            { k: 'focusGoals' as const, label: 'Focus Goal' },
          ].map((b) => (
            <button
              key={b.k}
              onClick={() => setBucket(b.k)}
              className={`py-2 rounded-xl text-[11px] font-bold ${
                bucket === b.k ? 'bg-[#C86446] text-white' : 'bg-[#FAF7F2] text-[#6B5E54]'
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
            className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
          />
          <button
            onClick={() => {
              addIlpGoal(stu.id, bucket, goalText);
              setGoalText('');
            }}
            className="px-3.5 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            + Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {templates.map((tpl) => (
            <button
              key={tpl}
              onClick={() => setGoalText(tpl)}
              className="px-2.5 py-1 rounded-full bg-[#F4EFE6] text-[10px] font-semibold text-[#6B5E54]"
            >
              + {tpl}
            </button>
          ))}
        </div>
      </div>

      {/* Existing ILP Buckets */}
      <div className="space-y-2.5">
        <div className="montessori-card rounded-2xl p-3.5">
          <div className="text-xs font-bold text-[#4A7C59] mb-1.5 flex items-center gap-1"><Target className="w-3.5 h-3.5" /> Current Focus Goals</div>
          <ul className="space-y-1 text-xs text-[#2C241E]">
            {stu.ilp.focusGoals.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
        <div className="montessori-card rounded-2xl p-3.5">
          <div className="text-xs font-bold text-[#C86446] mb-1.5">Strengths</div>
          <ul className="space-y-1 text-xs text-[#2C241E]">
            {stu.ilp.strengths.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
        <div className="montessori-card rounded-2xl p-3.5">
          <div className="text-xs font-bold text-[#B87D14] mb-1.5">Areas Needing Support</div>
          <ul className="space-y-1 text-xs text-[#2C241E]">
            {stu.ilp.supportAreas.map((g, i) => <li key={i}>• {g}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

// 10. Milestone Tracker
export const TeacherMilestonesScreen: React.FC = () => {
  const { students, milestones, addMilestone, setTeacherScreen } = useApp();
  const [studentId, setStudentId] = useState('stu-1');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MontessoriArea>('Practical Life');
  const [note, setNote] = useState('');

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Milestone Tracker</h1>
          <p className="text-xs text-[#6B5E54]">Celebrate firsts · Syncs to Parent Portfolio strip</p>
        </div>
      </div>

      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold"
          >
            {students.slice(0, 5).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as MontessoriArea)}
            className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold"
          >
            {MONTESSORI_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Milestone title (e.g., Completed 10-piece puzzle)"
          className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Short joyful note..."
          className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
        />
        <button
          onClick={() => {
            if (!title.trim()) return;
            addMilestone({ studentId, title: title.trim(), category, note: note || 'Recorded during morning work cycle.', icon: '🌟' });
            setTitle('');
            setNote('');
          }}
          className="w-full tap-target py-2.5 rounded-xl bg-[#D99B26] text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" /> + Add Milestone Badge
        </button>
      </div>

      <div className="space-y-2">
        {milestones.map((m) => {
          const stu = students.find((s) => s.id === m.studentId);
          return (
            <div key={m.id} className="montessori-card rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF5E2] flex items-center justify-center text-lg shrink-0">{m.icon}</div>
              <div>
                <div className="text-xs font-bold text-[#2C241E]">{m.title}</div>
                <div className="text-[11px] text-[#6B5E54]">{stu?.name} · {m.category} · {m.date}</div>
                <p className="text-[11px] text-[#9A8D82] mt-0.5">{m.note}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 11. Parent Conference Log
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setTeacherScreen('my-class')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-[#2C241E]">Parent Conferences</h1>
            <p className="text-xs text-[#6B5E54]">Schedule & publish meeting notes</p>
          </div>
        </div>
        <button onClick={() => setShowNew((v) => !v)} className="px-3 py-2 rounded-xl bg-[#C86446] text-white text-xs font-bold">
          + Schedule
        </button>
      </div>

      {showNew && (
        <div className="montessori-card rounded-2xl p-4 space-y-2.5 border-[#C86446]">
          <select value={stuId} onChange={(e) => setStuId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
            {students.slice(0, 5).map((s) => <option key={s.id} value={s.id}>{s.name} ({s.guardianName})</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
            <input value={time} onChange={(e) => setTime(e.target.value)} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <button
            onClick={() => {
              scheduleConference(stuId, date, time);
              setShowNew(false);
            }}
            className="w-full py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Confirm Slot
          </button>
        </div>
      )}

      <div className="space-y-3">
        {conferences.map((c) => {
          const stu = students.find((s) => s.id === c.studentId);
          return (
            <div key={c.id} className="montessori-card rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[#2C241E]">{stu?.name} · {c.parentName}</div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${c.status === 'Completed' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'}`}>
                  {c.status}
                </span>
              </div>
              <div className="text-[11px] text-[#6B5E54]">{c.date} · {c.time}</div>
              <p className="text-xs text-[#2C241E] bg-[#FAF7F2] p-2.5 rounded-xl">{c.notes}</p>
              {c.status !== 'Completed' && (
                editingId === c.id ? (
                  <div className="space-y-2 pt-2 border-t border-[#F0E8DC]">
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Meeting discussion summary..."
                      className="w-full p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
                    />
                    <input
                      value={actionItem}
                      onChange={(e) => setActionItem(e.target.value)}
                      placeholder="Action item for home/school..."
                      className="w-full px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
                    />
                    <button
                      onClick={() => {
                        completeConference(c.id, notes || c.notes, actionItem ? [actionItem] : ['Follow up in 3 weeks']);
                        setEditingId(null);
                        setNotes('');
                        setActionItem('');
                      }}
                      className="w-full py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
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
                    className="w-full py-2 rounded-xl bg-[#FDF1EC] text-[#C86446] text-xs font-bold"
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

// 12. Weekly / Monthly Planner
export const TeacherPlannerScreen: React.FC = () => {
  const { plans, updatePlanSlot, submitWeeklyPlan, pushSyncToast } = useApp();
  const plan = plans[0];
  const [viewMode, setViewMode] = useState<'Week' | 'Month'>('Week');
  const [addingDay, setAddingDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | null>(null);
  const [activity, setActivity] = useState('');
  const [area, setArea] = useState<MontessoriArea>('Practical Life');
  const [materials, setMaterials] = useState('');

  const days: Array<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'> = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[#2C241E]">Curriculum Planner</h1>
          <p className="text-xs text-[#6B5E54]">{plan.weekLabel} · {plan.status}</p>
        </div>
        <div className="inline-flex rounded-xl bg-[#EFE8DC] p-1">
          {(['Week', 'Month'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${viewMode === m ? 'bg-white text-[#2C241E]' : 'text-[#6B5E54]'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => pushSyncToast('Copied this week’s activities to Week of 17–21 Aug', 'Planner')}
          className="flex-1 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-xs font-bold text-[#2C241E] flex items-center justify-center gap-1.5"
        >
          <Copy className="w-3.5 h-3.5 text-[#C86446]" /> Copy to Next Week
        </button>
        <button
          onClick={() => submitWeeklyPlan(plan.id)}
          className="flex-1 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" /> Submit for Review
        </button>
      </div>

      {plan.adminComment && (
        <div className="rounded-2xl p-3 bg-[#EBF4F9] border border-[#C5DFEE] text-xs text-[#2F6686]">
          <strong>Principal Feedback:</strong> {plan.adminComment}
        </div>
      )}

      {viewMode === 'Month' ? (
        <div className="montessori-card rounded-2xl p-4 space-y-3">
          <div className="text-xs font-bold text-[#2C241E]">August 2026 Montessori Theme Overview</div>
          {[
            { wk: 'Week 1 (3–7 Aug)', theme: 'Practical Life Independence & Pouring', status: 'Completed' },
            { wk: 'Week 2 (10–14 Aug)', theme: 'Color Grading, Tamil Vowels & Clay Craft', status: plan.status },
            { wk: 'Week 3 (17–21 Aug)', theme: 'Botany Leaf Cabinet & Number Rods', status: 'Draft' },
            { wk: 'Week 4 (24–28 Aug)', theme: 'Grace & Courtesy + Grandparents Prep', status: 'Draft' },
          ].map((w) => (
            <div key={w.wk} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#2C241E]">{w.wk}</div>
                <div className="text-[11px] text-[#6B5E54]">{w.theme}</div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#4A7C59] border border-[#EAE1D3]">
                {w.status}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {days.map((day) => {
            const slots = plan.slots.filter((s) => s.day === day);
            return (
              <div key={day} className="montessori-card rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#C86446] uppercase">{day}</span>
                  <button
                    onClick={() => setAddingDay(addingDay === day ? null : day)}
                    className="text-[11px] font-bold text-[#4A7C59] flex items-center gap-0.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Activity
                  </button>
                </div>
                {slots.map((sl) => (
                  <div key={sl.id} className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2C241E]">{sl.activity}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF5F0] text-[#326141]">{sl.area}</span>
                    </div>
                    <div className="text-[10px] text-[#6B5E54] mt-0.5">Materials: {sl.materials}</div>
                  </div>
                ))}
                {addingDay === day && (
                  <div className="pt-2 space-y-2 border-t border-[#F0E8DC]">
                    <input
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="Activity name"
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select value={area} onChange={(e) => setArea(e.target.value as MontessoriArea)} className="px-2.5 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs">
                        {MONTESSORI_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                      <input
                        value={materials}
                        onChange={(e) => setMaterials(e.target.value)}
                        placeholder="Materials needed"
                        className="px-2.5 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs"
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
                      className="w-full py-2 rounded-xl bg-[#2C241E] text-white text-xs font-bold"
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

// 13. Gallery Upload
export const TeacherGalleryUploadScreen: React.FC = () => {
  const { students, albums, uploadGalleryPhoto, galleryRequireApproval, setTeacherScreen } = useApp();
  const [albumTitle, setAlbumTitle] = useState(albums[0]?.title || 'Morning Montessori Work Cycle');
  const [caption, setCaption] = useState('');
  const [taggedIds, setTaggedIds] = useState<string[]>(['stu-1', 'stu-3']);
  const [theme, setTheme] = useState<'wood' | 'garden' | 'art' | 'beads' | 'reading'>('garden');

  const toggleTag = (id: string) =>
    setTaggedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Gallery Upload</h1>
          <p className="text-xs text-[#6B5E54]">
            {galleryRequireApproval ? 'Moderation ON → sends to Principal queue' : 'Auto-publish ON → live to Parent Gallery'}
          </p>
        </div>
      </div>

      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <MontessoriPhotoArt theme={theme} className="h-36 w-full" />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {(['wood', 'garden', 'art', 'beads', 'reading'] as const).map((th) => (
            <button
              key={th}
              onClick={() => setTheme(th)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold capitalize border ${
                theme === th ? 'bg-[#C86446] text-white border-[#C86446]' : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
              }`}
            >
              <Camera className="w-3 h-3 inline mr-1" /> {th}
            </button>
          ))}
        </div>

        <div>
          <label className="text-[11px] font-bold text-[#6B5E54]">Album (Existing or New)</label>
          <input
            value={albumTitle}
            onChange={(e) => setAlbumTitle(e.target.value)}
            className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-semibold"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-[#6B5E54]">Tag Children (Manual multi-select)</label>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {students.slice(0, 5).map((s) => {
              const active = taggedIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleTag(s.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 ${
                    active ? 'bg-[#4A7C59] text-white border-[#4A7C59]' : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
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
          className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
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
          className="w-full tap-target py-3.5 rounded-2xl bg-[#C86446] text-white font-bold text-sm flex items-center justify-center gap-2"
        >
          <Upload className="w-4 h-4" /> Publish to Gallery
        </button>
      </div>
    </div>
  );
};

// 14. Class Broadcast (WhatsApp + In-App Notice)
export const TeacherBroadcastScreen: React.FC = () => {
  const { sendNotice, setTeacherScreen } = useApp();
  const [scope, setScope] = useState<'Casa Primary A' | 'Selected Parents'>('Casa Primary A');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">Class Broadcast</h1>
          <p className="text-xs text-[#6B5E54]">Delivered via WhatsApp + Official Parent Notice</p>
        </div>
      </div>

      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {(['Casa Primary A', 'Selected Parents'] as const).map((sc) => (
            <button
              key={sc}
              onClick={() => setScope(sc)}
              className={`py-2.5 rounded-xl text-xs font-bold border ${
                scope === sc ? 'bg-[#2C241E] text-white border-[#2C241E]' : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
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
          className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-semibold"
        />
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message to parents..."
          className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
        />
        <button
          onClick={() => {
            if (!message.trim()) return;
            sendNotice(title.trim() || 'Message from Ms. Kavitha (Casa Primary A)', message.trim(), 'General', scope);
            setTitle('');
            setMessage('');
            setTeacherScreen('home');
          }}
          className="w-full tap-target py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-sm flex items-center justify-center gap-2"
        >
          <Megaphone className="w-4 h-4" /> Send via WhatsApp
        </button>
      </div>
    </div>
  );
};

// 4. My Attendance & Leave (Teacher Self-Serve)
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setTeacherScreen('profile')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">My Attendance & Leave</h1>
          <p className="text-xs text-[#6B5E54]">Self-serve log, breaks & leave balance</p>
        </div>
      </div>

      {/* Punch Log + Break Tracker */}
      <div className="montessori-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-[#2C241E]">Today’s RFID Log</div>
            <div className="text-xs text-[#4A7C59] font-semibold mt-0.5">Punch-In: {me.punchIn || '08:12 AM'}</div>
          </div>
          <button
            onClick={() => toggleTeacherBreak(me.id)}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
              me.onBreak ? 'bg-[#C86446] text-white' : 'bg-[#FDF5E2] text-[#A46B0E]'
            }`}
          >
            <Coffee className="w-4 h-4" /> {me.onBreak ? `End Break (${me.breakStart})` : 'Start Break'}
          </button>
        </div>
      </div>

      {/* Leave Balance */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-xl font-bold text-[#4A7C59]">{me.leaveBalance.casual}</div>
          <div className="text-[10px] font-bold text-[#6B5E54]">Casual</div>
        </div>
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-xl font-bold text-[#C86446]">{me.leaveBalance.sick}</div>
          <div className="text-[10px] font-bold text-[#6B5E54]">Sick</div>
        </div>
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-xl font-bold text-[#3B7A9E]">{me.leaveBalance.earned}</div>
          <div className="text-[10px] font-bold text-[#6B5E54]">Earned</div>
        </div>
      </div>

      <button
        onClick={() => setShowApply((v) => !v)}
        className="w-full tap-target py-3 rounded-2xl bg-[#2C241E] text-white font-bold text-xs"
      >
        + Apply Leave
      </button>

      {showApply && (
        <div className="montessori-card rounded-2xl p-4 space-y-2.5 border-[#C86446]">
          <select value={leaveType} onChange={(e) => setLeaveType(e.target.value as LeaveRequest['leaveType'])} className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
            <option value="Casual">Casual Leave</option>
            <option value="Sick">Sick Leave</option>
            <option value="Earned">Earned Leave</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for leave" className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <button
            onClick={() => {
              applyStaffLeave(me.id, leaveType, fromDate, toDate, reason || 'Personal leave');
              setShowApply(false);
              setReason('');
            }}
            className="w-full py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Submit Leave Request
          </button>
        </div>
      )}

      {/* Leave Status List */}
      <div className="space-y-2">
        {myLeaves.map((lv) => (
          <div key={lv.id} className="montessori-card rounded-2xl p-3.5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-[#2C241E]">{lv.leaveType} Leave · {lv.fromDate}</div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                lv.status === 'Approved' ? 'bg-[#E9F4EC] text-[#326141]' : lv.status === 'Rejected' ? 'bg-[#FCECE9] text-[#B34331]' : 'bg-[#FDF5E2] text-[#A46B0E]'
              }`}>
                {lv.status}
              </span>
            </div>
            <div className="text-[11px] text-[#6B5E54] mt-1">{lv.reason}</div>
            {lv.adminComment && <div className="text-[10px] text-[#4A7C59] mt-1">Admin: {lv.adminComment}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

// 15. Teacher My Profile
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="montessori-card rounded-2xl p-4 flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-[#C86446] text-white font-bold text-lg flex items-center justify-center">
          {me.initials}
        </div>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{me.name}</h1>
          <div className="text-xs text-[#6B5E54]">{me.role} · {me.assignedClass}</div>
          <div className="text-[11px] font-semibold text-[#4A7C59]">Smart Card: {me.rfidCardId}</div>
        </div>
      </div>

      <button
        onClick={() => setTeacherScreen('my-attendance')}
        className="w-full montessori-card montessori-card-hover rounded-2xl p-3.5 flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-[#C86446]" />
          <div className="text-left">
            <div className="text-xs font-bold text-[#2C241E]">My Attendance, Breaks & Leave</div>
            <div className="text-[11px] text-[#6B5E54]">Casual: {me.leaveBalance.casual} · Sick: {me.leaveBalance.sick}</div>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#9A8D82]" />
      </button>

      {/* Qualifications & Certifications */}
      <div className="montessori-card rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-[#2C241E] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#D99B26]" /> Qualifications & Certifications
          </div>
          <button onClick={() => setShowCertForm((v) => !v)} className="text-[11px] font-bold text-[#C86446]">
            + Upload Doc
          </button>
        </div>
        {showCertForm && (
          <div className="flex gap-2">
            <input
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              placeholder="Certificate name..."
              className="flex-1 px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
            />
            <button
              onClick={() => {
                if (!certTitle.trim()) return;
                addStaffQualification(me.id, certTitle.trim(), 'Verified Upload', '2026', `${certTitle.trim().replace(/\s+/g, '_')}.pdf`);
                setCertTitle('');
                setShowCertForm(false);
              }}
              className="px-3 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
            >
              Save
            </button>
          </div>
        )}
        {me.qualifications.map((q) => (
          <div key={q.id} className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#2C241E]">{q.title}</div>
              <div className="text-[10px] text-[#6B5E54]">{q.institution} · {q.year}</div>
            </div>
            <FileText className="w-4 h-4 text-[#4A7C59]" />
          </div>
        ))}
      </div>

      {/* Performance Review Summary (Read-only) */}
      <div className="montessori-card rounded-2xl p-4 space-y-2">
        <div className="text-xs font-bold text-[#2C241E] flex items-center gap-1.5">
          <Star className="w-4 h-4 text-[#D99B26]" /> Performance Review Summary (View Only)
        </div>
        {me.reviews.map((r) => (
          <div key={r.id} className="p-3 rounded-xl bg-[#FAF7F2] text-xs space-y-1">
            <div className="flex justify-between font-bold text-[#2C241E]">
              <span>{r.period}</span>
              <span className="text-[#4A7C59]">★ {((r.pedagogyRating + r.punctualityRating + r.parentCommRating) / 3).toFixed(1)} / 5</span>
            </div>
            <p className="text-[#6B5E54]">“{r.comments}”</p>
            <div className="text-[10px] text-[#9A8D82]">— {r.reviewer}</div>
          </div>
        ))}
      </div>

      {/* Language Toggle */}
      <div className="montessori-card rounded-2xl p-3.5 flex items-center justify-between">
        <span className="text-xs font-bold text-[#2C241E] flex items-center gap-2"><Globe className="w-4 h-4 text-[#C86446]" /> Language / மொழி</span>
        <div className="inline-flex rounded-xl bg-[#F4EFE6] p-1">
          <button onClick={() => setLanguage('en')} className={`px-3 py-1 rounded-lg text-xs font-bold ${language === 'en' ? 'bg-white' : 'text-[#6B5E54]'}`}>English</button>
          <button onClick={() => setLanguage('ta')} className={`px-3 py-1 rounded-lg text-xs font-bold ${language === 'ta' ? 'bg-white' : 'text-[#6B5E54]'}`}>தமிழ்</button>
        </div>
      </div>

      <button
        onClick={() => {
          setTeacherLoggedIn(false);
          setTeacherScreen('login');
        }}
        className="w-full tap-target py-3 rounded-2xl bg-[#FCECE9] text-[#B34331] font-bold text-xs flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" /> Log Out (Test RFID Punch-In Screen)
      </button>
    </div>
  );
};
