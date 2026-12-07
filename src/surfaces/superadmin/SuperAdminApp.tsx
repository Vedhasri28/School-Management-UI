import React, { useState } from 'react';
import {
  Activity,
  Building2,
  CheckCircle2,
  CreditCard,
  Globe,
  KeyRound,
  LogOut,
  Plus,
  Receipt,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BrandLeafMark } from '../../components/shared/Visuals';
import { TenantSchool } from '../../types';

// 1. Super Admin Login (Isolated + 2FA)
const SuperAdminLogin: React.FC = () => {
  const { setSuperAdminLoggedIn, setSuperAdminScreen, pushSyncToast } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('owner@thulirsaas.io');
  const [code2fa, setCode2fa] = useState('741920');

  return (
    <div className="min-h-full bg-[#1F1C19] flex items-center justify-center p-6 text-[#FAF7F2]">
      <div className="w-full max-w-md rounded-3xl bg-[#2A2622] border border-[#3F3832] p-8 space-y-6 shadow-2xl">
        <div className="flex items-center gap-3">
          <BrandLeafMark className="w-11 h-11" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#D99B26]">Platform Owner Only</div>
            <h1 className="font-display text-2xl font-bold text-white">SaaS Control Panel</h1>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#C8BDB2]">Platform Owner Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1.5 px-4 py-3 rounded-xl bg-[#1F1C19] border border-[#494039] text-sm text-white" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#C8BDB2]">Master Password</label>
              <input type="password" defaultValue="••••••••••••" className="w-full mt-1.5 px-4 py-3 rounded-xl bg-[#1F1C19] border border-[#494039] text-sm text-white" />
            </div>
            <button onClick={() => setStep(2)} className="w-full py-3.5 rounded-2xl bg-[#C86446] hover:bg-[#B25236] text-white font-bold text-sm">
              Continue to 2FA Verification
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-[#25332A] border border-[#3B5745] text-xs text-[#B6DEC3] flex items-center gap-2">
              <KeyRound className="w-4 h-4 shrink-0" /> Enter 6-digit Authenticator 2FA Code
            </div>
            <input
              value={code2fa}
              onChange={(e) => setCode2fa(e.target.value)}
              className="w-full text-center tracking-[0.5em] font-mono text-xl font-bold py-3.5 rounded-xl bg-[#1F1C19] border border-[#C86446] text-white"
            />
            <button
              onClick={() => {
                setSuperAdminLoggedIn(true);
                setSuperAdminScreen('tenants');
                pushSyncToast('2FA Verified · Isolated Super Admin session started', 'SaaS Panel');
              }}
              className="w-full py-3.5 rounded-2xl bg-[#4A7C59] hover:bg-[#3C6649] text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Verify 2FA & Enter Console
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 2. Tenant (School) Management
const TenantsScreen: React.FC = () => {
  const { tenants, addTenantSchool, toggleTenantStatus } = useApp();
  const [wizardOpen, setWizardOpen] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Madurai, TN');
  const [adminEmail, setAdminEmail] = useState('');
  const [plan, setPlan] = useState<TenantSchool['plan']>('Standard');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Tenant (School) Management</h1>
          <p className="text-xs text-[#6B5E54]">Isolated multi-tenant databases · Onboarding school #2+ is a 1-minute config task</p>
        </div>
        <button onClick={() => setWizardOpen((v) => !v)} className="px-4 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Onboard New School
        </button>
      </div>

      {wizardOpen && (
        <div className="montessori-card rounded-2xl p-5 space-y-4 border-[#C86446]">
          <h2 className="font-display text-lg font-bold text-[#2C241E]">New School Onboarding Wizard</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="School Name" className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold" />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City, State" className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
            <input value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} placeholder="Initial Admin Email" className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
            <select value={plan} onChange={(e) => setPlan(e.target.value as TenantSchool['plan'])} className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
              <option value="Basic">Basic (₹2,499/mo)</option>
              <option value="Standard">Standard (₹4,999/mo)</option>
              <option value="Premium">Premium (₹8,999/mo)</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setWizardOpen(false)} className="px-4 py-2 rounded-xl bg-[#F4EFE6] text-xs font-bold">Cancel</button>
            <button
              onClick={() => {
                if (!name.trim()) return;
                addTenantSchool(name.trim(), city, adminEmail || `admin@${name.toLowerCase().replace(/\s+/g, '')}.in`, plan);
                setName('');
                setAdminEmail('');
                setWizardOpen(false);
              }}
              className="px-5 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
            >
              Provision Isolated Tenant & Send Admin Invite
            </button>
          </div>
        </div>
      )}

      <div className="montessori-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3.5 px-4">Tenant School</th>
              <th className="py-3.5 px-4">Plan Tier</th>
              <th className="py-3.5 px-4">Students / Staff</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {tenants.map((t) => (
              <tr key={t.id}>
                <td className="py-3.5 px-4">
                  <div className="font-bold text-[#2C241E]">{t.name}</div>
                  <div className="text-[11px] text-[#6B5E54]">{t.city} · {t.adminEmail} · <span className="font-mono text-[10px]">{t.id}</span></div>
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#FDF5E2] text-[#A46B0E] font-bold">{t.plan}</span>
                </td>
                <td className="py-3.5 px-4 font-semibold">{t.studentsCount} students · {t.staffCount} staff</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-1 rounded-full font-bold ${
                    t.status === 'Active' ? 'bg-[#E9F4EC] text-[#326141]' : t.status === 'Trial' ? 'bg-[#EBF4F9] text-[#2F6686]' : 'bg-[#FCECE9] text-[#B34331]'
                  }`}>
                    {t.status}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <button
                    onClick={() => toggleTenantStatus(t.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold ${
                      t.status === 'Suspended' ? 'bg-[#4A7C59] text-white' : 'bg-[#FCECE9] text-[#B34331]'
                    }`}
                  >
                    {t.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 3. Subscription & Billing Plans
const BillingPlansScreen: React.FC = () => {
  const { tenants, changeTenantPlan, pushSyncToast } = useApp();

  const plans = [
    { name: 'Basic' as const, price: '₹2,499/mo', limit: 'Up to 60 students', highlights: ['RFID Attendance', 'Montessori Tracker', 'UPI & Cash Fees', 'EN + Tamil Packs'] },
    { name: 'Standard' as const, price: '₹4,999/mo', limit: 'Up to 180 students', highlights: ['Everything in Basic', 'Gallery & Moderation', 'WhatsApp Automation', 'AI Progress Notes'] },
    { name: 'Premium' as const, price: '₹8,999/mo', limit: 'Unlimited students', highlights: ['Everything in Standard', 'MIS & AI Forecasting', 'Sales & Marketing Hub', 'Priority SLA'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Subscription & Billing Plans</h1>
        <p className="text-xs text-[#6B5E54]">Define SaaS tiers, assign plans to schools, and track monthly SaaS invoices</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div key={p.name} className="montessori-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#2C241E]">{p.name}</h2>
              <span className="text-xs font-bold text-[#C86446]">{p.price}</span>
            </div>
            <div className="text-xs font-semibold text-[#4A7C59]">{p.limit}</div>
            <ul className="space-y-1.5 text-xs text-[#6B5E54]">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4A7C59]" /> {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="montessori-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#FAF7F2] border-b border-[#EAE1D3] font-display font-bold text-base text-[#2C241E]">
          School Plan Assignments & Invoices
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">School</th>
              <th className="py-3 px-4">Assigned Plan</th>
              <th className="py-3 px-4">Monthly Billing</th>
              <th className="py-3 px-4">Aug 2026 Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {tenants.map((t) => (
              <tr key={t.id}>
                <td className="py-3 px-4 font-bold text-[#2C241E]">{t.name}</td>
                <td className="py-3 px-4">
                  <select
                    value={t.plan}
                    onChange={(e) => changeTenantPlan(t.id, e.target.value as TenantSchool['plan'])}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE1D3] font-bold"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Standard">Standard</option>
                    <option value="Premium">Premium</option>
                  </select>
                </td>
                <td className="py-3 px-4 font-bold">₹{t.monthlyFee.toLocaleString('en-IN')}/mo</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => pushSyncToast(`Downloaded SaaS invoice INV-AUG-${t.id.slice(-2)}.pdf`, 'Billing')}
                    className="inline-flex items-center gap-1 text-[#C86446] font-bold hover:underline"
                  >
                    <Receipt className="w-3.5 h-3.5" /> Paid · Download PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 4. Platform Usage Analytics
const PlatformAnalyticsScreen: React.FC = () => {
  const { tenants } = useApp();
  const activeSchools = tenants.filter((t) => t.status !== 'Suspended').length;
  const totalStudents = tenants.reduce((s, t) => s + t.studentsCount, 0);
  const totalStaff = tenants.reduce((s, t) => s + t.staffCount, 0);
  const mrr = tenants.filter((t) => t.status === 'Active').reduce((s, t) => s + t.monthlyFee, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Platform Usage Analytics</h1>
        <p className="text-xs text-[#6B5E54]">Cross-tenant health, daily active logins & module adoption</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#6B5E54]">Active Schools</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">{activeSchools}</div>
        </div>
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#6B5E54]">Total Students</div>
          <div className="font-display text-3xl font-bold text-[#4A7C59] mt-1">{totalStudents}</div>
        </div>
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#6B5E54]">Total Educators & Staff</div>
          <div className="font-display text-3xl font-bold text-[#C86446] mt-1">{totalStaff}</div>
        </div>
        <div className="montessori-card rounded-2xl p-5">
          <div className="text-xs font-bold text-[#6B5E54]">Active MRR</div>
          <div className="font-display text-3xl font-bold text-[#2C241E] mt-1">₹{mrr.toLocaleString('en-IN')}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <h2 className="font-display text-base font-bold text-[#2C241E]">Daily Active Logins (Cross-Tenant)</h2>
          <svg viewBox="0 0 360 120" className="w-full h-36">
            <polyline fill="none" stroke="#4A7C59" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" points="16,95 72,82 128,74 184,58 240,42 296,35 344,20" />
            <polyline fill="none" stroke="#C86446" strokeWidth="3" strokeDasharray="5 4" points="16,105 72,96 128,90 184,78 240,66 296,55 344,44" />
          </svg>
          <div className="flex gap-4 text-xs font-semibold">
            <span className="text-[#4A7C59]">● Parent App Opens (94% weekly active)</span>
            <span className="text-[#C86446]">--- Teacher App Daily Syncs</span>
          </div>
        </div>

        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#2C241E]">Feature Adoption Across Schools</h2>
          {[
            { name: 'RFID Smart Card Attendance', pct: 100 },
            { name: 'Montessori 3-State Tracker', pct: 96 },
            { name: 'UPI 2-Tap Fee Payments', pct: 92 },
            { name: 'Tamil Language Pack Usage', pct: 64 },
            { name: 'WhatsApp Automation Rules', pct: 88 },
          ].map((f) => (
            <div key={f.name} className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span>{f.name}</span>
                <span className="text-[#4A7C59]">{f.pct}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#F4EFE6] overflow-hidden">
                <div className="h-full rounded-full bg-[#C86446]" style={{ width: `${f.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 5. Global Settings (Feature Toggle Matrix per Plan + Global WhatsApp Library)
const GlobalSettingsScreen: React.FC = () => {
  const { featureMatrix, togglePlanFeature, whatsappTemplates } = useApp();

  const featureLabels: Record<string, string> = {
    rfidAttendance: 'Smart Card / RFID Attendance Engine',
    montessoriTracker: 'Montessori 3-State Tracker & Portfolio',
    upiFees: 'UPI Direct Fee Collection',
    gallery: 'Classroom Gallery & Moderation',
    whatsappAutomation: 'WhatsApp Rules Automation Engine',
    aiInsights: 'AI-Assisted Plain-Language Insights',
    misForecasting: 'MIS & AI Financial Forecasting',
    salesMarketing: 'Sales & Marketing Referral Hub',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Global SaaS Settings & Entitlements</h1>
        <p className="text-xs text-[#6B5E54]">Toggle plan features live — changes reflect immediately in every tenant’s Admin permissions</p>
      </div>

      <div className="montessori-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#FAF7F2] border-b border-[#EAE1D3] flex items-center gap-2 font-display font-bold text-base text-[#2C241E]">
          <Sliders className="w-4 h-4 text-[#C86446]" /> Feature Toggle Matrix per Subscription Tier
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Platform Capability</th>
              <th className="py-3 px-4 text-center">Basic</th>
              <th className="py-3 px-4 text-center">Standard</th>
              <th className="py-3 px-4 text-center">Premium</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {Object.entries(featureLabels).map(([key, label]) => (
              <tr key={key}>
                <td className="py-3 px-4 font-bold text-[#2C241E]">{label}</td>
                {(['Basic', 'Standard', 'Premium'] as const).map((tier) => (
                  <td key={tier} className="py-3 px-4 text-center">
                    <input
                      type="checkbox"
                      checked={featureMatrix[tier][key]}
                      onChange={() => togglePlanFeature(tier, key)}
                      className="accent-[#4A7C59] w-4 h-4 cursor-pointer"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="montessori-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 font-display font-bold text-base text-[#2C241E]">
          <Globe className="w-4 h-4 text-[#4A7C59]" /> Global Default WhatsApp Template Library (EN & தமிழ்)
        </div>
        <p className="text-xs text-[#6B5E54]">Cloned automatically into each new school’s tenant space during onboarding.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {whatsappTemplates.slice(0, 4).map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] space-y-1 text-xs">
              <div className="font-bold text-[#2C241E]">{t.name}</div>
              <div className="text-[11px] text-[#6B5E54]">{t.bodyEn}</div>
              <div className="text-[11px] text-[#4A7C59]">{t.bodyTa}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SuperAdminApp: React.FC = () => {
  const { superAdminLoggedIn, setSuperAdminLoggedIn, superAdminScreen, setSuperAdminScreen } = useApp();

  if (!superAdminLoggedIn || superAdminScreen === 'login') {
    return <SuperAdminLogin />;
  }

  const nav = [
    { id: 'tenants', label: 'Tenant Schools', icon: Building2 },
    { id: 'billing', label: 'Subscription & Billing', icon: CreditCard },
    { id: 'analytics', label: 'Platform Analytics', icon: Activity },
    { id: 'global-settings', label: 'Global Settings', icon: Settings },
  ];

  return (
    <div className="flex h-full bg-[#FAF7F2] overflow-hidden">
      <aside className="w-60 bg-[#231F1C] text-[#FAF7F2] flex flex-col shrink-0 hidden md:flex">
        <div className="p-4 border-b border-[#38312B] flex items-center gap-2.5">
          <BrandLeafMark className="w-9 h-9 shrink-0" />
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D99B26]">Platform Owner</div>
            <div className="font-display font-bold text-sm text-white">Montessori SaaS</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = superAdminScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSuperAdminScreen(item.id)}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                  active ? 'bg-[#C86446] text-white' : 'text-[#C8BDB2] hover:bg-[#322C27] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" /> {item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[#38312B]">
          <button
            onClick={() => {
              setSuperAdminLoggedIn(false);
              setSuperAdminScreen('login');
            }}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#F2B5A7] hover:bg-[#3A2723] flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Sign Out (Test 2FA)
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="md:hidden bg-[#231F1C] text-white px-3 py-2 flex gap-1.5 overflow-x-auto">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => setSuperAdminScreen(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${superAdminScreen === item.id ? 'bg-[#C86446]' : 'bg-[#322C27]'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <main className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div className="max-w-6xl mx-auto">
            {superAdminScreen === 'tenants' && <TenantsScreen />}
            {superAdminScreen === 'billing' && <BillingPlansScreen />}
            {superAdminScreen === 'analytics' && <PlatformAnalyticsScreen />}
            {superAdminScreen === 'global-settings' && <GlobalSettingsScreen />}
          </div>
        </main>
      </div>
    </div>
  );
};
