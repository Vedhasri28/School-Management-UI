<div align="center">

# 🌱 Thulir Montessori — School Management System (UI/UX Prototype)

**3D Soft Pastel Claymorphism · Mobile-First · Multi-Tenant SaaS Ready · Bilingual (English & தமிழ்) · 54 Interactive Screens**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=2C241E)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Design](https://img.shields.io/badge/UI-3D_Pastel_Claymorphism-8F76E6?style=for-the-badge)](#-design-system--3d-claymorphism-ui)
[![Screens](https://img.shields.io/badge/Interactive_Screens-54-F16D58?style=for-the-badge)](#complete-54-screen-coverage)
[![Languages](https://img.shields.io/badge/i18n-English_%2B_தமிழ்-4A7C59?style=for-the-badge)](#-product--ux-highlights)

*An end-to-end interactive frontend implementation of a Montessori School Management System — spanning **Parent Mobile App**, **Teacher Companion App**, **Admin / Principal Web Dashboard** (with Accountant sub-role), and **Super Admin SaaS Control Panel**, all styled in a cohesive **3D Soft Pastel Claymorphism** visual system and connected via a shared real-time state store.*

[Visual Showcase](#-visual-showcase) · [Design System](#-design-system--3d-claymorphism-ui) · [Architecture](#-system-architecture) · [Live Sync Demo](#-try-live-cross-app-sync-in-30-seconds) · [Quick Start](#-quick-start)

</div>

---

## 🎯 Product & UX Highlights

Designed from a real-world Montessori requirement specification, the interface replaces cold, dense corporate ERP grids with a **playful, tactile 3D Soft Pastel Claymorphism visual language** tailored for parents, Montessori guides, and school leaders:

- **Unified 3D Soft Pastel Claymorphism Across All 4 Surfaces:** Elevated puffy white cards (`.clay-card`), recessed pill inputs (`.clay-inset`), glossy 3D semantic icon tiles (**Lavender, Peach, Butter, and Sky**), plush lavender gradient sidebars on desktop portals, and cobalt-blue 3D illustrated authentication cards across Parent, Teacher, Admin, and Super Admin.
- **Custom 3D Character Artwork & Avatars:** Bespoke 3D illustrations bring warmth to onboarding and daily views — including the Parent OTP hero (`login-hero.png`), Montessori Educator/Principal artwork (`teacher-login-hero.png`), personalized child avatars (`avatar-aarav.png`, `avatar-meera.png`), and inline 3D potted sprout accents.
- **Mobile-First & ≤ 3-Tap Core Flows:** Parent and Teacher apps render edge-to-edge (`100dvh`) on mobile viewports and inside an interactive phone frame on desktop (with a one-click **Expand / Phone Frame** toggle), complete with thumb-reachable clay bottom navigation, `44×44px+` WCAG-friendly tap targets, and a floating coral `+` quick-observation button in the Teacher app.
- **Real-Time Cross-App Synchronization:** All four surfaces share one reactive multi-tenant state engine (`AppContext`) with live sync toast notifications. Updating a Montessori mastery chip in the **Teacher App** updates the **Parent App** immediately; paying a fee via UPI in **Parent** reconciles live in the **Admin Ledger**; simulating an RFID card tap in **Admin** updates **Teacher** and **Parent** attendance instantly.
- **First-Class Bilingual Support (`English` & `தமிழ்`):** Native language packs (`Plus Jakarta Sans` + `Noto Sans Tamil`) switch UI copy, Montessori area labels, daily notes, and WhatsApp templates instantaneously without layout overflow.
- **Pedagogy-True Montessori Tracking:** Tracks authentic 3-state progression (**`Introduced → Practicing → Mastered`**) across all 7 Montessori areas alongside Work Cycle sessions, Observations, Milestones, and Individual Learning Plans (ILP) — no numeric marks or grades.
- **Multi-Tenant SaaS Architecture Ready:** Every domain record carries a `tenantId`, backed by **Principal vs. Accountant** role auto-detection/switching in Admin Web and an isolated **Super Admin 2FA Control Panel** for onboarding schools, managing subscription tiers, and toggling feature entitlements per plan.

---

## 🎨 Design System — 3D Claymorphism UI

Defined in [`src/index.css`](src/index.css), the current UI pairs warm linen shell chrome with soft pastel clay interiors:

| Visual Layer | Styling & Tokens |
| :--- | :--- |
| **App Canvas & Cards** | Soft blush-cream workspace (`#FAF6F4`) with puffy white clay cards (`.clay-card`, `24px–30px` radii, layered lavender drop shadows + inner top specular highlight) and recessed inputs (`.clay-inset`). |
| **Semantic 3D Icon Tiles** | Glossy clay icon badges: `.clay-icon-purple` (Lavender `#A98FF8 → #7F5CEB`), `.clay-icon-peach` (Coral Peach `#FF9D8A → #F16D58`), `.clay-icon-butter` (Warm Butter `#FFD36B → #F0A929`), and `.clay-icon-sky` (Soft Sky `#7DC2FA → #4695E6`). |
| **Desktop Portal Sidebars** | Plush lavender 3D rounded sidebars (`#9F8AED → #8065DF`) with pill active states, Principal/Accountant role toggle, and a blush-peach session sign-out card (`.admin-clay-scope`). |
| **3D Auth Experiences** | Cobalt-blue pill CTAs (`#3B82F6 → #1D4ED8`), ambient 3D clay clouds, and peeking 3D character illustrations across Parent OTP Login, Teacher RFID/PIN Login, Admin Role Login, and Super Admin 2FA Login. |
| **Typography** | `Plus Jakarta Sans` (bold geometric headings & UI), `Noto Sans Tamil` (crisp Tamil rendering), and `Fraunces` (shell companion accent). |

---

## 📸 Visual Showcase

### 📱 Parent Mobile App (13 Screens)

#### 1. 3D Illustrated OTP Login (`English` & `தமிழ்`)
*Passwordless mobile OTP onboarding with peeking 3D Montessori kids artwork, tactile pill inputs, instant language toggle, and auto-read OTP verification.*

![Parent App 3D Login Screen](docs/screenshots/00-parent-login-3d.png)

#### 2. Home / Today — Multi-Child Daily Snapshot
*Plush lavender child greeting card with 3D avatars (`Aarav` & `Meera`), live RFID check-in/out times, pastel meal & nap summary tiles, notice ticker, and 2-tap quick actions.*

![Parent App Home Screen](docs/screenshots/01-parent-app-home.png)

#### 3. Bilingual Engine — Learning Progress (`தமிழ்`)
*Instant Tamil language switching (`வளர்ச்சி`, `அறிமுகம்`, `பயிற்சி`, `தேர்ச்சி`) with dot-based Montessori mastery tracking and read-only Individual Learning Plan (ILP) goals.*

![Parent App Learning Progress in Tamil](docs/screenshots/02-parent-app-tamil-progress.png)

#### 4. Fee Status & 2-Tap UPI Payment
*Gradient lavender balance card with 3D coral **Pay Now via UPI** button, itemized fee breakup, and downloadable UPI / Cash receipts that reconcile live with Admin Web.*

![Parent App Fees & UPI Payment](docs/screenshots/02j-parent-fees-clay.png)

<details>
<summary><strong>View more Parent App 3D Claymorphism screens (Portfolio, Gallery & More Hub)</strong></summary>

| Child Portfolio (Milestones & Observations) | Classroom Gallery | More Menu Hub |
| :---: | :---: | :---: |
| ![Parent Portfolio](docs/screenshots/02e-parent-portfolio-clay.png) | ![Parent Gallery](docs/screenshots/02k-parent-gallery-clay.png) | ![Parent More Hub](docs/screenshots/02b-parent-more-clay.png) |

</details>

---

### 🎓 Teacher Companion App (15 Screens)

#### 5. Teacher Home Dashboard
*Punched-in RFID status bar, pastel lavender attendance hero with 3D educator artwork, 2×2 semantic clay quick actions (Attendance, Observation, Daily Report, Gallery), direct Montessori Tracker strip, and floating coral `+` observation trigger.*

![Teacher App Home Dashboard](docs/screenshots/03a-teacher-home-clay.png)

#### 6. 1-Tap Montessori Tracker
*Built for educators standing in a classroom: single-tap chips cycle `Introduced → Practicing → Mastered` with automatic date stamping and instant live sync to the Parent App.*

![Teacher App Montessori Tracker](docs/screenshots/03-teacher-app-montessori-tracker.png)

---

### 💻 Admin / Principal Web Dashboard (21 Screens)

#### 7. Role-Based 3D Login (Principal & Accountant Auto-Detect)
*3D claymorphic cobalt-blue login portal with ambient floating clouds and one-click Principal (`principal@thulirmontessori.in`) vs. Accountant (`accounts@thulirmontessori.in`) role auto-detection.*

![Admin Role-Based 3D Login](docs/screenshots/04a-admin-login-3d.png)

#### 8. Principal Morning Briefing Dashboard
*Plush lavender 3D sidebar with Principal/Accountant role switcher, campus greeting banner, 4 pastel KPI tiles (Live RFID Student/Staff Attendance, Fee Collection, Admissions), Revenue/Expense/Profit snapshot, live RFID simulator, and Needs Review queue.*

![Admin Principal Morning Briefing Dashboard](docs/screenshots/04-admin-principal-dashboard.png)

#### 9. MIS & Finance Cockpit — AI-Assisted 6-Month Forecasts
*Monthly / Quarterly / Annual P&L clay cards paired with lightweight, plain-language AI-assisted 6-month projections for Student Growth, Revenue, and Operating Expenses.*

![Admin MIS and Finance AI Forecast](docs/screenshots/05-admin-mis-ai-forecast.png)

---

### 🏢 Super Admin — Multi-Tenant SaaS Control Panel (5 Screens)

#### 10. Tenant (School) Management
*Isolated platform-owner control panel (behind 2FA login) with plush lavender navigation for onboarding new schools, suspending/reactivating tenants, and managing Basic/Standard/Premium subscriptions.*

![Super Admin SaaS Control Panel](docs/screenshots/06-super-admin-saas-panel.png)

#### 11. Platform Usage Analytics
*Cross-tenant SaaS health cockpit tracking Active Schools, Total Students, Educators & Staff, Active MRR, Daily Active Logins, and feature adoption progress bars.*

![Super Admin Platform Usage Analytics](docs/screenshots/06b-super-admin-analytics-clay.png)

---

## 🏗 System Architecture

All four front-end surfaces operate over a unified, multi-tenant (`tenantId`-scoped) state and event-sync architecture:

```mermaid
flowchart TB
    subgraph Surfaces["4 Dedicated Front-End Surfaces (3D Claymorphism UI)"]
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

Once running locally, try these three end-to-end flows directly in the browser (also accessible via the companion **Live Cross-App Prototype** sidebar next to the phone frame):

1. **Teacher → Parent Instant Progress Sync:**
   Open **Teacher App → Montessori Tracker** → tap any status chip (`Introduced` / `Practicing`) → switch to **Parent App → Progress** to see the mastery count and badge updated instantaneously.
2. **Parent → Admin UPI Fee Reconciliation:**
   Open **Parent App → Fees** → tap **Pay Now via UPI** → confirm via GPay/PhonePe/BHIM UPI intent → switch to **Admin Web → Fee Collection & Ledger** to verify the live receipt and zeroed balance.
3. **Admin RFID Gate Simulation → Teacher & Parent Sync:**
   Open **Admin Web → Morning Briefing** → click **Simulate RFID Tap (Kabir)** → switch to **Teacher App → Classroom Attendance** to see Kabir marked Present via RFID in real time.

Use the **"All 54 Screens"** drawer in the top navigation bar to jump directly to any screen (including Parent OTP Login, Teacher RFID Punch-In, Admin Login, and Super Admin 2FA), or click **Expand** to toggle between Phone Frame and Full-Width preview.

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
├── docs/screenshots/                 # High-resolution 3D Claymorphism UI captures across all 4 surfaces
├── public/                           # Custom 3D character artwork & child avatars
│   ├── login-hero.png                # 3D Montessori children hero (Parent OTP Login)
│   ├── teacher-login-hero.png        # 3D educator artwork (Teacher, Admin & Super Admin portals)
│   ├── avatar-aarav.png              # 3D avatar for Aarav Karthik
│   └── avatar-meera.png              # 3D avatar for Meera Karthik
├── src/
│   ├── components/shared/
│   │   └── Visuals.tsx               # Brand mark, Montessori badges & bespoke SVG artwork
│   ├── i18n/
│   │   └── translations.ts           # First-class English & Tamil (தமிழ்) language packs
│   ├── store/
│   │   ├── seedData.ts               # Realistic multi-tenant Montessori dataset
│   │   └── AppContext.tsx            # Reactive cross-app state & event sync engine
│   ├── surfaces/
│   │   ├── parent/                   # 13 mobile-first 3D clay Parent App screens
│   │   ├── teacher/                  # 15 mobile-first 3D clay Teacher Companion screens
│   │   ├── admin/                    # 21 desktop/tablet Admin & Accountant screens
│   │   └── superadmin/               # 5 multi-tenant SaaS Control Panel screens
│   ├── types.ts                      # Strict TypeScript domain models (tenantId-scoped)
│   ├── App.tsx                       # 4-surface shell, phone frame, Expand toggle & 54-screen drawer
│   └── index.css                     # 3D Claymorphism utilities, admin-clay-scope & Tailwind v4 config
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

> **Windows PowerShell note:** If PowerShell blocks `npm` due to execution policies, either run `npm.cmd run dev` or enable local scripts for your user once with `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.

### Production Build & Preview
```bash
# Type-check and build for production
npm run build

# Preview the production bundle locally
npm run preview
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
