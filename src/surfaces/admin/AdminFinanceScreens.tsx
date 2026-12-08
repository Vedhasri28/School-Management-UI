import React, { useState } from 'react';
import {
  ArrowDownCircle,
  ArrowUpCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MessageSquare,
  Package,
  Plus,
  Printer,
  Receipt,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { FeeHead } from '../../types';

// 8. Attendance Reports Hub (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminAttendanceReportsScreen: React.FC = () => {
  const { students, staff, pushSyncToast } = useApp();
  const [tab, setTab] = useState<'student' | 'staff'>('student');
  const [range, setRange] = useState('August 2026');

  const autoAbsentList = students.filter((s) => s.attendanceToday.status !== 'Present');

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Attendance Reports Hub</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Real-time RFID analytics for Students & Staff</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={range} onChange={(e) => setRange(e.target.value)} className="px-3.5 py-2 rounded-full bg-white/95 clay-card text-xs font-extrabold text-[#2D1F54] outline-none">
            <option>August 2026</option>
            <option>July 2026</option>
            <option>Term 1 (Jun–Sep)</option>
          </select>
          <button
            onClick={() => pushSyncToast(`Exported ${tab} attendance report (${range}).xlsx`, 'Export')}
            className="px-4 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      <div className="inline-flex flex-wrap max-w-full rounded-[24px] sm:rounded-full bg-[#EFEAFA] p-1 clay-inset">
        <button onClick={() => setTab('student')} className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${tab === 'student' ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'}`}>
          Student Attendance
        </button>
        <button onClick={() => setTab('staff')} className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${tab === 'staff' ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'}`}>
          Staff Attendance
        </button>
      </div>

      {tab === 'student' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 montessori-card p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#2D1F54]">Class-Wise Attendance Trends ({range})</h2>
            {[
              { cls: 'Casa Primary A', pct: 92, count: '22 / 24 avg', bar: 'bg-gradient-to-r from-[#A98FF8] to-[#7F5CEB]' },
              { cls: 'Casa Primary B', pct: 89, count: '20 / 22 avg', bar: 'bg-gradient-to-r from-[#FF9D8A] to-[#F16D58]' },
              { cls: 'Toddler Nido', pct: 95, count: '19 / 20 avg', bar: 'bg-gradient-to-r from-[#65C486] to-[#3E9D62]' },
            ].map((row) => (
              <div key={row.cls} className="space-y-1.5">
                <div className="flex justify-between text-xs font-extrabold">
                  <span className="text-[#2D1F54]">{row.cls}</span>
                  <span className="text-[#5B478F]">{row.pct}% ({row.count})</span>
                </div>
                <div className="h-3.5 rounded-full bg-[#F5F1FC] clay-inset overflow-hidden p-0.5">
                  <div className={`h-full rounded-full ${row.bar} shadow-xs`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[26px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] p-5 clay-card border border-white space-y-3">
            <h2 className="text-lg font-extrabold text-[#4E3912]">Auto-Absent / Unmarked Today</h2>
            {autoAbsentList.length === 0 ? (
              <div className="p-4 rounded-2xl bg-white text-[#2B7A4B] text-xs font-extrabold clay-card">100% students accounted for today!</div>
            ) : (
              autoAbsentList.map((s) => (
                <div key={s.id} className="p-3.5 rounded-[20px] bg-white/95 clay-card flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-[#2D1F54]">{s.name}</div>
                    <div className="text-[11px] font-semibold text-[#6D5D93]">{s.className} · {s.attendanceToday.source}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full clay-icon-butter text-white text-[10px] font-extrabold">{s.attendanceToday.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="montessori-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Staff Member</th>
                <th className="py-3.5 px-4">Punch-In</th>
                <th className="py-3.5 px-4">Late Coming</th>
                <th className="py-3.5 px-4">Working Hours (Wk)</th>
                <th className="py-3.5 px-4">Leave Balance (C/S/E)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EEFA]">
              {staff.map((st) => (
                <tr key={st.id} className="hover:bg-[#FAF7FF]">
                  <td className="py-3 px-4 font-extrabold text-[#2D1F54]">{st.name}</td>
                  <td className="py-3 px-4 font-semibold text-[#64558A]">{st.punchIn || 'On Leave'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${st.lateMinutes > 0 ? 'clay-icon-peach' : 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'}`}>
                      {st.lateMinutes > 0 ? `+${st.lateMinutes} mins late` : 'On Time'}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-extrabold text-[#2D1F54]">{st.workingHoursThisWeek} hrs</td>
                  <td className="py-3 px-4 font-semibold text-[#6D5D93]">
                    {st.leaveBalance.casual} / {st.leaveBalance.sick} / {st.leaveBalance.earned}
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// 9. Fee Structure Setup (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminFeeStructureScreen: React.FC = () => {
  const { feeStructures, updateFeeStructure, pushSyncToast } = useApp();

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Fee Structure Setup</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Tenant-configurable fee heads (Admission, Term, Tuition, Activity) · Auto-generates schedules</p>
        </div>
        <button
          onClick={() => pushSyncToast('All class fee structures saved & schedules synced', 'Fee Engine')}
          className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
        >
          Save Term Structure
        </button>
      </div>

      <div className="montessori-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Class / Program</th>
                <th className="py-3.5 px-4">Admission (₹)</th>
                <th className="py-3.5 px-4">Term (₹)</th>
                <th className="py-3.5 px-4">Monthly Tuition (₹)</th>
                <th className="py-3.5 px-4">Activity (₹)</th>
                <th className="py-3.5 px-4">Due Day</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EEFA]">
              {feeStructures.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF7FF]">
                  <td className="py-3 px-4 font-extrabold text-[#2D1F54]">{row.className}</td>
                  {(['admission', 'term', 'tuition', 'activity'] as const).map((field) => (
                    <td key={field} className="py-3 px-4">
                      <input
                        type="number"
                        value={row[field]}
                        onChange={(e) => updateFeeStructure(row.id, { [field]: Number(e.target.value) })}
                        className="w-24 px-3 py-1.5 rounded-full bg-[#F5F1FC] clay-inset font-extrabold text-[#2D1F54] outline-none"
                      />
                    </td>
                  ))}
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 rounded-full bg-[#FFF2ED] text-[#D8516B] font-extrabold">{row.dueDay}th of month</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 10. Fee Collection & Ledger (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminFeeCollectionScreen: React.FC = () => {
  const { students, fees, recordCashFee, pushSyncToast } = useApp();
  const [search, setSearch] = useState('');
  const [selectedStuId, setSelectedStuId] = useState('stu-1');
  const [cashHead, setCashHead] = useState<FeeHead>('Tuition');
  const [cashAmount, setCashAmount] = useState('6500');

  const filteredStudents = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
  const activeStu = students.find((s) => s.id === selectedStuId) || students[0];
  const stuFees = fees.filter((f) => f.studentId === activeStu.id);

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Fee Collection & Student Ledger</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Record cash payments at front desk · UPI payments auto-reconcile from Parent App</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="montessori-card p-4 space-y-3">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset">
            <Search className="w-4 h-4 text-[#7F5CEB]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student..." className="text-xs font-semibold text-[#2D1F54] bg-transparent outline-none w-full" />
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto pr-0.5">
            {filteredStudents.map((s) => {
              const due = fees.filter((f) => f.studentId === s.id && f.status === 'Due').reduce((a, b) => a + b.amount, 0);
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStuId(s.id)}
                  className={`w-full p-3.5 rounded-[20px] text-left flex items-center justify-between transition-all ${
                    selectedStuId === s.id
                      ? 'bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC] clay-card border border-white'
                      : 'bg-[#FAF7FF] hover:bg-[#F5F0FE]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-extrabold text-[#2D1F54]">{s.name}</div>
                    <div className="text-[10.5px] font-semibold text-[#7A6D99]">{s.className}</div>
                  </div>
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white shadow-xs ${due > 0 ? 'text-[#D84C5B]' : 'text-[#2F7D4E]'}`}>
                    {due > 0 ? `Due ₹${due.toLocaleString('en-IN')}` : 'Clear ✓'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {/* Record Cash Payment Box */}
          <div className="rounded-[26px] bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC] p-5 clay-card border border-white space-y-3.5">
            <div>
              <h2 className="text-lg font-extrabold text-[#2D1F54]">{activeStu.name} — Record Cash Payment</h2>
              <p className="text-xs font-semibold text-[#64558A]">Generates receipt & sends automatically via WhatsApp + Parent App</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={cashHead} onChange={(e) => setCashHead(e.target.value as FeeHead)} className="px-3.5 py-2.5 rounded-full bg-white clay-card text-xs font-extrabold text-[#2D1F54] outline-none">
                <option value="Tuition">Tuition Fee</option>
                <option value="Term">Term Fee</option>
                <option value="Activity">Activity Fee</option>
                <option value="Admission">Admission Fee</option>
              </select>
              <input
                type="number"
                value={cashAmount}
                onChange={(e) => setCashAmount(e.target.value)}
                placeholder="Amount (₹)"
                className="px-3.5 py-2.5 rounded-full bg-white clay-card text-xs font-extrabold text-[#2D1F54] outline-none"
              />
              <button
                onClick={() => recordCashFee(activeStu.id, cashHead, Number(cashAmount) || 6500)}
                className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Receipt className="w-4 h-4" /> Record Cash & Receipt
              </button>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="montessori-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b text-[11px] uppercase">
                  <th className="py-3.5 px-4">Fee Head</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status / Mode</th>
                  <th className="py-3.5 px-4">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EEFA]">
                {stuFees.map((f) => (
                  <tr key={f.id} className="hover:bg-[#FAF7FF]">
                    <td className="py-3 px-4 font-extrabold text-[#2D1F54]">
                      {f.head} <span className="font-semibold text-[#7A6D99]">({f.termLabel})</span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-[#2D1F54]">₹{f.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${
                        f.status === 'Paid' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : 'clay-icon-peach'
                      }`}>
                        {f.status} {f.mode ? `· ${f.mode}` : `(Due ${f.dueDate})`}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {f.receiptNo ? (
                        <button
                          onClick={() => pushSyncToast(`Re-sent receipt ${f.receiptNo} via WhatsApp`, 'WhatsApp')}
                          className="px-2.5 py-1 rounded-full bg-[#F5F0FE] text-[#6D4BD8] font-extrabold hover:bg-[#EAE0FC]"
                        >
                          {f.receiptNo}
                        </button>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 11. Fee Reports (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminFeeReportsScreen: React.FC = () => {
  const { students, fees, pushSyncToast } = useApp();
  const [tab, setTab] = useState<'defaulter' | 'due' | 'paid'>('defaulter');

  const rows = fees.filter((f) => (tab === 'paid' ? f.status === 'Paid' : f.status === 'Due'));

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Fee Reports</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Due, Paid & Defaulter tracking with 1-click WhatsApp reminders</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => pushSyncToast(`Sent bulk WhatsApp fee reminder to ${rows.length} families!`, 'WhatsApp Automation')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#34D873] to-[#1DB954] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
          >
            <MessageSquare className="w-4 h-4" /> Send Bulk WhatsApp Reminder
          </button>
          <button
            onClick={() => pushSyncToast(`Exported ${tab}_fee_report.xlsx`, 'Export')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
          >
            <FileSpreadsheet className="w-4 h-4" /> Export Excel / PDF
          </button>
        </div>
      </div>

      <div className="inline-flex flex-wrap max-w-full rounded-[24px] sm:rounded-full bg-[#EFEAFA] p-1 clay-inset">
        {[
          { k: 'defaulter' as const, label: 'Defaulter Report' },
          { k: 'due' as const, label: 'Due Fee Report' },
          { k: 'paid' as const, label: 'Paid Fee Report' },
        ].map((item) => (
          <button
            key={item.k}
            onClick={() => setTab(item.k)}
            className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${tab === item.k ? 'bg-white text-[#2D1F54] clay-card' : 'text-[#6D5D93]'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="montessori-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Student</th>
              <th className="py-3.5 px-4">Class</th>
              <th className="py-3.5 px-4">Fee Head</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Due / Paid Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EEFA]">
            {rows.map((f) => {
              const stu = students.find((s) => s.id === f.studentId);
              return (
                <tr key={f.id} className="hover:bg-[#FAF7FF]">
                  <td className="py-3 px-4 font-extrabold text-[#2D1F54]">{stu?.name}</td>
                  <td className="py-3 px-4 font-semibold text-[#64558A]">{stu?.className}</td>
                  <td className="py-3 px-4 font-semibold">{f.head} ({f.termLabel})</td>
                  <td className="py-3 px-4 font-extrabold text-[#D84C5B]">₹{f.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 font-semibold text-[#6D5D93]">{f.status === 'Paid' ? `${f.paidDate} (${f.mode})` : f.dueDate}</td>
                </tr>
              );
            })}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 12. Payroll Dashboard (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminPayrollScreen: React.FC = () => {
  const { staff, pushSyncToast } = useApp();
  const [processed, setProcessed] = useState(false);
  const [slipStaffId, setSlipStaffId] = useState<string | null>(null);

  const totalNet = staff.reduce((s, m) => s + (m.baseSalary - m.deductions), 0);
  const slipStaff = staff.find((s) => s.id === slipStaffId);

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Payroll Dashboard — August 2026</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Linked directly to Staff RFID Attendance & Leave balances</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setProcessed(true);
              pushSyncToast(`Processed August payroll for ${staff.length} staff (Total ₹${totalNet.toLocaleString('en-IN')})`, 'Payroll');
            }}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4" /> {processed ? 'Payroll Processed ✓' : 'Process Monthly Payroll'}
          </button>
          <button
            onClick={() => pushSyncToast('Generated & distributed all monthly salary slips', 'Staff App')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95"
          >
            <Printer className="w-4 h-4" /> Generate Salary Slips (Bulk)
          </button>
        </div>
      </div>

      <div className="montessori-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Staff Member</th>
                <th className="py-3.5 px-4">Base Salary</th>
              <th className="py-3.5 px-4">Leave / Deductions</th>
              <th className="py-3.5 px-4">Net Payable</th>
              <th className="py-3.5 px-4">Salary Slip</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EEFA]">
            {staff.map((m) => (
              <tr key={m.id} className="hover:bg-[#FAF7FF]">
                <td className="py-3 px-4 font-extrabold text-[#2D1F54]">
                  {m.name} <span className="block text-[10px] font-semibold text-[#7A6D99]">{m.role}</span>
                </td>
                <td className="py-3 px-4 font-semibold">₹{m.baseSalary.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 font-bold text-[#D84C5B]">-₹{m.deductions.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 font-extrabold text-[#2F7D4E]">₹{(m.baseSalary - m.deductions).toLocaleString('en-IN')}</td>
                <td className="py-3 px-4">
                  <button onClick={() => setSlipStaffId(m.id)} className="px-3.5 py-1.5 rounded-full bg-[#F5F0FE] font-extrabold text-[#6D4BD8] hover:bg-[#EAE0FC]">
                    Preview Slip
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>

      {slipStaff && (
        <div className="fixed inset-0 z-50 bg-[#2D1F54]/45 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-[30px] p-6 border border-white clay-card space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-lg font-extrabold text-[#2D1F54]">Salary Slip — August 2026</div>
                <div className="text-xs font-semibold text-[#6D5D93]">Thulir Montessori House of Children</div>
              </div>
              <button onClick={() => setSlipStaffId(null)} className="px-3 py-1 rounded-full bg-[#F5F0FE] text-xs font-extrabold text-[#5B478F]">Close</button>
            </div>
            <div className="bg-[#F7F3FD] clay-inset rounded-[22px] p-4 text-xs space-y-2">
              <div className="flex justify-between"><span>Staff Name</span><strong>{slipStaff.name}</strong></div>
              <div className="flex justify-between"><span>Role</span><strong>{slipStaff.role}</strong></div>
              <div className="flex justify-between"><span>Base Pay</span><strong>₹{slipStaff.baseSalary.toLocaleString('en-IN')}</strong></div>
              <div className="flex justify-between"><span>Deductions</span><strong className="text-[#D84C5B]">-₹{slipStaff.deductions.toLocaleString('en-IN')}</strong></div>
              <div className="flex justify-between pt-2 border-t border-[#E6DDF7] text-sm font-extrabold text-[#2F7D4E]">
                <span>Net Payable</span><span>₹{(slipStaff.baseSalary - slipStaff.deductions).toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button onClick={() => { pushSyncToast(`Downloaded salary_slip_${slipStaff.initials}.pdf`, 'Payroll'); setSlipStaffId(null); }} className="w-full py-3 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn">
              Download PDF Slip
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 13. Inventory & Asset Management (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminInventoryScreen: React.FC = () => {
  const { inventory, vendors, purchaseOrders, adjustInventory, addVendor } = useApp();
  const [showVendor, setShowVendor] = useState(false);
  const [vName, setVName] = useState('');
  const [vCat, setVCat] = useState('Montessori Materials');
  const [vPhone, setVPhone] = useState('98400 77112');

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Inventory & Asset Management</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Montessori wooden materials, classroom furniture, vendors & purchase orders</p>
        </div>
        <button onClick={() => setShowVendor((v) => !v)} className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95">
          <Plus className="w-4 h-4" /> Add Vendor
        </button>
      </div>

      {showVendor && (
        <div className="montessori-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input value={vName} onChange={(e) => setVName(e.target.value)} placeholder="Vendor Name" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <input value={vCat} onChange={(e) => setVCat(e.target.value)} placeholder="Category" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <input value={vPhone} onChange={(e) => setVPhone(e.target.value)} placeholder="Phone" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <button
            onClick={() => {
              if (!vName.trim()) return;
              addVendor(vName.trim(), vCat, 'Primary Contact', vPhone);
              setVName('');
              setShowVendor(false);
            }}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
          >
            Save Vendor
          </button>
        </div>
      )}

      <div className="montessori-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Item / Montessori Material</th>
              <th className="py-3.5 px-4">Category & Location</th>
              <th className="py-3.5 px-4">Condition</th>
              <th className="py-3.5 px-4">Qty</th>
              <th className="py-3.5 px-4">Stock In / Out</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EEFA]">
            {inventory.map((it) => (
              <tr key={it.id} className="hover:bg-[#FAF7FF]">
                <td className="py-3 px-4 font-extrabold text-[#2D1F54] flex items-center gap-2"><Package className="w-4 h-4 text-[#7F5CEB]" /> {it.name}</td>
                <td className="py-3 px-4 font-semibold text-[#64558A]">{it.category} · {it.location}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white ${it.condition === 'Good' ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]' : 'clay-icon-butter'}`}>
                    {it.condition}
                  </span>
                </td>
                <td className="py-3 px-4 font-extrabold text-sm text-[#2D1F54]">{it.quantity}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-1.5">
                    <button onClick={() => adjustInventory(it.id, 1)} className="px-3 py-1 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white font-extrabold flex items-center gap-1 active:scale-95">
                      <ArrowDownCircle className="w-3.5 h-3.5" /> In
                    </button>
                    <button onClick={() => adjustInventory(it.id, -1)} className="px-3 py-1 rounded-full clay-icon-peach text-white font-extrabold flex items-center gap-1 active:scale-95">
                      <ArrowUpCircle className="w-3.5 h-3.5" /> Out
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-[26px] bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE] p-5 clay-card border border-white space-y-3">
          <h2 className="text-base font-extrabold text-[#243B5E]">Approved Vendors</h2>
          {vendors.map((v) => (
            <div key={v.id} className="p-3.5 rounded-[20px] bg-white/95 clay-card flex justify-between text-xs">
              <div><strong className="text-[#2D1F54]">{v.name}</strong><div className="text-[11px] font-semibold text-[#64558A]">{v.category} · {v.contact}</div></div>
              <span className="font-extrabold text-[#4B688F]">{v.phone}</span>
            </div>
          ))}
        </div>
        <div className="rounded-[26px] bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6] p-5 clay-card border border-white space-y-3">
          <h2 className="text-base font-extrabold text-[#4E3912]">Purchase Orders</h2>
          {purchaseOrders.map((po) => (
            <div key={po.id} className="p-3.5 rounded-[20px] bg-white/95 clay-card flex justify-between text-xs">
              <div>
                <strong className="text-[#2D1F54]">{po.poNumber} · {po.vendorName}</strong>
                <div className="text-[11px] font-semibold text-[#64558A]">{po.itemsSummary}</div>
              </div>
              <div className="text-right">
                <div className="font-extrabold text-[#2D1F54]">₹{po.amount.toLocaleString('en-IN')}</div>
                <span className="text-[10px] font-extrabold text-[#2F7D4E]">{po.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 14. MIS & Finance Dashboard (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminMisFinanceScreen: React.FC = () => {
  const { pushSyncToast } = useApp();
  const [period, setPeriod] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Monthly');

  const mult = period === 'Monthly' ? 1 : period === 'Quarterly' ? 3 : 12;

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">MIS & Finance Cockpit</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Revenue, Expense, P&L & AI-Assisted Trend Projections</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap max-w-full rounded-[24px] sm:rounded-full bg-white/85 p-1 clay-inset">
            {(['Monthly', 'Quarterly', 'Annual'] as const).map((p) => (
              <button key={p} onClick={() => setPeriod(p)} className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${period === p ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white shadow-xs' : 'text-[#5C498B]'}`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={() => pushSyncToast(`Downloaded ${period}_PnL_Report.pdf`, 'MIS')} className="px-4 py-2 rounded-full clay-icon-peach text-white text-xs font-extrabold flex items-center gap-1.5 active:scale-95">
            <Download className="w-3.5 h-3.5" /> Export P&L
          </button>
        </div>
      </div>

      {/* P&L Pastel 3D Clay Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-[26px] bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2] p-5 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#2B7A4B] uppercase">Total Revenue ({period})</div>
          <div className="text-3xl font-extrabold text-[#1E4F33] mt-1">₹{(468500 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs font-semibold text-[#2F7D4E] mt-1">Tuition 64% · Term 24% · Admission 12%</div>
        </div>
        <div className="rounded-[26px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] p-5 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#C94B3A] uppercase">Total Expense ({period})</div>
          <div className="text-3xl font-extrabold text-[#5E242E] mt-1">₹{(242000 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs font-semibold text-[#8E4B55] mt-1">Payroll 58% · Rent 24% · Materials 18%</div>
        </div>
        <div className="rounded-[26px] bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC] p-5 clay-card border border-white">
          <div className="text-xs font-extrabold text-[#5B3FD1] uppercase">Net Profit ({period})</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">₹{(226500 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs font-bold text-[#6D4BD8] mt-1">Healthy 48.3% operating margin</div>
        </div>
      </div>

      {/* AI-Assisted Forecasting Cards */}
      <div className="rounded-[30px] p-6 bg-gradient-to-br from-[#F5EFFF] via-[#FAF6F4] to-[#FFF9E6] clay-card border border-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl clay-icon-butter text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-extrabold text-[#2D1F54]">AI-Assisted Growth & Financial Forecasts (Next 6 Months)</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-white text-[11px] font-extrabold text-[#6D4BD8] shadow-xs">
            Plain-Language Insights
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Student Growth Forecast', metric: '68 → 84 children', trend: '+23.5% by Q1 2027', color: '#3E9D62', points: '10,55 55,48 100,42 145,30 190,18', summary: 'Parent referral conversions in Adyar are driving steady Toddler Nido intake.' },
            { title: 'Revenue Forecast', metric: '₹5.8L / month', trend: '+₹1.1L projected', color: '#7F5CEB', points: '10,52 55,44 100,38 145,26 190,14', summary: 'Term 2 renewals + 96% UPI on-time collection keep cashflow predictable.' },
            { title: 'Expense Forecast', metric: '₹2.65L / month', trend: '+9.5% controlled', color: '#4695E6', points: '10,44 55,42 100,39 145,36 190,32', summary: 'One additional Assistant Guide hire recommended once Casa A crosses 26 students.' },
          ].map((fc) => (
            <div key={fc.title} className="bg-white rounded-[24px] p-4 clay-card border border-white space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#64558A]">{fc.title}</span>
                <TrendingUp className="w-4 h-4" style={{ color: fc.color }} />
              </div>
              <div className="text-xl font-extrabold text-[#2D1F54]">{fc.metric}</div>
              <div className="text-[11px] font-extrabold" style={{ color: fc.color }}>{fc.trend}</div>
              <svg viewBox="0 0 200 64" className="w-full h-14">
                <polyline fill="none" stroke={fc.color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" points={fc.points} />
                <circle cx="190" cy={fc.points.split(' ').pop()?.split(',')[1]} r="4.5" fill={fc.color} />
              </svg>
              <p className="text-[11px] font-medium text-[#64558A] leading-relaxed">{fc.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
