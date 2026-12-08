import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  Heart,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Receipt,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BrandLeafMark } from '../../components/shared/Visuals';
import { TenantSchool } from '../../types';

// 1. Super Admin Login (Isolated + 2FA — 3D Claymorphic Cobalt-Blue & Soft White UI, All Workflows Preserved)
const SuperAdminLogin: React.FC = () => {
  const { setSuperAdminLoggedIn, setSuperAdminScreen, pushSyncToast } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('owner@thulirsaas.io');
  const [password, setPassword] = useState('ThulirSaaS@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [code2fa, setCode2fa] = useState('741920');

  return (
    <div
      className="h-full w-full relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 15%, #EFF6FF 0%, #D4E4FF 38%, #A9C8FF 78%, #8AB2FA 100%)',
      }}
    >
      {/* Ambient 3D Clay Clouds & Soft Studio Glows */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-8 left-[10%] w-44 h-20 rounded-full bg-white/80 blur-[1px]"
          style={{
            boxShadow: '0 16px 32px rgba(37, 99, 235, 0.14), inset 0 -8px 16px rgba(147, 197, 253, 0.4)',
          }}
        />
        <div
          className="absolute top-16 right-[12%] w-32 h-16 rounded-full bg-white/75"
          style={{
            boxShadow: '0 14px 28px rgba(37, 99, 235, 0.14), inset 0 -6px 14px rgba(147, 197, 253, 0.35)',
          }}
        />
        <div className="absolute bottom-10 left-[14%] w-28 h-28 rounded-full bg-[#60A5FA]/25 blur-2xl" />
        <div className="absolute bottom-16 right-[15%] w-40 h-40 rounded-full bg-[#2563EB]/20 blur-3xl" />
      </div>

      {/* Scroll-Safe Centered Wrapper */}
      <div className="relative z-10 h-full w-full overflow-y-auto px-4 py-5 flex">
        <div className="relative m-auto w-full max-w-[416px] flex flex-col items-center">
          {/* Soft Blue Pedestal Disc Underneath */}
          <div
            className="pointer-events-none select-none absolute -bottom-3 w-[90%] h-8 rounded-full"
            style={{
              background: 'linear-gradient(180deg, rgba(59, 130, 246, 0.35) 0%, rgba(29, 78, 216, 0.45) 100%)',
              boxShadow: '0 10px 24px rgba(30, 58, 138, 0.26)',
            }}
          />

          {/* Outer Tall Rounded 3D White Shell */}
          <div
            className="relative w-full rounded-[36px] bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F6] to-[#F2F4F8] pt-4 px-4 pb-4 border-2 border-white"
            style={{
              boxShadow:
                '0 24px 52px -12px rgba(30, 58, 138, 0.28), 0 6px 18px rgba(255, 255, 255, 0.6), inset 0 3px 6px rgba(255, 255, 255, 0.95)',
            }}
          >
            {/* Top Brand Mark + Bold Royal Blue Title */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div
                className="w-9 h-9 rounded-xl bg-white border border-white flex items-center justify-center mb-1.5"
                style={{
                  boxShadow:
                    '0 6px 14px -3px rgba(37, 99, 235, 0.18), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
                }}
              >
                <BrandLeafMark className="w-6 h-6" />
              </div>
              <h1
                className="text-[25px] font-extrabold tracking-tight text-[#1D54D8] leading-tight"
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif",
                  textShadow: '0 2px 10px rgba(37, 99, 235, 0.14)',
                }}
              >
                SaaS Control Panel
              </h1>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#5C667A] mt-0.5">
                Platform Owner Only
              </p>
            </div>

            {/* Peeking 3D Hero + Floating 3D Blue Heart Bubble */}
            <div className="relative z-10 -mb-2 mt-1 px-4 flex justify-center select-none pointer-events-none">
              <img
                src="/teacher-login-hero.png"
                alt="Platform Owner"
                className="w-auto h-[118px] object-contain drop-shadow-[0_8px_12px_rgba(30,58,138,0.16)]"
              />
              <div
                className="absolute top-2 right-7 w-10 h-8 rounded-2xl bg-white border border-white flex items-center justify-center"
                style={{
                  boxShadow:
                    '0 8px 16px -4px rgba(37, 99, 235, 0.22), inset 0 2px 3px rgba(255,255,255,0.95)',
                }}
              >
                <Heart className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
              </div>
            </div>

            {/* Inner Elevated Puffy 3D White Form Card */}
            <div
              className="relative z-20 rounded-[28px] bg-gradient-to-b from-[#FFFFFF] to-[#F7F6F4] p-4 border border-white"
              style={{
                boxShadow:
                  '0 -4px 14px rgba(30, 58, 138, 0.06), 0 14px 28px -8px rgba(30, 58, 138, 0.16), inset 0 2px 4px rgba(255, 255, 255, 0.95)',
              }}
            >
              {step === 1 ? (
                <div className="space-y-3.5">
                  {/* 3D Pill Input 1: Platform Owner Email */}
                  <div>
                    <label
                      htmlFor="superadmin-email-input"
                      className="block text-[11px] font-extrabold text-[#5C667A] ml-3 mb-1"
                    >
                      Platform Owner Email
                    </label>
                    <div
                      className="flex items-center rounded-full bg-[#F3F5FA] p-1 pr-3.5 border border-white focus-within:ring-2 focus-within:ring-[#3B82F6]/40 transition-shadow"
                      style={{
                        boxShadow:
                          'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255, 255, 255, 0.92)',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                        style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                      >
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        id="superadmin-email-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Platform Owner Email"
                        className="ml-2.5 w-full text-xs sm:text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
                      />
                    </div>
                  </div>

                  {/* 3D Pill Input 2: Master Password + Eye Toggle */}
                  <div>
                    <label
                      htmlFor="superadmin-password-input"
                      className="block text-[11px] font-extrabold text-[#5C667A] ml-3 mb-1"
                    >
                      Master Password
                    </label>
                    <div
                      className="flex items-center rounded-full bg-[#F3F5FA] p-1 pr-2.5 border border-white focus-within:ring-2 focus-within:ring-[#3B82F6]/40 transition-shadow"
                      style={{
                        boxShadow:
                          'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255, 255, 255, 0.92)',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                        style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                      >
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        id="superadmin-password-input"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Master Password"
                        className="ml-2.5 w-full text-xs sm:text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] outline-none bg-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="p-1.5 text-[#64748B] hover:text-[#1D54D8] transition-colors cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Primary 3D Glossy Cobalt-Blue Pill CTA Button */}
                  <button
                    onClick={() => setStep(2)}
                    className="w-full py-3 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all cursor-pointer"
                    style={{
                      boxShadow: '0 4px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
                    }}
                  >
                    <span>Continue to 2FA Verification</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.8]" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div className="p-3 rounded-2xl bg-[#EEF4FF] border border-white text-xs font-extrabold text-[#1E40AF] flex items-center gap-2 shadow-[inset_0_2px_4px_rgba(37,99,235,0.08)]">
                    <KeyRound className="w-4 h-4 shrink-0 text-[#2563EB]" /> Enter 6-digit Authenticator 2FA Code
                  </div>
                  <div
                    className="flex items-center rounded-full bg-[#F3F5FA] p-1 pr-3.5 border border-white focus-within:ring-2 focus-within:ring-[#3B82F6]/40 transition-shadow"
                    style={{
                      boxShadow:
                        'inset 0 2px 6px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(255, 255, 255, 0.92)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4F92FF] to-[#1D5AE0] text-white flex items-center justify-center shrink-0"
                      style={{ boxShadow: '0 4px 10px rgba(37, 99, 235, 0.35)' }}
                    >
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input
                      value={code2fa}
                      onChange={(e) => setCode2fa(e.target.value)}
                      className="w-full text-center tracking-[0.45em] font-mono text-lg font-extrabold py-1.5 text-[#1E293B] outline-none bg-transparent"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setSuperAdminLoggedIn(true);
                      setSuperAdminScreen('tenants');
                      pushSyncToast('2FA Verified · Isolated Super Admin session started', 'SaaS Panel');
                    }}
                    className="w-full py-3 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all cursor-pointer"
                    style={{
                      boxShadow: '0 4px 0 #1E40AF, 0 12px 22px -4px rgba(37, 99, 235, 0.45)',
                    }}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify 2FA & Enter Console</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.8]" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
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
      {/* Lavender 3D Clay Hero Header */}
      <div className="rounded-[28px] bg-gradient-to-r from-[#DFD1FA] via-[#EAE0FC] to-[#E3D8FA] p-5 sm:p-6 clay-card border border-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl clay-icon-purple flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#2D1F54] tracking-tight">Tenant (School) Management</h1>
            <p className="text-xs font-semibold text-[#5F4F83] mt-0.5">
              Isolated multi-tenant databases · Onboarding school #2+ is a 1-minute config task
            </p>
          </div>
        </div>
        <button
          onClick={() => setWizardOpen((v) => !v)}
          className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold flex items-center gap-1.5 clay-pill-btn active:scale-95 transition-transform cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Onboard New School
        </button>
      </div>

      {wizardOpen && (
        <div className="rounded-[28px] bg-white p-5 sm:p-6 clay-card border border-white space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl clay-icon-peach flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-extrabold text-[#2D1F54]">New School Onboarding Wizard</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="School Name"
              className="px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none"
            />
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City, State"
              className="px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold text-[#2D1F54] outline-none"
            />
            <input
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              placeholder="Initial Admin Email"
              className="px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold text-[#2D1F54] outline-none"
            />
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value as TenantSchool['plan'])}
              className="px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none"
            >
              <option value="Basic">Basic (₹2,499/mo)</option>
              <option value="Standard">Standard (₹4,999/mo)</option>
              <option value="Premium">Premium (₹8,999/mo)</option>
            </select>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              onClick={() => setWizardOpen(false)}
              className="px-4 py-2 rounded-full bg-[#F5F0FE] text-[#5F4F83] text-xs font-extrabold clay-card hover:bg-[#ECE4FD] cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!name.trim()) return;
                addTenantSchool(name.trim(), city, adminEmail || `admin@${name.toLowerCase().replace(/\s+/g, '')}.in`, plan);
                setName('');
                setAdminEmail('');
                setWizardOpen(false);
              }}
              className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95 transition-transform cursor-pointer"
            >
              Provision Isolated Tenant & Send Admin Invite
            </button>
          </div>
        </div>
      )}

      <div className="rounded-[28px] bg-white clay-card border border-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[11px] uppercase font-extrabold">
                <th className="py-3.5 px-5">Tenant School</th>
                <th className="py-3.5 px-4">Plan Tier</th>
                <th className="py-3.5 px-4">Students / Staff</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1ECFA]">
              {tenants.map((t) => (
                <tr key={t.id} className="hover:bg-[#FAF7FE] transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="font-extrabold text-[#2D1F54]">{t.name}</div>
                    <div className="text-[11px] font-medium text-[#6D5D93] mt-0.5">
                      {t.city} · {t.adminEmail} · <span className="font-mono text-[10px] text-[#7F5CEB]">{t.id}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] text-[#8F6008] font-extrabold border border-white shadow-xs">
                      {t.plan}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#3B2E63]">
                    {t.studentsCount} students · {t.staffCount} staff
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-3 py-1 rounded-full font-extrabold border border-white shadow-xs ${
                        t.status === 'Active'
                          ? 'bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] text-[#2B7A4B]'
                          : t.status === 'Trial'
                          ? 'bg-gradient-to-r from-[#EDF4FF] to-[#DFECFE] text-[#2B5FA8]'
                          : 'bg-gradient-to-r from-[#FFF0EE] to-[#FCDAD6] text-[#B83B35]'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <button
                      onClick={() => toggleTenantStatus(t.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold transition-transform active:scale-95 cursor-pointer ${
                        t.status === 'Suspended'
                          ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                          : 'bg-gradient-to-r from-[#FFF0EE] to-[#FCDAD6] text-[#B83B35] border border-white shadow-xs hover:brightness-95'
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
    </div>
  );
};

// 3. Subscription & Billing Plans
const BillingPlansScreen: React.FC = () => {
  const { tenants, changeTenantPlan, pushSyncToast } = useApp();

  const plans = [
    {
      name: 'Basic' as const,
      price: '₹2,499/mo',
      limit: 'Up to 60 students',
      cardBg: 'from-[#EDF4FF] to-[#DFECFE]',
      iconClass: 'clay-icon-sky',
      priceColor: 'text-[#2B5FA8]',
      highlights: ['RFID Attendance', 'Montessori Tracker', 'UPI & Cash Fees', 'EN + Tamil Packs'],
    },
    {
      name: 'Standard' as const,
      price: '₹4,999/mo',
      limit: 'Up to 180 students',
      cardBg: 'from-[#F6F0FF] to-[#EADFFC]',
      iconClass: 'clay-icon-purple',
      priceColor: 'text-[#6D4BD8]',
      highlights: ['Everything in Basic', 'Gallery & Moderation', 'WhatsApp Automation', 'AI Progress Notes'],
    },
    {
      name: 'Premium' as const,
      price: '₹8,999/mo',
      limit: 'Unlimited students',
      cardBg: 'from-[#FFF4EE] to-[#FDE4DC]',
      iconClass: 'clay-icon-peach',
      priceColor: 'text-[#B84A39]',
      highlights: ['Everything in Standard', 'MIS & AI Forecasting', 'Sales & Marketing Hub', 'Priority SLA'],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Lavender 3D Clay Hero Header */}
      <div className="rounded-[28px] bg-gradient-to-r from-[#DFD1FA] via-[#EAE0FC] to-[#E3D8FA] p-5 sm:p-6 clay-card border border-white flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl clay-icon-purple flex items-center justify-center shrink-0">
          <CreditCard className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54] tracking-tight">Subscription & Billing Plans</h1>
          <p className="text-xs font-semibold text-[#5F4F83] mt-0.5">
            Define SaaS tiers, assign plans to schools, and track monthly SaaS invoices
          </p>
        </div>
      </div>

      {/* 3 Pastel 3D Clay Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-[26px] bg-gradient-to-b ${p.cardBg} p-5 clay-card clay-card-hover border border-white space-y-3`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-2xl ${p.iconClass} flex items-center justify-center shrink-0`}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-extrabold text-[#2D1F54]">{p.name}</h2>
              </div>
              <span className={`px-3 py-1 rounded-full bg-white/85 text-xs font-extrabold shadow-xs ${p.priceColor}`}>
                {p.price}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[#2B7A4B]">{p.limit}</div>
            <ul className="space-y-2 text-xs font-semibold text-[#4A3C6E]">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2B7A4B] shrink-0" /> {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* School Plan Assignments & Invoices Table Card */}
      <div className="rounded-[28px] bg-white clay-card border border-white overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#F6F0FF] to-[#F2ECFE] border-b border-[#EFE8FA] font-extrabold text-base text-[#2D1F54] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl clay-icon-butter flex items-center justify-center">
            <Receipt className="w-4 h-4" />
          </div>
          School Plan Assignments & Invoices
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[11px] uppercase font-extrabold">
                <th className="py-3.5 px-5">School</th>
                <th className="py-3.5 px-4">Assigned Plan</th>
                <th className="py-3.5 px-4">Monthly Billing</th>
                <th className="py-3.5 px-5">Aug 2026 Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1ECFA]">
              {tenants.map((t) => (
                <tr key={t.id} className="hover:bg-[#FAF7FE] transition-colors">
                  <td className="py-3.5 px-5 font-extrabold text-[#2D1F54]">{t.name}</td>
                  <td className="py-3.5 px-4">
                    <select
                      value={t.plan}
                      onChange={(e) => changeTenantPlan(t.id, e.target.value as TenantSchool['plan'])}
                      className="px-3.5 py-1.5 rounded-full bg-[#F5F1FC] clay-inset font-extrabold text-[#2D1F54] outline-none cursor-pointer"
                    >
                      <option value="Basic">Basic</option>
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-[#2D1F54]">
                    ₹{t.monthlyFee.toLocaleString('en-IN')}/mo
                  </td>
                  <td className="py-3.5 px-5">
                    <button
                      onClick={() => pushSyncToast(`Downloaded SaaS invoice INV-AUG-${t.id.slice(-2)}.pdf`, 'Billing')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4EEFF] text-[#6D4BD8] font-extrabold hover:bg-[#EAE0FC] transition-colors cursor-pointer"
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

  const adoptionBars = [
    { name: 'RFID Smart Card Attendance', pct: 100, gradient: 'from-[#A58DF6] to-[#7F5CEB]', text: 'text-[#6D4BD8]' },
    { name: 'Montessori 3-State Tracker', pct: 96, gradient: 'from-[#F99B8E] to-[#EE6D66]', text: 'text-[#C84B46]' },
    { name: 'UPI 2-Tap Fee Payments', pct: 92, gradient: 'from-[#FCD06B] to-[#EEB13B]', text: 'text-[#A06B08]' },
    { name: 'Tamil Language Pack Usage', pct: 64, gradient: 'from-[#7BD39A] to-[#46A86E]', text: 'text-[#2B7A4B]' },
    { name: 'WhatsApp Automation Rules', pct: 88, gradient: 'from-[#7BB8FA] to-[#4A8FE8]', text: 'text-[#2B5FA8]' },
  ];

  return (
    <div className="space-y-6">
      {/* Lavender 3D Clay Hero Header */}
      <div className="rounded-[28px] bg-gradient-to-r from-[#DFD1FA] via-[#EAE0FC] to-[#E3D8FA] p-5 sm:p-6 clay-card border border-white flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl clay-icon-purple flex items-center justify-center shrink-0">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54] tracking-tight">Platform Usage Analytics</h1>
          <p className="text-xs font-semibold text-[#5F4F83] mt-0.5">
            Cross-tenant health, daily active logins & module adoption
          </p>
        </div>
      </div>

      {/* 4 Pastel 3D Clay KPI Tiles (Matches Reference Top 4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-[26px] bg-gradient-to-b from-[#F6F0FF] to-[#EADFFC] p-5 clay-card clay-card-hover border border-white">
          <div className="w-10 h-10 rounded-2xl clay-icon-purple flex items-center justify-center mb-3">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#6D5D93]">Active Schools</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">{activeSchools}</div>
        </div>

        <div className="rounded-[26px] bg-gradient-to-b from-[#FFF2EE] to-[#FDE0DC] p-5 clay-card clay-card-hover border border-white">
          <div className="w-10 h-10 rounded-2xl clay-icon-peach flex items-center justify-center mb-3">
            <Users className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#8E5258]">Total Students</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">{totalStudents}</div>
        </div>

        <div className="rounded-[26px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] p-5 clay-card clay-card-hover border border-white">
          <div className="w-10 h-10 rounded-2xl clay-icon-butter flex items-center justify-center mb-3">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#8F691A]">Total Educators & Staff</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">{totalStaff}</div>
        </div>

        <div className="rounded-[26px] bg-gradient-to-b from-[#EDF4FF] to-[#DFECFE] p-5 clay-card clay-card-hover border border-white">
          <div className="w-10 h-10 rounded-2xl clay-icon-sky flex items-center justify-center mb-3">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#446798]">Active MRR</div>
          <div className="text-3xl font-extrabold text-[#2D1F54] mt-1">₹{mrr.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/* 2-Column 3D Clay Analytics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-[28px] bg-white p-5 sm:p-6 clay-card border border-white space-y-4">
          <h2 className="text-base font-extrabold text-[#2D1F54]">Daily Active Logins (Cross-Tenant)</h2>
          <div className="rounded-[22px] bg-[#FAF7FE] p-4 clay-inset">
            <svg viewBox="0 0 360 120" className="w-full h-36">
              <defs>
                <linearGradient id="saasAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8F76E6" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#8F76E6" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#saasAreaGrad)"
                points="16,115 16,95 72,82 128,74 184,58 240,42 296,35 344,20 344,115"
              />
              <polyline
                fill="none"
                stroke="#7F5CEB"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="16,95 72,82 128,74 184,58 240,42 296,35 344,20"
              />
              <polyline
                fill="none"
                stroke="#F27970"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="6 5"
                points="16,105 72,96 128,90 184,78 240,66 296,55 344,44"
              />
            </svg>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-extrabold">
            <span className="text-[#7F5CEB]">● Parent App Opens (94% weekly active)</span>
            <span className="text-[#E0645C]">--- Teacher App Daily Syncs</span>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-5 sm:p-6 clay-card border border-white space-y-3.5">
          <h2 className="text-base font-extrabold text-[#2D1F54]">Feature Adoption Across Schools</h2>
          {adoptionBars.map((f) => (
            <div key={f.name} className="space-y-1.5">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-[#2D1F54]">{f.name}</span>
                <span className={f.text}>{f.pct}%</span>
              </div>
              <div className="h-3 rounded-full bg-[#F5F1FC] clay-inset overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${f.gradient} shadow-xs`}
                  style={{ width: `${f.pct}%` }}
                />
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
      {/* Lavender 3D Clay Hero Header */}
      <div className="rounded-[28px] bg-gradient-to-r from-[#DFD1FA] via-[#EAE0FC] to-[#E3D8FA] p-5 sm:p-6 clay-card border border-white flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl clay-icon-purple flex items-center justify-center shrink-0">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54] tracking-tight">Global SaaS Settings & Entitlements</h1>
          <p className="text-xs font-semibold text-[#5F4F83] mt-0.5">
            Toggle plan features live — changes reflect immediately in every tenant’s Admin permissions
          </p>
        </div>
      </div>

      {/* Feature Toggle Matrix Card */}
      <div className="rounded-[28px] bg-white clay-card border border-white overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#F6F0FF] to-[#F2ECFE] border-b border-[#EFE8FA] flex items-center gap-2.5 font-extrabold text-base text-[#2D1F54]">
          <div className="w-8 h-8 rounded-xl clay-icon-peach flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </div>
          Feature Toggle Matrix per Subscription Tier
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[11px] uppercase font-extrabold">
                <th className="py-3.5 px-5">Platform Capability</th>
                <th className="py-3.5 px-4 text-center">Basic</th>
                <th className="py-3.5 px-4 text-center">Standard</th>
                <th className="py-3.5 px-4 text-center">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1ECFA]">
              {Object.entries(featureLabels).map(([key, label]) => (
                <tr key={key} className="hover:bg-[#FAF7FE] transition-colors">
                  <td className="py-3.5 px-5 font-extrabold text-[#2D1F54]">{label}</td>
                  {(['Basic', 'Standard', 'Premium'] as const).map((tier) => (
                    <td key={tier} className="py-3.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={featureMatrix[tier][key]}
                        onChange={() => togglePlanFeature(tier, key)}
                        className="accent-[#7F5CEB] w-4 h-4 cursor-pointer rounded"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Global Default WhatsApp Template Library */}
      <div className="rounded-[28px] bg-white p-5 sm:p-6 clay-card border border-white space-y-3.5">
        <div className="flex items-center gap-2.5 font-extrabold text-base text-[#2D1F54]">
          <div className="w-8 h-8 rounded-xl clay-icon-sky flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          Global Default WhatsApp Template Library (EN & தமிழ்)
        </div>
        <p className="text-xs font-semibold text-[#6D5D93]">
          Cloned automatically into each new school’s tenant space during onboarding.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {whatsappTemplates.slice(0, 4).map((t, idx) => {
            const tint =
              idx % 4 === 0
                ? 'from-[#F8F4FF] to-[#F1E8FE]'
                : idx % 4 === 1
                ? 'from-[#FFF6F3] to-[#FDEBE6]'
                : idx % 4 === 2
                ? 'from-[#FFFDF2] to-[#FDF5DC]'
                : 'from-[#F3F8FF] to-[#E8F1FE]';
            return (
              <div
                key={t.id}
                className={`p-4 rounded-[22px] bg-gradient-to-b ${tint} border border-white shadow-xs space-y-1.5 text-xs`}
              >
                <div className="font-extrabold text-[#2D1F54]">{t.name}</div>
                <div className="text-[11px] font-medium text-[#5F4F83] leading-relaxed">{t.bodyEn}</div>
                <div className="text-[11px] font-bold text-[#2B7A4B] leading-relaxed">{t.bodyTa}</div>
              </div>
            );
          })}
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
    <div className="admin-clay-scope flex h-full bg-[#FAF6F4] overflow-hidden">
      {/* Plush Lavender 3D Clay Sidebar (Matches Reference Image Left Sidebar) */}
      <aside
        className="w-64 m-3 mr-0 rounded-[30px] bg-gradient-to-b from-[#9F8AED] via-[#8F76E6] to-[#8065DF] text-white flex-col shrink-0 hidden md:flex border border-white/35"
        style={{
          boxShadow:
            '0 18px 36px -8px rgba(103, 76, 198, 0.38), inset 0 2px 4px rgba(255, 255, 255, 0.45), inset 0 -4px 10px rgba(72, 48, 156, 0.28)',
        }}
      >
        {/* Top Profile Avatar + Platform Owner Greeting */}
        <div className="px-4 pt-5 pb-4 border-b border-white/20 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-white/95 p-1 border-2 border-white shadow-md overflow-hidden flex items-end justify-center mb-2">
            <img src="/teacher-login-hero.png" alt="Platform Owner" className="w-14 h-14 object-contain" />
          </div>
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/80">
            Platform Owner
          </div>
          <div className="font-extrabold text-sm text-white tracking-tight mt-0.5">
            Montessori SaaS
          </div>
        </div>

        {/* Navigation Pills */}
        <nav className="flex-1 p-3.5 space-y-1.5 overflow-y-auto">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = superAdminScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSuperAdminScreen(item.id)}
                className={`w-full px-3.5 py-2.5 rounded-full text-xs font-extrabold flex items-center gap-2.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#5B3FD1] clay-card'
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Blush-Peach 3D Clay Session Card */}
        <div className="p-3 border-t border-white/15">
          <div className="rounded-[22px] bg-gradient-to-b from-[#FFE3E1] to-[#FAC9CB] p-3 text-center space-y-2 border border-white/70 shadow-md">
            <div className="text-[11px] font-extrabold text-[#5E2836]">SaaS Console Session</div>
            <button
              onClick={() => {
                setSuperAdminLoggedIn(false);
                setSuperAdminScreen('login');
              }}
              className="w-full py-2 px-3 rounded-full clay-icon-peach text-white text-[11px] font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out (Test 2FA)
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Navigation Strip */}
        <div className="md:hidden bg-gradient-to-r from-[#9F8AED] to-[#8065DF] text-white px-3 py-2.5 flex items-center gap-1.5 overflow-x-auto shadow-sm">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => setSuperAdminScreen(item.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 transition-all ${
                superAdminScreen === item.id
                  ? 'bg-white text-[#5B3FD1] shadow-xs'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setSuperAdminLoggedIn(false);
              setSuperAdminScreen('login');
            }}
            className="ml-auto px-3 py-1.5 rounded-full clay-icon-peach text-white text-xs font-extrabold shrink-0 flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-7">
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
