<div align="center">

# 🌱 Thulir Montessori — School Management System (UI/UX Prototype)

**Mobile-First · Multi-Tenant SaaS Ready · Bilingual (English & தமிழ்) · 54 Interactive Screens**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=2C241E)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Screens](https://img.shields.io/badge/Interactive_Screens-54-C86446?style=for-the-badge)](#complete-54-screen-coverage)
[![Languages](https://img.shields.io/badge/i18n-English_%2B_தமிழ்-4A7C59?style=for-the-badge)](#bilingual-first-class-language-engine)

*An end-to-end interactive frontend implementation of a Montessori School Management System — spanning **Parent Mobile App**, **Teacher Companion App**, **Admin / Principal Web Dashboard** (with Accountant sub-role), and **Super Admin SaaS Control Panel**, all connected via a shared real-time state store.*

[Explore Screenshots](#-visual-showcase) · [Architecture](#-system-architecture) · [Live Sync Demo](#-try-live-cross-app-sync-in-30-seconds) · [Quick Start](#-quick-start)

</div>

---

## 🎯 Product & UX Highlights

Designed from a comprehensive real-world Montessori requirement specification, this application intentionally avoids cold, dense corporate ERP grids in favor of a **warm, tactile Montessori visual language** (natural linen, terracotta, botanical sage, and golden ochre):

- **Mobile-First & ≤ 3-Tap Core Flows:** Parent and Teacher apps are engineered for one-handed phone use with thumb-reachable bottom navigation and `44×44px+` WCAG-friendly tap targets. Marking attendance, advancing Montessori mastery chips, paying fees via UPI, or viewing a notice takes **at most 3 taps from Home**.
- **Real-Time Cross-App Synchronization:** All four surfaces share one reactive multi-tenant state layer (`AppContext`). Updating a child's Montessori activity in the **Teacher App** immediately updates the **Parent App**; paying a fee via UPI in the **Parent App** reconciles live in the **Admin Ledger**; simulating an RFID card tap in **Admin** updates **Teacher** and **Parent** attendance instantly.
- **First-Class Bilingual Support (`English` & `தமிழ்`):** Native language packs switch UI copy, Montessori area labels, daily notes, and WhatsApp templates instantaneously without layout overflow.
- **Pedagogy-True Montessori Tracking:** Tracks authentic Montessori progression (**`Introduced → Practicing → Mastered`**) across all 7 development areas alongside Work Cycle sessions, Observations, Milestones, and Individual Learning Plans (ILP) — no numeric marks or grades.
- **Multi-Tenant SaaS Architecture Ready:** Every domain record carries a `tenantId`, backed by a dedicated **Super Admin Control Panel** for onboarding schools, managing subscription tiers, and toggling feature entitlements per plan.

---

## 📸 Visual Showcase

### 1. Parent Mobile App — Home / Today (`English`)
*One-glance daily snapshot with multi-child switching (Aarav & Meera), live RFID attendance times, icon-based meal/nap summary, notice ticker, plain-language AI progress insight, and 2-tap quick actions.*

![Parent App Home Screen](docs/screenshots/01-parent-app-home.png)

---

### 2. Bilingual Engine — Parent Learning Progress (`தமிழ்`)
*Instant Tamil language switching (`வளர்ச்சி`, `அறிமுகம்`, `பயிற்சி`, `தேர்ச்சி`) with dot-based Montessori mastery tracking and read-only Individual Learning Plan (ILP) goals.*

![Parent App Learning Progress in Tamil](docs/screenshots/02-parent-app-tamil-progress.png)

---

### 3. Teacher Companion App — 1-Tap Montessori Tracker
*Built for educators standing in a classroom: single-tap chips cycle `Introduced → Practicing → Mastered` with automatic date stamping, instant parent sync, and a floating `+` observation trigger.*

![Teacher App Montessori Tracker](docs/screenshots/03-teacher-app-montessori-tracker.png)

---

### 4. Admin / Principal Web Dashboard — Morning Briefing
*Desktop-first, tablet-responsive executive cockpit with live RFID Student/Staff attendance KPIs, Fee Collection, Admissions pipeline, Revenue/Expense/Profit snapshot, live RFID simulator, and **Principal vs. Accountant** role switching.*

![Admin Principal Morning Briefing Dashboard](docs/screenshots/04-admin-principal-dashboard.png)

---

### 5. MIS & Finance Cockpit — AI-Assisted Projections
*Monthly / Quarterly / Annual Profit & Loss views paired with lightweight, plain-language AI-assisted 6-month forecasts for Student Growth, Revenue, and Operating Expenses.*

![Admin MIS and Finance AI Forecast](docs/screenshots/05-admin-mis-ai-forecast.png)

---

### 6. Super Admin — Multi-Tenant SaaS Control Panel
*Isolated platform-owner interface (2FA login) for onboarding schools, suspending/reactivating tenants, managing Basic/Standard/Premium subscriptions, and controlling per-plan feature flags.*

![Super Admin SaaS Control Panel](docs/screenshots/06-super-admin-saas-panel.png)

---

## 🏗 System Architecture

All four front-end surfaces operate over a unified, multi-tenant (`tenantId`-scoped) state and event-sync architecture:

```mermaid
flowchart TB
    subgraph Surfaces["4 Dedicated Front-End Surfaces"]
        P["📱 Parent Mobile App\n(13 Screens · EN / தமிழ்)"]
        T["🎓 Teacher Mobile App\n(15 Screens · EN / தமிழ்)"]
        A["💻 Admin / Principal Web\n(21 Screens · Principal + Accountant)"]
        S["🏢 Super Admin SaaS Panel\n(5 Screens · Platform Owner)"]
    end

    subgraph Core["Shared Multi-Tenant Engine (tenantId isolated)"]
        Store["⚡ Real-Time Sync Store\n(React Context + Typed Domain Models)"]
        RFID["📡 Smart Card / RFID\nAttendance & Auto-Absent Job"]
        WA["💬 WhatsApp Automation\nRules Engine & Emergency Override"]
        I18N["🌐 First-Class Language Packs\n(English + Tamil)"]
    end

    P <--> Store
    T <--> Store
    A <--> Store
    S -->|"Plan Entitlements & Tenants"| Store
    RFID --> Store
    Store --> WA
    I18N --> P
    I18N --> T
    I18N --> WA
```

---

## ⚡ Try Live Cross-App Sync in 30 Seconds

Once running locally, try these three end-to-end flows directly in the browser:

1. **Teacher → Parent Instant Progress Sync:**
   Open **Teacher App → Montessori Tracker** → tap any status chip (`Introduced` / `Practicing`) → switch to **Parent App → Progress** to see the mastery count and badge updated instantaneously.
2. **Parent → Admin UPI Fee Reconciliation:**
   Open **Parent App → Fees** → tap **Pay Now via UPI** → confirm via GPay/PhonePe intent → switch to **Admin Web → Fee Collection & Ledger** to verify the live receipt and zeroed balance.
3. **Admin RFID Gate Simulation → Teacher & Parent Sync:**
   Open **Admin Web → Morning Briefing** → click **Simulate RFID Tap (Kabir)** → switch to **Teacher App → Classroom Attendance** to see Kabir marked Present via RFID in real time.

Use the **"All 54 Screens"** drawer in the top navigation bar to jump straight to any screen (including OTP Login, RFID Punch-In, Admin Login, and Super Admin 2FA).

---

## 🗺 Complete 54-Screen Coverage

<details>
<summary><strong>Click to expand all 54 implemented screens across the 4 surfaces</strong></summary>

| Surface | Screens Implemented |
| :--- | :--- |
| **📱 Parent App (13)** | 1. Login / OTP Verification (with EN/தமிழ் toggle) · 2. Home / Today (Multi-child switcher) · 3. Attendance Calendar · 4. Daily Activity Report · 5. Learning Progress (7 Montessori Areas + ILP) · 6. Child Portfolio (Milestones + Observations) · 7. Fee Status & UPI Payment + Receipts · 8. Gallery (Swipe Viewer, Likes, Child Filter) · 9. Notices & Circulars · 10. Events Calendar & RSVP · 11. Parent Conference Records · 12. Referral Program · 13. Profile & Settings (Admin-verified edit requests) |
| **🎓 Teacher App (15)** | 1. Login / RFID Smart Card Punch-In · 2. Home Dashboard · 3. Classroom Attendance (RFID + Auto-Absent) · 4. My Attendance, Breaks & Leave · 5. Daily Activity Entry (1-tap meals + Voice-to-Text) · 6. Montessori Tracker Entry · 7. Observation Journal · 8. Work Cycle Tracker · 9. Individual Learning Plan (ILP) · 10. Milestone Tracker · 11. Parent Conference Log · 12. Weekly / Monthly Planner · 13. Gallery Upload · 14. Class Broadcast (WhatsApp) · 15. My Profile (Certifications & Reviews) |
| **💻 Admin / Principal Web (21)** | 1. Role-Based Login (Principal / Accountant auto-detect) · 2. Morning Briefing Dashboard · 3. 6-Step Admission Wizard & Pipeline · 4. Student Master List & Digital Profile · 5. Staff Master List & HR Profile · 6. Staff Leave Approval Queue · 7. Performance Reviews · 8. Attendance Reports Hub (Student & Staff) · 9. Fee Structure Setup · 10. Fee Collection & Cash/UPI Ledger · 11. Fee Reports (Due / Paid / Defaulter + Bulk WhatsApp) · 12. Payroll Dashboard & Salary Slips · 13. Inventory, Vendors & Purchase Orders · 14. Event Management & Live RSVPs · 15. MIS & Finance AI Forecast Cockpit · 16. Gallery Moderation · 17. Notices & Circulars Manager · 18. WhatsApp Automation Console & Emergency Override · 19. Academic Planning Overview · 20. Sales & Marketing Hub · 21. Settings, RFID & Roles Permissions Matrix |
| **🏢 Super Admin SaaS (5)** | 1. Isolated 2FA Login · 2. Tenant (School) Management & Onboarding Wizard · 3. Subscription & Billing Plans · 4. Platform Usage Analytics · 5. Global Settings & Plan Feature Toggle Matrix |

</details>

---

## 📁 Project Structure

```text
├── docs/screenshots/                 # High-resolution UI captures across all 4 surfaces
├── src/
│   ├── components/shared/
│   │   └── Visuals.tsx               # Brand mark, Montessori badges & bespoke SVG artwork
│   ├── i18n/
│   │   └── translations.ts           # First-class English & Tamil (தமிழ்) language packs
│   ├── store/
│   │   ├── seedData.ts               # Realistic multi-tenant Montessori dataset
│   │   └── AppContext.tsx            # Reactive cross-app state & event sync engine
│   ├── surfaces/
│   │   ├── parent/                   # 13 mobile-first Parent App screens
│   │   ├── teacher/                  # 15 mobile-first Teacher Companion screens
│   │   ├── admin/                    # 21 desktop/tablet Admin & Accountant screens
│   │   └── superadmin/               # 5 multi-tenant SaaS Control Panel screens
│   ├── types.ts                      # Strict TypeScript domain models (tenantId-scoped)
│   ├── App.tsx                       # 4-surface shell, phone frame & 54-screen navigator
│   └── index.css                     # Montessori design tokens & Tailwind v4 config
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `v18+` (tested on `v24.12.0`)
- **npm** `v9+`

### Installation & Local Development
```bash
# 1. Clone the repository
git clone https://github.com/Vedhasri28/School-Management-UI.git
cd School-Management-UI

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production Build & Type Check
```bash
npm run build
```

---

## ✅ Scope Discipline (Launch v1 Compliance)

Built strictly in alignment with the product specification's Launch v1 boundaries:
- **In Scope:** RFID/Smart Card attendance, Montessori 3-state progression (`Introduced / Practicing / Mastered`), UPI + Cash fee reconciliation, WhatsApp automation rules, lightweight plain-language AI insights & MIS trend projections, English + Tamil packs, and multi-tenant SaaS controls.
- **Intentionally Excluded (v2 Backlog):** Vaccination records, Transport/GPS modules, numeric grading/talent scoring, Library management, PF/ESI/TDS statutory payroll, Razorpay gateway, SMS/Email/In-App chat, conversational AI chatbots, and Hindi pack.

---

<div align="center">
  <sub>Crafted with care for Montessori educators, parents, and school leaders · Built with React, TypeScript & Tailwind CSS</sub>
</div>
