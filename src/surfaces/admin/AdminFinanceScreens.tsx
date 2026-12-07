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

// 8. Attendance Reports Hub
export const AdminAttendanceReportsScreen: React.FC = () => {
  const { students, staff, pushSyncToast } = useApp();
  const [tab, setTab] = useState<'student' | 'staff'>('student');
  const [range, setRange] = useState('August 2026');

  const autoAbsentList = students.filter((s) => s.attendanceToday.status !== 'Present');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Attendance Reports Hub</h1>
          <p className="text-xs text-[#6B5E54]">Real-time RFID analytics for Students & Staff</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={range} onChange={(e) => setRange(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-[#EAE1D3] text-xs font-bold">
            <option>August 2026</option>
            <option>July 2026</option>
            <option>Term 1 (Jun–Sep)</option>
          </select>
          <button
            onClick={() => pushSyncToast(`Exported ${tab} attendance report (${range}).xlsx`, 'Export')}
            className="px-4 py-2 rounded-xl bg-[#2C241E] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      <div className="inline-flex rounded-xl bg-[#EFE8DC] p-1">
        <button onClick={() => setTab('student')} className={`px-4 py-2 rounded-lg text-xs font-bold ${tab === 'student' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}>
          Student Attendance
        </button>
        <button onClick={() => setTab('staff')} className={`px-4 py-2 rounded-lg text-xs font-bold ${tab === 'staff' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}>
          Staff Attendance
        </button>
      </div>

      {tab === 'student' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 montessori-card rounded-2xl p-5 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#2C241E]">Class-Wise Attendance Trends ({range})</h2>
            {[
              { cls: 'Casa Primary A', pct: 92, count: '22 / 24 avg' },
              { cls: 'Casa Primary B', pct: 89, count: '20 / 22 avg' },
              { cls: 'Toddler Nido', pct: 95, count: '19 / 20 avg' },
            ].map((row) => (
              <div key={row.cls} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#2C241E]">{row.cls}</span>
                  <span className="text-[#4A7C59]">{row.pct}% ({row.count})</span>
                </div>
                <div className="h-3 rounded-full bg-[#F4EFE6] overflow-hidden">
                  <div className="h-full rounded-full bg-[#4A7C59]" style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="montessori-card rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#2C241E]">Auto-Absent / Unmarked Today</h2>
            {autoAbsentList.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#E9F4EC] text-[#326141] text-xs font-bold">100% students accounted for today!</div>
            ) : (
              autoAbsentList.map((s) => (
                <div key={s.id} className="p-3 rounded-xl bg-[#FDF5E2] border border-[#F0D69A] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-[#2C241E]">{s.name}</div>
                    <div className="text-[11px] text-[#6B5E54]">{s.className} · {s.attendanceToday.source}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#A46B0E]">{s.attendanceToday.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="montessori-card rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Punch-In</th>
                <th className="py-3 px-4">Late Coming</th>
                <th className="py-3 px-4">Working Hours (Wk)</th>
                <th className="py-3 px-4">Leave Balance (C/S/E)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E8DC]">
              {staff.map((st) => (
                <tr key={st.id}>
                  <td className="py-3 px-4 font-bold text-[#2C241E]">{st.name}</td>
                  <td className="py-3 px-4">{st.punchIn || 'On Leave'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${st.lateMinutes > 0 ? 'bg-[#FCECE9] text-[#B34331]' : 'bg-[#E9F4EC] text-[#326141]'}`}>
                      {st.lateMinutes > 0 ? `+${st.lateMinutes} mins late` : 'On Time'}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold">{st.workingHoursThisWeek} hrs</td>
                  <td className="py-3 px-4 text-[#6B5E54]">
                    {st.leaveBalance.casual} / {st.leaveBalance.sick} / {st.leaveBalance.earned}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// 9. Fee Structure Setup (Admission, Term, Tuition, Activity — NO Transport Fee)
export const AdminFeeStructureScreen: React.FC = () => {
  const { feeStructures, updateFeeStructure, pushSyncToast } = useApp();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Fee Structure Setup</h1>
          <p className="text-xs text-[#6B5E54]">Tenant-configurable fee heads (Admission, Term, Tuition, Activity) · Auto-generates schedules</p>
        </div>
        <button
          onClick={() => pushSyncToast('All class fee structures saved & schedules synced', 'Fee Engine')}
          className="px-4 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
        >
          Save Term Structure
        </button>
      </div>

      <div className="montessori-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Class / Program</th>
              <th className="py-3 px-4">Admission (₹)</th>
              <th className="py-3 px-4">Term (₹)</th>
              <th className="py-3 px-4">Monthly Tuition (₹)</th>
              <th className="py-3 px-4">Activity (₹)</th>
              <th className="py-3 px-4">Due Day</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {feeStructures.map((row) => (
              <tr key={row.id}>
                <td className="py-3 px-4 font-bold text-[#2C241E]">{row.className}</td>
                {(['admission', 'term', 'tuition', 'activity'] as const).map((field) => (
                  <td key={field} className="py-3 px-4">
                    <input
                      type="number"
                      value={row[field]}
                      onChange={(e) => updateFeeStructure(row.id, { [field]: Number(e.target.value) })}
                      className="w-24 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE1D3] font-semibold"
                    />
                  </td>
                ))}
                <td className="py-3 px-4 font-bold text-[#C86446]">{row.dueDay}th of month</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 10. Fee Collection & Ledger (UPI Auto-Reconciled + Cash Counter Entry)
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
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Fee Collection & Student Ledger</h1>
        <p className="text-xs text-[#6B5E54]">Record cash payments at front desk · UPI payments auto-reconcile from Parent App</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="montessori-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3]">
            <Search className="w-4 h-4 text-[#9A8D82]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student..." className="text-xs bg-transparent outline-none w-full" />
          </div>
          <div className="space-y-1.5 max-h-96 overflow-y-auto">
            {filteredStudents.map((s) => {
              const due = fees.filter((f) => f.studentId === s.id && f.status === 'Due').reduce((a, b) => a + b.amount, 0);
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStuId(s.id)}
                  className={`w-full p-3 rounded-xl text-left flex items-center justify-between border ${
                    selectedStuId === s.id ? 'bg-[#FDF1EC] border-[#C86446]' : 'bg-white border-[#EAE1D3]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#2C241E]">{s.name}</div>
                    <div className="text-[10px] text-[#6B5E54]">{s.className}</div>
                  </div>
                  <span className={`text-[11px] font-bold ${due > 0 ? 'text-[#C86446]' : 'text-[#4A7C59]'}`}>
                    {due > 0 ? `Due ₹${due.toLocaleString('en-IN')}` : 'Clear ✓'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {/* Record Cash Payment Box */}
          <div className="montessori-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#2C241E]">{activeStu.name} — Record Cash Payment</h2>
                <p className="text-xs text-[#6B5E54]">Generates receipt & sends automatically via WhatsApp + Parent App</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={cashHead} onChange={(e) => setCashHead(e.target.value as FeeHead)} className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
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
                className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold"
              />
              <button
                onClick={() => recordCashFee(activeStu.id, cashHead, Number(cashAmount) || 6500)}
                className="px-4 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Receipt className="w-4 h-4" /> Record Cash & Receipt
              </button>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="montessori-card rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
                  <th className="py-3 px-4">Fee Head</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status / Mode</th>
                  <th className="py-3 px-4">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E8DC]">
                {stuFees.map((f) => (
                  <tr key={f.id}>
                    <td className="py-3 px-4 font-bold text-[#2C241E]">
                      {f.head} <span className="font-normal text-[#6B5E54]">({f.termLabel})</span>
                    </td>
                    <td className="py-3 px-4 font-bold">₹{f.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        f.status === 'Paid' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FCECE9] text-[#B34331]'
                      }`}>
                        {f.status} {f.mode ? `· ${f.mode}` : `(Due ${f.dueDate})`}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {f.receiptNo ? (
                        <button
                          onClick={() => pushSyncToast(`Re-sent receipt ${f.receiptNo} via WhatsApp`, 'WhatsApp')}
                          className="text-[#C86446] font-bold hover:underline"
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
  );
};

// 11. Fee Reports (Due / Paid / Defaulter + Bulk WhatsApp Reminder)
export const AdminFeeReportsScreen: React.FC = () => {
  const { students, fees, pushSyncToast } = useApp();
  const [tab, setTab] = useState<'defaulter' | 'due' | 'paid'>('defaulter');

  const rows = fees.filter((f) => (tab === 'paid' ? f.status === 'Paid' : f.status === 'Due'));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Fee Reports</h1>
          <p className="text-xs text-[#6B5E54]">Due, Paid & Defaulter tracking with 1-click WhatsApp reminders</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => pushSyncToast(`Sent bulk WhatsApp fee reminder to ${rows.length} families!`, 'WhatsApp Automation')}
            className="px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" /> Send Bulk WhatsApp Reminder
          </button>
          <button
            onClick={() => pushSyncToast(`Exported ${tab}_fee_report.xlsx`, 'Export')}
            className="px-4 py-2.5 rounded-xl bg-[#2C241E] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4" /> Export Excel / PDF
          </button>
        </div>
      </div>

      <div className="inline-flex rounded-xl bg-[#EFE8DC] p-1">
        {[
          { k: 'defaulter' as const, label: 'Defaulter Report' },
          { k: 'due' as const, label: 'Due Fee Report' },
          { k: 'paid' as const, label: 'Paid Fee Report' },
        ].map((item) => (
          <button
            key={item.k}
            onClick={() => setTab(item.k)}
            className={`px-4 py-2 rounded-lg text-xs font-bold ${tab === item.k ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="montessori-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Student</th>
              <th className="py-3 px-4">Class</th>
              <th className="py-3 px-4">Fee Head</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Due / Paid Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {rows.map((f) => {
              const stu = students.find((s) => s.id === f.studentId);
              return (
                <tr key={f.id}>
                  <td className="py-3 px-4 font-bold text-[#2C241E]">{stu?.name}</td>
                  <td className="py-3 px-4 text-[#6B5E54]">{stu?.className}</td>
                  <td className="py-3 px-4">{f.head} ({f.termLabel})</td>
                  <td className="py-3 px-4 font-bold text-[#C86446]">₹{f.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4">{f.status === 'Paid' ? `${f.paidDate} (${f.mode})` : f.dueDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 12. Payroll Dashboard (Clean Base / Deductions / Net — NO PF/ESI/TDS per out-of-scope!)
export const AdminPayrollScreen: React.FC = () => {
  const { staff, pushSyncToast } = useApp();
  const [processed, setProcessed] = useState(false);
  const [slipStaffId, setSlipStaffId] = useState<string | null>(null);

  const totalNet = staff.reduce((s, m) => s + (m.baseSalary - m.deductions), 0);
  const slipStaff = staff.find((s) => s.id === slipStaffId);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Payroll Dashboard — August 2026</h1>
          <p className="text-xs text-[#6B5E54]">Linked directly to Staff RFID Attendance & Leave balances</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setProcessed(true);
              pushSyncToast(`Processed August payroll for ${staff.length} staff (Total ₹${totalNet.toLocaleString('en-IN')})`, 'Payroll');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" /> {processed ? 'Payroll Processed ✓' : 'Process Monthly Payroll'}
          </button>
          <button
            onClick={() => pushSyncToast('Generated & distributed all monthly salary slips', 'Staff App')}
            className="px-4 py-2.5 rounded-xl bg-[#2C241E] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Generate Salary Slips (Bulk)
          </button>
        </div>
      </div>

      <div className="montessori-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Staff Member</th>
              <th className="py-3 px-4">Base Salary</th>
              <th className="py-3 px-4">Leave / Deductions</th>
              <th className="py-3 px-4">Net Payable</th>
              <th className="py-3 px-4">Salary Slip</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {staff.map((m) => (
              <tr key={m.id}>
                <td className="py-3 px-4 font-bold text-[#2C241E]">
                  {m.name} <span className="block text-[10px] font-normal text-[#6B5E54]">{m.role}</span>
                </td>
                <td className="py-3 px-4">₹{m.baseSalary.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 text-[#B34331]">-₹{m.deductions.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 font-bold text-[#326141]">₹{(m.baseSalary - m.deductions).toLocaleString('en-IN')}</td>
                <td className="py-3 px-4">
                  <button onClick={() => setSlipStaffId(m.id)} className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE1D3] font-bold text-[#C86446]">
                    Preview Slip
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {slipStaff && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 border border-[#EAE1D3] space-y-4 shadow-2xl">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-display text-lg font-bold text-[#2C241E]">Salary Slip — August 2026</div>
                <div className="text-xs text-[#6B5E54]">Thulir Montessori House of Children</div>
              </div>
              <button onClick={() => setSlipStaffId(null)} className="text-xs font-bold text-[#6B5E54]">Close</button>
            </div>
            <div className="bg-[#FAF7F2] rounded-2xl p-4 text-xs space-y-2 border border-[#EAE1D3]">
              <div className="flex justify-between"><span>Staff Name</span><strong>{slipStaff.name}</strong></div>
              <div className="flex justify-between"><span>Role</span><strong>{slipStaff.role}</strong></div>
              <div className="flex justify-between"><span>Base Pay</span><strong>₹{slipStaff.baseSalary.toLocaleString('en-IN')}</strong></div>
              <div className="flex justify-between"><span>Deductions</span><strong className="text-[#B34331]">-₹{slipStaff.deductions.toLocaleString('en-IN')}</strong></div>
              <div className="flex justify-between pt-2 border-t border-[#EAE1D3] text-sm font-bold text-[#326141]">
                <span>Net Payable</span><span>₹{(slipStaff.baseSalary - slipStaff.deductions).toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button onClick={() => { pushSyncToast(`Downloaded salary_slip_${slipStaff.initials}.pdf`, 'Payroll'); setSlipStaffId(null); }} className="w-full py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold">
              Download PDF Slip
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 13. Inventory & Asset Management
export const AdminInventoryScreen: React.FC = () => {
  const { inventory, vendors, purchaseOrders, adjustInventory, addVendor } = useApp();
  const [showVendor, setShowVendor] = useState(false);
  const [vName, setVName] = useState('');
  const [vCat, setVCat] = useState('Montessori Materials');
  const [vPhone, setVPhone] = useState('98400 77112');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Inventory & Asset Management</h1>
          <p className="text-xs text-[#6B5E54]">Montessori wooden materials, classroom furniture, vendors & purchase orders</p>
        </div>
        <button onClick={() => setShowVendor((v) => !v)} className="px-4 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Vendor
        </button>
      </div>

      {showVendor && (
        <div className="montessori-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 border-[#C86446]">
          <input value={vName} onChange={(e) => setVName(e.target.value)} placeholder="Vendor Name" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <input value={vCat} onChange={(e) => setVCat(e.target.value)} placeholder="Category" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <input value={vPhone} onChange={(e) => setVPhone(e.target.value)} placeholder="Phone" className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <button
            onClick={() => {
              if (!vName.trim()) return;
              addVendor(vName.trim(), vCat, 'Primary Contact', vPhone);
              setVName('');
              setShowVendor(false);
            }}
            className="px-4 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Save Vendor
          </button>
        </div>
      )}

      <div className="montessori-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Item / Montessori Material</th>
              <th className="py-3 px-4">Category & Location</th>
              <th className="py-3 px-4">Condition</th>
              <th className="py-3 px-4">Qty</th>
              <th className="py-3 px-4">Stock In / Out</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {inventory.map((it) => (
              <tr key={it.id}>
                <td className="py-3 px-4 font-bold text-[#2C241E] flex items-center gap-2"><Package className="w-4 h-4 text-[#C86446]" /> {it.name}</td>
                <td className="py-3 px-4 text-[#6B5E54]">{it.category} · {it.location}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${it.condition === 'Good' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'}`}>
                    {it.condition}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-sm">{it.quantity}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-1.5">
                    <button onClick={() => adjustInventory(it.id, 1)} className="px-2.5 py-1 rounded-lg bg-[#E9F4EC] text-[#326141] font-bold flex items-center gap-1">
                      <ArrowDownCircle className="w-3.5 h-3.5" /> In
                    </button>
                    <button onClick={() => adjustInventory(it.id, -1)} className="px-2.5 py-1 rounded-lg bg-[#FCECE9] text-[#B34331] font-bold flex items-center gap-1">
                      <ArrowUpCircle className="w-3.5 h-3.5" /> Out
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#2C241E]">Approved Vendors</h2>
          {vendors.map((v) => (
            <div key={v.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex justify-between text-xs">
              <div><strong className="text-[#2C241E]">{v.name}</strong><div className="text-[11px] text-[#6B5E54]">{v.category} · {v.contact}</div></div>
              <span className="font-semibold text-[#6B5E54]">{v.phone}</span>
            </div>
          ))}
        </div>
        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#2C241E]">Purchase Orders</h2>
          {purchaseOrders.map((po) => (
            <div key={po.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex justify-between text-xs">
              <div>
                <strong className="text-[#2C241E]">{po.poNumber} · {po.vendorName}</strong>
                <div className="text-[11px] text-[#6B5E54]">{po.itemsSummary}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{po.amount.toLocaleString('en-IN')}</div>
                <span className="text-[10px] font-bold text-[#4A7C59]">{po.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 14. MIS & Finance Dashboard (with AI-Assisted Forecasting Cards!)
export const AdminMisFinanceScreen: React.FC = () => {
  const { pushSyncToast } = useApp();
  const [period, setPeriod] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Monthly');

  const mult = period === 'Monthly' ? 1 : period === 'Quarterly' ? 3 : 12;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">MIS & Finance Cockpit</h1>
          <p className="text-xs text-[#6B5E54]">Revenue, Expense, P&L & AI-Assisted Trend Projections</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl bg-[#EFE8DC] p-1">
            {(['Monthly', 'Quarterly', 'Annual'] as const).map((p) => (
              <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${period === p ? 'bg-white text-[#2C241E]' : 'text-[#6B5E54]'}`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={() => pushSyncToast(`Downloaded ${period}_PnL_Report.pdf`, 'MIS')} className="px-4 py-2 rounded-xl bg-[#2C241E] text-white text-xs font-bold flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export P&L
          </button>
        </div>
      </div>

      {/* P&L Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#4A7C59] uppercase">Total Revenue ({period})</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">₹{(468500 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs text-[#6B5E54] mt-1">Tuition 64% · Term 24% · Admission 12%</div>
        </div>
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#C86446] uppercase">Total Expense ({period})</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">₹{(242000 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs text-[#6B5E54] mt-1">Payroll 58% · Rent 24% · Materials 18%</div>
        </div>
        <div className="montessori-card rounded-2xl p-5 bg-gradient-to-br from-[#FAF7F2] to-[#EEF5F0]">
          <div className="text-xs font-bold text-[#326141] uppercase">Net Profit ({period})</div>
          <div className="font-display text-3xl font-bold text-[#326141] mt-1">₹{(226500 * mult).toLocaleString('en-IN')}</div>
          <div className="text-xs text-[#326141] font-semibold mt-1">Healthy 48.3% operating margin</div>
        </div>
      </div>

      {/* AI-Assisted Forecasting Cards */}
      <div className="rounded-3xl p-6 bg-gradient-to-br from-[#EEF5F0] via-[#FAF7F2] to-[#FDF5E2] border border-[#DCE7DF] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D99B26]" />
            <h2 className="font-display text-lg font-bold text-[#2C241E]">AI-Assisted Growth & Financial Forecasts (Next 6 Months)</h2>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-bold text-[#326141] border border-[#BCDCC4]">
            Plain-Language Insights
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Student Growth Forecast', metric: '68 → 84 children', trend: '+23.5% by Q1 2027', color: '#4A7C59', points: '10,55 55,48 100,42 145,30 190,18', summary: 'Parent referral conversions in Adyar are driving steady Toddler Nido intake.' },
            { title: 'Revenue Forecast', metric: '₹5.8L / month', trend: '+₹1.1L projected', color: '#C86446', points: '10,52 55,44 100,38 145,26 190,14', summary: 'Term 2 renewals + 96% UPI on-time collection keep cashflow predictable.' },
            { title: 'Expense Forecast', metric: '₹2.65L / month', trend: '+9.5% controlled', color: '#3B7A9E', points: '10,44 55,42 100,39 145,36 190,32', summary: 'One additional Assistant Guide hire recommended once Casa A crosses 26 students.' },
          ].map((fc) => (
            <div key={fc.title} className="bg-white rounded-2xl p-4 border border-[#EAE1D3] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#6B5E54]">{fc.title}</span>
                <TrendingUp className="w-4 h-4" style={{ color: fc.color }} />
              </div>
              <div className="font-display text-xl font-bold text-[#2C241E]">{fc.metric}</div>
              <div className="text-[11px] font-bold" style={{ color: fc.color }}>{fc.trend}</div>
              <svg viewBox="0 0 200 64" className="w-full h-14">
                <polyline fill="none" stroke={fc.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={fc.points} />
                <circle cx="190" cy={fc.points.split(' ').pop()?.split(',')[1]} r="4" fill={fc.color} />
              </svg>
              <p className="text-[11px] text-[#6B5E54] leading-relaxed">{fc.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
