import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  Edit3,
  FileText,
  Lock,
  Plus,
  Radio,
  Search,
  Send,
  ShieldAlert,
  Star,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BrandLeafMark } from '../../components/shared/Visuals';

// 1. Admin Login
export const AdminLoginScreen: React.FC = () => {
  const { setAdminLoggedIn, setAdminRole, setAdminScreen, pushSyncToast } = useApp();
  const [email, setEmail] = useState('principal@thulirmontessori.in');
  const [password, setPassword] = useState('••••••••••••');
  const [forgotSent, setForgotSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const detectedRole = email.toLowerCase().includes('account') ? 'accountant' : 'principal';
    setAdminRole(detectedRole);
    setAdminLoggedIn(true);
    setAdminScreen(detectedRole === 'accountant' ? 'fee-collection' : 'dashboard');
    pushSyncToast(`Signed in as ${detectedRole === 'principal' ? 'Principal / Admin' : 'Accountant / Front Office'}`, 'Admin Dashboard');
  };

  return (
    <div className="min-h-full bg-[#FAF7F2] flex items-center justify-center p-6">
      <div className="w-full max-w-md montessori-card rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <BrandLeafMark className="w-11 h-11" />
          <div>
            <h1 className="font-display text-2xl font-bold text-[#2C241E]">Thulir Montessori</h1>
            <p className="text-xs text-[#6B5E54]">Admin & Principal Web Dashboard</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#6B5E54] mb-1.5">Email or Staff ID</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-sm font-medium outline-none focus:border-[#C86446]"
            />
          </div>
          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-bold text-[#6B5E54]">Password</label>
              <button
                type="button"
                onClick={() => setForgotSent(true)}
                className="text-xs font-bold text-[#C86446] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-sm font-medium outline-none focus:border-[#C86446]"
            />
          </div>

          {forgotSent && (
            <div className="p-3 rounded-xl bg-[#E9F4EC] text-[#326141] text-xs font-semibold">
              Password reset link sent to your registered admin email.
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#FDF5E2] border border-[#F0D69A] text-xs text-[#A46B0E]">
            <strong>Role Auto-Detection:</strong> Use{' '}
            <button type="button" onClick={() => setEmail('principal@thulirmontessori.in')} className="underline font-bold">
              principal@thulirmontessori.in
            </button>{' '}
            or{' '}
            <button type="button" onClick={() => setEmail('accounts@thulirmontessori.in')} className="underline font-bold">
              accounts@thulirmontessori.in
            </button>
          </div>

          <button
            type="submit"
            className="w-full tap-target py-3.5 rounded-2xl bg-[#C86446] hover:bg-[#AD5136] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <Lock className="w-4 h-4" /> Sign In to School Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

// 2. Principal / Admin Home Dashboard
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
      {/* Header + Quick Links */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C241E]">Morning Briefing</h1>
          <p className="text-sm text-[#6B5E54]">Friday, 7 August 2026 · Thulir Montessori House of Children</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setAdminScreen('admissions')}
            className="px-4 py-2.5 rounded-xl bg-[#C86446] hover:bg-[#AD5136] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
          >
            <UserPlus className="w-4 h-4" /> New Admission
          </button>
          <button
            onClick={() => setAdminScreen('notices')}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-[#2C241E] text-xs font-bold flex items-center gap-1.5 hover:bg-[#FAF7F2]"
          >
            <Send className="w-4 h-4 text-[#C86446]" /> Send Notice
          </button>
          <button
            onClick={() => setAdminScreen('mis-finance')}
            className="px-4 py-2.5 rounded-xl bg-[#2C241E] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <TrendingUp className="w-4 h-4" /> View Reports
          </button>
        </div>
      </div>

      {/* Top 4 Live KPI Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          onClick={() => setAdminScreen('attendance-reports')}
          className="montessori-card montessori-card-hover rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-10 h-10 rounded-xl bg-[#E9F4EC] text-[#4A7C59] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E9F4EC] text-[#326141]">Live RFID</span>
          </div>
          <div className="text-xs font-semibold text-[#6B5E54]">Live Student Attendance</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">{studentPct}%</div>
          <div className="text-xs text-[#6B5E54] mt-1">{presentStudents} of {students.length} punched in today</div>
        </button>

        <button
          onClick={() => setAdminScreen('attendance-reports')}
          className="montessori-card montessori-card-hover rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-10 h-10 rounded-xl bg-[#EBF4F9] text-[#3B7A9E] flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EBF4F9] text-[#2F6686]">WhatsApp Active</span>
          </div>
          <div className="text-xs font-semibold text-[#6B5E54]">Live Staff Attendance</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">{presentStaff} / {staff.length}</div>
          <div className="text-xs text-[#6B5E54] mt-1">1 on approved leave · 1 late &gt;10m</div>
        </button>

        <button
          onClick={() => setAdminScreen('fee-collection')}
          className="montessori-card montessori-card-hover rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-10 h-10 rounded-xl bg-[#FDF1EC] text-[#C86446] flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FDF5E2] text-[#A46B0E]">
              Due ₹{(dueFeesTotal / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="text-xs font-semibold text-[#6B5E54]">Fee Collection (Term)</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">₹{paidFeesMonth.toLocaleString('en-IN')}</div>
          <div className="text-xs text-[#6B5E54] mt-1">UPI auto-reconciled + Cash counter</div>
        </button>

        <button
          onClick={() => setAdminScreen('admissions')}
          className="montessori-card montessori-card-hover rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="w-10 h-10 rounded-xl bg-[#FDF5E2] text-[#B87D14] flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E9F4EC] text-[#326141]">+14% MoM</span>
          </div>
          <div className="text-xs font-semibold text-[#6B5E54]">Admissions Pipeline</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">{admissions.length} Active</div>
          <div className="text-xs text-[#6B5E54] mt-1">
            {admissions.filter((a) => a.stage === 'Enquiry').length} Enquiry · {admissions.filter((a) => a.stage === 'Admitted').length} Admitted
          </div>
        </button>
      </div>

      {/* Revenue / Expense / Profit Snapshot + Action Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 montessori-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#2C241E]">Revenue · Expense · Profit Snapshot</h2>
              <p className="text-xs text-[#6B5E54]">August 2026 MTD Financial Health</p>
            </div>
            <button onClick={() => setAdminScreen('mis-finance')} className="text-xs font-bold text-[#C86446] hover:underline">
              Open MIS Cockpit →
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#E9F4EC] p-4">
              <div className="text-xs font-semibold text-[#326141]">Revenue</div>
              <div className="font-display text-2xl font-bold text-[#2C241E] mt-1">₹4,68,500</div>
              <div className="text-[11px] text-[#326141] font-semibold mt-1">↑ 11.4% vs Jul</div>
            </div>
            <div className="rounded-2xl bg-[#FDF1EC] p-4">
              <div className="text-xs font-semibold text-[#AD5136]">Expenses</div>
              <div className="font-display text-2xl font-bold text-[#2C241E] mt-1">₹2,42,000</div>
              <div className="text-[11px] text-[#AD5136] font-semibold mt-1">Payroll + Materials</div>
            </div>
            <div className="rounded-2xl bg-[#FDF5E2] p-4">
              <div className="text-xs font-semibold text-[#A46B0E]">Net Surplus</div>
              <div className="font-display text-2xl font-bold text-[#2C241E] mt-1">₹2,26,500</div>
              <div className="text-[11px] text-[#A46B0E] font-semibold mt-1">48.3% Margin</div>
            </div>
          </div>

          {/* Live Cross-Cutting RFID & Auto-Absent Engine Control */}
          <div className="rounded-2xl p-4 bg-[#FAF7F2] border border-[#EAE1D3] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Radio className="w-5 h-5 text-[#4A7C59]" />
              <div>
                <div className="text-xs font-bold text-[#2C241E]">Smart Card / RFID Attendance Engine (Live Simulator)</div>
                <div className="text-[11px] text-[#6B5E54]">
                  Cutoff {rfidCutoffTime} · Test real-time sync across Teacher & Parent apps
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              {unmarkedStudent && (
                <button
                  onClick={() => updateStudentAttendance(unmarkedStudent.id, 'Present', 'RFID')}
                  className="px-3 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
                >
                  Simulate RFID Tap ({unmarkedStudent.name.split(' ')[0]})
                </button>
              )}
              <button
                onClick={runAutoAbsentJob}
                className="px-3 py-2 rounded-xl bg-white border border-[#EAE1D3] text-[#2C241E] text-xs font-bold"
              >
                Run Auto-Absent Job
              </button>
            </div>
          </div>
        </div>

        {/* Needs Principal Review */}
        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#2C241E]">Needs Review</h2>
          <button
            onClick={() => setAdminScreen('leave-approval')}
            className="w-full p-3.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#EAE1D3] flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-bold text-[#2C241E]">Staff Leave Queue</div>
              <div className="text-[11px] text-[#6B5E54]">Approve or reject with comment</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#C86446] text-white text-xs font-bold">{pendingLeaves}</span>
          </button>
          <button
            onClick={() => setAdminScreen('academic-planning')}
            className="w-full p-3.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#EAE1D3] flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-bold text-[#2C241E]">Weekly Plan Submissions</div>
              <div className="text-[11px] text-[#6B5E54]">Casa Primary A awaiting review</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#D99B26] text-white text-xs font-bold">{submittedPlans}</span>
          </button>
          <button
            onClick={() => setAdminScreen('gallery-moderation')}
            className="w-full p-3.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#EAE1D3] flex items-center justify-between text-left"
          >
            <div>
              <div className="text-xs font-bold text-[#2C241E]">Gallery Moderation Queue</div>
              <div className="text-[11px] text-[#6B5E54]">Optional approval gate</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#3B7A9E] text-white text-xs font-bold">{pendingAlbums}</span>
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Student Admission & Enrollment</h1>
          <p className="text-xs text-[#6B5E54]">Guided 6-step admission flow + live enquiries pipeline</p>
        </div>
        <button
          onClick={() => setWizardOpen((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> New Admission
        </button>
      </div>

      {wizardOpen && (
        <div className="montessori-card rounded-3xl p-6 space-y-5 border-[#C86446]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#2C241E]">Guided Admission Wizard — Step {step} of 6</h2>
            <button onClick={() => setWizardOpen(false)} className="text-xs font-bold text-[#6B5E54]">Close</button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {steps.map((label, idx) => {
              const sNum = idx + 1;
              return (
                <button
                  key={label}
                  onClick={() => setStep(sNum)}
                  className={`p-2 rounded-xl text-[11px] font-bold border text-center ${
                    step === sNum
                      ? 'bg-[#C86446] text-white border-[#C86446]'
                      : step > sNum
                      ? 'bg-[#E9F4EC] text-[#326141] border-[#BCDCC4]'
                      : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
                  }`}
                >
                  {sNum}. {label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#EAE1D3]">
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#6B5E54]">Child Full Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Siddharth Menon" className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6B5E54]">Date of Birth</label>
                  <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6B5E54]">Assign Class</label>
                  <select value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm">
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
                  <label className="text-xs font-bold text-[#6B5E54]">Primary Guardian Name</label>
                  <input value={form.guardianName} onChange={(e) => setForm({ ...form, guardianName: e.target.value })} placeholder="Father / Mother full name" className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6B5E54]">WhatsApp / Parent App Mobile</label>
                  <input value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm" />
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <label className="text-xs font-bold text-[#6B5E54]">Allergies & Medical Notes (Field-Level Protected)</label>
                <input value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm" />
                <p className="text-[11px] text-[#6B5E54] mt-1.5">Note: Vaccination records are intentionally omitted per Launch v1 scope.</p>
              </div>
            )}
            {step === 4 && (
              <div className="flex flex-wrap gap-3">
                {['Birth Certificate.pdf', 'Parent ID Proof.pdf', 'Signed Consent.pdf'].map((d) => (
                  <div key={d} className="px-3.5 py-2.5 rounded-xl bg-white border border-[#BCDCC4] text-xs font-bold text-[#326141] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> {d}
                  </div>
                ))}
              </div>
            )}
            {step === 5 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#6B5E54]">Auto-Assigned Term Fee Plan</label>
                <select value={form.feePlan} onChange={(e) => setForm({ ...form, feePlan: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm">
                  <option>Casa Primary A (₹6,500/mo + ₹12,000 Term)</option>
                  <option>Toddler Nido (₹5,500/mo + ₹10,000 Term)</option>
                </select>
              </div>
            )}
            {step === 6 && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label className="text-xs font-bold text-[#6B5E54]">Assign Smart Card / RFID ID</label>
                  <input value={form.rfidCardId} onChange={(e) => setForm({ ...form, rfidCardId: e.target.value })} className="block mt-1 px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D3] text-sm font-mono font-bold" />
                </div>
                <div className="text-xs text-[#4A7C59] font-semibold flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" /> Ready to pair with Entrance Reader #1
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => pushSyncToast('Admission saved as Draft', 'Admissions')}
              className="px-4 py-2 rounded-xl bg-[#F4EFE6] text-xs font-bold text-[#2C241E]"
            >
              Save as Draft
            </button>
            <div className="flex gap-2">
              {step > 1 && (
                <button onClick={() => setStep((s) => s - 1)} className="px-4 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs font-bold">
                  Back
                </button>
              )}
              {step < 6 ? (
                <button onClick={() => setStep((s) => s + 1)} className="px-5 py-2 rounded-xl bg-[#2C241E] text-white text-xs font-bold">
                  Next Step →
                </button>
              ) : (
                <button onClick={handleSubmit} className="px-5 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold">
                  Complete Enrollment & Issue RFID
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admissions Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {(['Enquiry', 'Interview', 'Admitted', 'Rejected'] as const).map((stage) => {
          const items = admissions.filter((a) => a.stage === stage);
          return (
            <div key={stage} className="montessori-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B5E54]">{stage}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#F4EFE6] text-xs font-bold text-[#2C241E]">{items.length}</span>
              </div>
              {items.length === 0 ? (
                <div className="text-xs text-[#9A8D82] py-4 text-center">No entries</div>
              ) : (
                items.map((lead) => (
                  <div key={lead.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] space-y-1">
                    <div className="text-sm font-bold text-[#2C241E]">{lead.childName}</div>
                    <div className="text-[11px] text-[#6B5E54]">{lead.targetClass} · {lead.parentName}</div>
                    <div className="text-[10px] text-[#9A8D82]">{lead.phone} · {lead.date}</div>
                    <p className="text-[11px] text-[#6B5E54] pt-1">{lead.notes}</p>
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Student Master List & Digital Profile</h1>
          <p className="text-xs text-[#6B5E54]">Single source of truth per child · Click any row to edit</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#EAE1D3]">
            <Search className="w-4 h-4 text-[#9A8D82]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or RFID..."
              className="text-xs outline-none bg-transparent w-44"
            />
          </div>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs font-bold"
          >
            <option value="All">All Classes</option>
            <option value="Casa Primary A">Casa Primary A</option>
            <option value="Toddler Nido">Toddler Nido</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Table */}
        <div className="xl:col-span-2 montessori-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase tracking-wider text-[#6B5E54]">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">RFID Smart Card</th>
                  <th className="py-3 px-4">Today</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E8DC] text-xs">
                {filtered.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`cursor-pointer transition-colors ${
                      selectedId === s.id ? 'bg-[#FDF1EC]/70' : 'hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <td className="py-3 px-4 font-bold text-[#2C241E]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg text-white font-bold text-[11px] flex items-center justify-center" style={{ backgroundColor: s.avatarColor }}>
                          {s.initials}
                        </span>
                        <div>
                          <div>{s.name}</div>
                          <div className="text-[10px] font-normal text-[#6B5E54]">{s.guardianName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#6B5E54]">{s.className}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#2C241E]">{s.rfidCardId}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        s.attendanceToday.status === 'Present' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'
                      }`}>
                        {s.attendanceToday.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F4EFE6] text-[#2C241E]">{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Full Digital Profile Panel */}
        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl text-white font-bold flex items-center justify-center" style={{ backgroundColor: active.avatarColor }}>
                {active.initials}
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#2C241E]">{active.name}</h2>
                <div className="text-xs text-[#6B5E54]">{active.className} · DOB {active.dob}</div>
              </div>
            </div>
            <button
              onClick={() => updateStudentProfile(active.id, { status: active.status === 'Active' ? 'Transferred' : 'Active' })}
              className="px-2.5 py-1.5 rounded-lg bg-[#FCECE9] text-[#B34331] text-[10px] font-bold"
            >
              {active.status === 'Active' ? 'Deactivate / Transfer' : 'Reactivate'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
              <div className="text-[10px] text-[#6B5E54]">Smart Card</div>
              <div className="font-mono font-bold text-[#2C241E] mt-0.5">{active.rfidCardId}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
              <div className="text-[10px] text-[#6B5E54]">Fee Balance Due</div>
              <div className="font-bold text-[#C86446] mt-0.5">₹{activeDue.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div className="text-xs space-y-1 bg-[#FAF7F2] rounded-xl p-3 border border-[#EAE1D3]">
            <div className="font-bold text-[#2C241E] mb-1">Family & Guardian</div>
            <div>Primary: <strong>{active.guardianName}</strong> ({active.guardianRelation})</div>
            <div>Phone: +91 {active.parentPhone}</div>
            <div>Address: {active.address}</div>
          </div>

          <div className="text-xs space-y-1.5 bg-[#FDF1EC] rounded-xl p-3 border border-[#F2C9BC]">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#2C241E] flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#C86446]" /> Medical & Allergies
              </span>
              <button
                onClick={() => {
                  setEditingAllergy(!editingAllergy);
                  setAllergyDraft(active.allergies);
                }}
                className="text-[11px] font-bold text-[#C86446] flex items-center gap-0.5"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            {editingAllergy ? (
              <div className="flex gap-1.5">
                <input value={allergyDraft} onChange={(e) => setAllergyDraft(e.target.value)} className="flex-1 px-2 py-1.5 rounded-lg bg-white border border-[#EAE1D3] text-xs" />
                <button
                  onClick={() => {
                    updateStudentProfile(active.id, { allergies: allergyDraft });
                    setEditingAllergy(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#4A7C59] text-white text-xs font-bold"
                >
                  Save
                </button>
              </div>
            ) : (
              <div>Blood: <strong>{active.bloodGroup}</strong> · Allergies: <strong className="text-[#B34331]">{active.allergies}</strong></div>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[#2C241E]">Document Vault</div>
            {active.documents.length === 0 ? (
              <div className="text-xs text-[#9A8D82]">No documents uploaded yet.</div>
            ) : (
              active.documents.map((d) => (
                <div key={d.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#2C241E]"><FileText className="w-3.5 h-3.5 text-[#4A7C59]" /> {d.name}</span>
                  <span className="text-[10px] text-[#9A8D82]">{d.type}</span>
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Staff Master List & HR Profile</h1>
          <p className="text-xs text-[#6B5E54]">Qualifications, certifications, Smart Card RFID & class assignment</p>
        </div>
        <button onClick={() => setShowAdd((v) => !v)} className="px-4 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      {showAdd && (
        <div className="montessori-card rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 border-[#C86446]">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <input value={assignedClass} onChange={(e) => setAssignedClass(e.target.value)} placeholder="Assigned Class" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <input value={rfid} onChange={(e) => setRfid(e.target.value)} placeholder="Smart Card ID" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-mono" />
          <button
            onClick={() => {
              if (!name.trim()) return;
              addStaffMember({ name: name.trim(), role, assignedClass, phone, email: `${name.split(' ')[0].toLowerCase()}@thulirmontessori.in`, rfidCardId: rfid, baseSalary: 25000, deductions: 0 });
              setName('');
              setShowAdd(false);
            }}
            className="px-4 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Save Staff
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 montessori-card rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Class / Dept</th>
                <th className="py-3 px-4">RFID Card</th>
                <th className="py-3 px-4">Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E8DC]">
              {staff.map((st) => (
                <tr key={st.id} onClick={() => setSelectedId(st.id)} className={`cursor-pointer ${selectedId === st.id ? 'bg-[#FDF1EC]/70' : 'hover:bg-[#FAF7F2]'}`}>
                  <td className="py-3 px-4 font-bold text-[#2C241E]">
                    <div>{st.name}</div>
                    <div className="text-[10px] font-normal text-[#6B5E54]">{st.role}</div>
                  </td>
                  <td className="py-3 px-4 text-[#6B5E54]">{st.assignedClass}</td>
                  <td className="py-3 px-4 font-mono text-[11px]">{st.rfidCardId}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${st.status === 'Present' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'}`}>
                      {st.status} {st.punchIn ? `(${st.punchIn})` : ''}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl text-white font-bold flex items-center justify-center" style={{ backgroundColor: active.avatarColor }}>
              {active.initials}
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#2C241E]">{active.name}</h2>
              <div className="text-xs text-[#6B5E54]">{active.role} · {active.assignedClass}</div>
            </div>
          </div>
          <div className="text-xs space-y-1 bg-[#FAF7F2] p-3 rounded-xl border border-[#EAE1D3]">
            <div>Email: <strong>{active.email}</strong></div>
            <div>Phone: +91 {active.phone}</div>
            <div>Smart Card: <strong className="font-mono">{active.rfidCardId}</strong></div>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[#2C241E]">Qualifications & Certifications</div>
            {active.qualifications.map((q) => (
              <div key={q.id} className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs">
                <div className="font-bold text-[#2C241E]">{q.title}</div>
                <div className="text-[10px] text-[#6B5E54]">{q.institution} ({q.year}) · {q.docName}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. Staff Leave Approval
export const AdminLeaveApprovalScreen: React.FC = () => {
  const { leaves, staff, decideLeave } = useApp();
  const [commentMap, setCommentMap] = useState<Record<string, string>>({});

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Staff Leave Approval Queue</h1>
        <p className="text-xs text-[#6B5E54]">Approve or reject in 1 click · Staff auto-notified in Teacher App & WhatsApp</p>
      </div>

      <div className="space-y-3">
        {leaves.map((lv) => {
          const member = staff.find((s) => s.id === lv.staffId);
          return (
            <div key={lv.id} className="montessori-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#2C241E]">{lv.staffName}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F4EFE6] text-[#2C241E]">{lv.leaveType} ({lv.days}d)</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    lv.status === 'Approved' ? 'bg-[#E9F4EC] text-[#326141]' : lv.status === 'Rejected' ? 'bg-[#FCECE9] text-[#B34331]' : 'bg-[#FDF5E2] text-[#A46B0E]'
                  }`}>
                    {lv.status}
                  </span>
                </div>
                <div className="text-xs text-[#6B5E54]">{lv.fromDate} → {lv.toDate} · Reason: <strong>{lv.reason}</strong></div>
                {member && (
                  <div className="text-[11px] text-[#9A8D82]">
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
                    className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
                  />
                  <button
                    onClick={() => decideLeave(lv.id, 'Approved', commentMap[lv.id] || 'Approved by Principal')}
                    className="px-3.5 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => decideLeave(lv.id, 'Rejected', commentMap[lv.id] || 'Please reschedule')}
                    className="px-3.5 py-2 rounded-xl bg-[#FCECE9] text-[#B34331] text-xs font-bold flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              ) : (
                <div className="text-xs text-[#6B5E54] italic">{lv.adminComment}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 7. Performance Reviews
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
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Staff Performance Reviews</h1>
        <p className="text-xs text-[#6B5E54]">Periodic structured evaluations · Saved directly to Staff & Teacher Profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#2C241E]">+ New Periodic Review (Q3 2026)</h2>
          <select value={staffId} onChange={(e) => setStaffId(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
            {staff.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
          </select>

          {[
            { label: 'Montessori Pedagogy & Environment', val: pedagogy, set: setPedagogy },
            { label: 'Punctuality & Reliability', val: punctuality, set: setPunctuality },
            { label: 'Parent Communication & Warmth', val: comm, set: setComm },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#2C241E]">{row.label}</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => row.set(n)}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${n <= row.val ? 'bg-[#D99B26] text-white' : 'bg-[#F4EFE6] text-[#9A8D82]'}`}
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
            className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
          />
          <button
            onClick={() => {
              addStaffReview(staffId, pedagogy, punctuality, comm, comments || 'Consistent Montessori excellence.');
              setComments('');
            }}
            className="w-full py-3 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Save Performance Review
          </button>
        </div>

        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#2C241E]">Review History — {selected.name}</h2>
          {selected.reviews.length === 0 ? (
            <div className="text-xs text-[#9A8D82] py-6 text-center">No completed reviews yet for this staff member.</div>
          ) : (
            selected.reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] space-y-1.5 text-xs">
                <div className="flex justify-between font-bold text-[#2C241E]">
                  <span>{r.period} · {r.date}</span>
                  <span className="text-[#4A7C59]">Avg ★ {((r.pedagogyRating + r.punctualityRating + r.parentCommRating) / 3).toFixed(1)}</span>
                </div>
                <p className="text-[#2C241E]">“{r.comments}”</p>
                <div className="text-[11px] text-[#6B5E54]">Pedagogy {r.pedagogyRating}/5 · Punctuality {r.punctualityRating}/5 · Parent Comm {r.parentCommRating}/5</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
