import React, { createContext, useContext, useState } from 'react';
import {
  AdminRole,
  AdmissionLead,
  Conference,
  FeeItem,
  FeeStructureRow,
  GalleryAlbum,
  InventoryItem,
  Language,
  LeaveRequest,
  MasteryStatus,
  MealStatus,
  Milestone,
  MontessoriActivity,
  MontessoriArea,
  Notice,
  NoticeCategory,
  Observation,
  ProfileChangeRequest,
  PurchaseOrder,
  Referral,
  RsvpChoice,
  SchoolEvent,
  SocialPost,
  StaffMember,
  Student,
  Surface,
  TenantSchool,
  Vendor,
  WeeklyPlan,
  WhatsAppTemplate,
  WorkCycleEntry,
} from '../types';
import {
  INITIAL_ACTIVITIES,
  INITIAL_ADMISSIONS,
  INITIAL_ALBUMS,
  INITIAL_CONFERENCES,
  INITIAL_EVENTS,
  INITIAL_FEES,
  INITIAL_FEE_STRUCTURES,
  INITIAL_INVENTORY,
  INITIAL_LEAVES,
  INITIAL_MILESTONES,
  INITIAL_NOTICES,
  INITIAL_OBSERVATIONS,
  INITIAL_PLANS,
  INITIAL_POS,
  INITIAL_REFERRALS,
  INITIAL_SOCIAL_POSTS,
  INITIAL_STAFF,
  INITIAL_STUDENTS,
  INITIAL_TENANTS,
  INITIAL_VENDORS,
  INITIAL_WHATSAPP_TEMPLATES,
  INITIAL_WORK_CYCLES,
  TENANT_ID,
} from './seedData';

export interface SyncToast {
  id: string;
  message: string;
  targetSurface?: string;
}

interface AppContextValue {
  surface: Surface;
  setSurface: (s: Surface) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  adminRole: AdminRole;
  setAdminRole: (r: AdminRole) => void;
  // Navigation overrides (for direct screen jumping from Spec Map)
  parentScreen: string;
  setParentScreen: (s: string) => void;
  teacherScreen: string;
  setTeacherScreen: (s: string) => void;
  adminScreen: string;
  setAdminScreen: (s: string) => void;
  superAdminScreen: string;
  setSuperAdminScreen: (s: string) => void;
  // Auth states
  parentLoggedIn: boolean;
  setParentLoggedIn: (v: boolean) => void;
  teacherLoggedIn: boolean;
  setTeacherLoggedIn: (v: boolean) => void;
  adminLoggedIn: boolean;
  setAdminLoggedIn: (v: boolean) => void;
  superAdminLoggedIn: boolean;
  setSuperAdminLoggedIn: (v: boolean) => void;
  // Active selections
  activeChildId: string;
  setActiveChildId: (id: string) => void;
  activeTeacherId: string;
  // Live Sync Toasts
  syncLogs: SyncToast[];
  pushSyncToast: (message: string, targetSurface?: string) => void;
  // Shared Multi-Tenant Data
  students: Student[];
  activities: MontessoriActivity[];
  observations: Observation[];
  milestones: Milestone[];
  workCycles: WorkCycleEntry[];
  fees: FeeItem[];
  feeStructures: FeeStructureRow[];
  albums: GalleryAlbum[];
  galleryRequireApproval: boolean;
  setGalleryRequireApproval: (v: boolean) => void;
  notices: Notice[];
  events: SchoolEvent[];
  conferences: Conference[];
  referrals: Referral[];
  staff: StaffMember[];
  leaves: LeaveRequest[];
  plans: WeeklyPlan[];
  admissions: AdmissionLead[];
  inventory: InventoryItem[];
  vendors: Vendor[];
  purchaseOrders: PurchaseOrder[];
  whatsappTemplates: WhatsAppTemplate[];
  socialPosts: SocialPost[];
  tenants: TenantSchool[];
  profileChangeRequests: ProfileChangeRequest[];
  rfidCutoffTime: string;
  setRfidCutoffTime: (t: string) => void;
  schoolBranding: { name: string; address: string; phone: string; accent: string };
  setSchoolBranding: React.Dispatch<React.SetStateAction<{ name: string; address: string; phone: string; accent: string }>>;
  featureMatrix: Record<'Basic' | 'Standard' | 'Premium', Record<string, boolean>>;
  togglePlanFeature: (plan: 'Basic' | 'Standard' | 'Premium', featureKey: string) => void;
  // Cross-App Interactive Actions
  cycleMontessoriActivity: (activityId: string) => void;
  updateStudentAttendance: (studentId: string, status: 'Present' | 'Absent', source?: 'RFID' | 'Manual') => void;
  markAllClassPresent: (className: string) => void;
  runAutoAbsentJob: () => void;
  updateDailyReport: (studentId: string, meal: MealStatus, note?: string) => void;
  applyNoteToClass: (className: string, note: string) => void;
  addObservation: (obs: Omit<Observation, 'id' | 'tenantId' | 'date' | 'time'>) => void;
  addMilestone: (ms: Omit<Milestone, 'id' | 'tenantId' | 'date'>) => void;
  addWorkCycle: (wc: Omit<WorkCycleEntry, 'id' | 'tenantId'>) => void;
  toggleWorkCycleComplete: (id: string) => void;
  addIlpGoal: (studentId: string, bucket: 'strengths' | 'supportAreas' | 'focusGoals', text: string) => void;
  updateIlpReviewDate: (studentId: string, reviewDate: string) => void;
  payFeesUpi: (feeIds: string[]) => string;
  recordCashFee: (studentId: string, head: FeeItem['head'], amount: number) => void;
  togglePhotoLike: (albumId: string, photoId: string) => void;
  uploadGalleryPhoto: (title: string, className: string, caption: string, taggedStudentIds: string[], theme: GalleryAlbum['photos'][0]['theme']) => void;
  moderateAlbum: (albumId: string, decision: 'Approved' | 'Rejected') => void;
  markNoticeRead: (noticeId: string) => void;
  sendNotice: (title: string, body: string, category: NoticeCategory, audience: string) => void;
  updateEventRsvp: (eventId: string, choice: RsvpChoice, guests: number) => void;
  createEvent: (evt: Omit<SchoolEvent, 'id' | 'tenantId' | 'parentRsvp' | 'parentGuests' | 'counts'>) => void;
  requestConference: (studentId: string, date: string, time: string, note: string) => void;
  completeConference: (confId: string, notes: string, actionItems: string[]) => void;
  scheduleConference: (studentId: string, date: string, time: string) => void;
  submitProfileChangeRequest: (studentId: string, section: 'Family & Guardian' | 'Medical & Allergies', details: string) => void;
  teacherPunchIn: (staffId: string) => string;
  toggleTeacherBreak: (staffId: string) => void;
  applyStaffLeave: (staffId: string, leaveType: LeaveRequest['leaveType'], fromDate: string, toDate: string, reason: string) => void;
  decideLeave: (leaveId: string, status: 'Approved' | 'Rejected', comment: string) => void;
  addStaffReview: (staffId: string, pedagogy: number, punctuality: number, parentComm: number, comments: string) => void;
  addStaffMember: (s: Omit<StaffMember, 'id' | 'tenantId' | 'initials' | 'avatarColor' | 'status' | 'lateMinutes' | 'workingHoursThisWeek' | 'onBreak' | 'leaveBalance' | 'qualifications' | 'reviews'>) => void;
  addStaffQualification: (staffId: string, title: string, institution: string, year: string, docName: string) => void;
  addStudentAdmission: (s: { name: string; className: string; dob: string; guardianName: string; parentPhone: string; allergies: string; rfidCardId: string }) => void;
  updateStudentProfile: (studentId: string, patch: Partial<Student>) => void;
  updateFeeStructure: (rowId: string, patch: Partial<FeeStructureRow>) => void;
  updatePlanSlot: (planId: string, day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri', activity: string, area: MontessoriArea, materials: string) => void;
  submitWeeklyPlan: (planId: string) => void;
  reviewWeeklyPlan: (planId: string, decision: 'Approved' | 'Changes Requested', comment: string) => void;
  adjustInventory: (itemId: string, delta: number) => void;
  addVendor: (name: string, category: string, contact: string, phone: string) => void;
  toggleWhatsAppTemplate: (id: string) => void;
  updateWhatsAppTemplate: (id: string, bodyEn: string, bodyTa: string, triggerRule: string) => void;
  addSocialPost: (platform: SocialPost['platform'], title: string, caption: string, scheduledDate: string) => void;
  markReferralPaid: (id: string) => void;
  addTenantSchool: (name: string, city: string, adminEmail: string, plan: TenantSchool['plan']) => void;
  toggleTenantStatus: (id: string) => void;
  changeTenantPlan: (id: string, plan: TenantSchool['plan']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STATUS_CYCLE: Record<MasteryStatus, MasteryStatus> = {
  Introduced: 'Practicing',
  Practicing: 'Mastered',
  Mastered: 'Introduced',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [surface, setSurface] = useState<Surface>('parent');
  const [language, setLanguage] = useState<Language>('en');
  const [adminRole, setAdminRole] = useState<AdminRole>('principal');

  const [parentScreen, setParentScreen] = useState<string>('login');
  const [teacherScreen, setTeacherScreen] = useState<string>('home');
  const [adminScreen, setAdminScreen] = useState<string>('dashboard');
  const [superAdminScreen, setSuperAdminScreen] = useState<string>('tenants');

  const [parentLoggedIn, setParentLoggedIn] = useState(false);
  const [teacherLoggedIn, setTeacherLoggedIn] = useState(true);
  const [adminLoggedIn, setAdminLoggedIn] = useState(true);
  const [superAdminLoggedIn, setSuperAdminLoggedIn] = useState(true);

  const [activeChildId, setActiveChildId] = useState('stu-1');
  const activeTeacherId = 'stf-1';

  const [syncLogs, setSyncLogs] = useState<SyncToast[]>([]);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [activities, setActivities] = useState<MontessoriActivity[]>(INITIAL_ACTIVITIES);
  const [observations, setObservations] = useState<Observation[]>(INITIAL_OBSERVATIONS);
  const [milestones, setMilestones] = useState<Milestone[]>(INITIAL_MILESTONES);
  const [workCycles, setWorkCycles] = useState<WorkCycleEntry[]>(INITIAL_WORK_CYCLES);
  const [fees, setFees] = useState<FeeItem[]>(INITIAL_FEES);
  const [feeStructures, setFeeStructures] = useState<FeeStructureRow[]>(INITIAL_FEE_STRUCTURES);
  const [albums, setAlbums] = useState<GalleryAlbum[]>(INITIAL_ALBUMS);
  const [galleryRequireApproval, setGalleryRequireApproval] = useState(false);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [events, setEvents] = useState<SchoolEvent[]>(INITIAL_EVENTS);
  const [conferences, setConferences] = useState<Conference[]>(INITIAL_CONFERENCES);
  const [referrals, setReferrals] = useState<Referral[]>(INITIAL_REFERRALS);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(INITIAL_LEAVES);
  const [plans, setPlans] = useState<WeeklyPlan[]>(INITIAL_PLANS);
  const [admissions, setAdmissions] = useState<AdmissionLead[]>(INITIAL_ADMISSIONS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [purchaseOrders] = useState<PurchaseOrder[]>(INITIAL_POS);
  const [whatsappTemplates, setWhatsappTemplates] = useState<WhatsAppTemplate[]>(INITIAL_WHATSAPP_TEMPLATES);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(INITIAL_SOCIAL_POSTS);
  const [tenants, setTenants] = useState<TenantSchool[]>(INITIAL_TENANTS);
  const [profileChangeRequests, setProfileChangeRequests] = useState<ProfileChangeRequest[]>([]);
  const [rfidCutoffTime, setRfidCutoffTime] = useState('09:30 AM');
  const [schoolBranding, setSchoolBranding] = useState({
    name: 'Thulir Montessori House of Children',
    address: '28, Banyan Courtyard, Adyar, Chennai 600020',
    phone: '+91 44 2441 8899',
    accent: '#C86446',
  });
  const [featureMatrix, setFeatureMatrix] = useState<Record<'Basic' | 'Standard' | 'Premium', Record<string, boolean>>>({
    Basic: {
      rfidAttendance: true,
      montessoriTracker: true,
      upiFees: true,
      gallery: false,
      whatsappAutomation: false,
      aiInsights: false,
      misForecasting: false,
      salesMarketing: false,
    },
    Standard: {
      rfidAttendance: true,
      montessoriTracker: true,
      upiFees: true,
      gallery: true,
      whatsappAutomation: true,
      aiInsights: true,
      misForecasting: false,
      salesMarketing: false,
    },
    Premium: {
      rfidAttendance: true,
      montessoriTracker: true,
      upiFees: true,
      gallery: true,
      whatsappAutomation: true,
      aiInsights: true,
      misForecasting: true,
      salesMarketing: true,
    },
  });

  const pushSyncToast = (message: string, targetSurface?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSyncLogs((prev) => [{ id, message, targetSurface }, ...prev.slice(0, 2)]);
    setTimeout(() => {
      setSyncLogs((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const togglePlanFeature = (plan: 'Basic' | 'Standard' | 'Premium', featureKey: string) => {
    setFeatureMatrix((prev) => ({
      ...prev,
      [plan]: { ...prev[plan], [featureKey]: !prev[plan][featureKey] },
    }));
    pushSyncToast(`Updated ${plan} plan feature entitlement`, 'All Tenants');
  };

  const cycleMontessoriActivity = (activityId: string) => {
    const today = '2026-08-07';
    let updatedLabel = '';
    setActivities((prev) =>
      prev.map((a) => {
        if (a.id !== activityId) return a;
        const nextStatus = STATUS_CYCLE[a.status];
        updatedLabel = `${a.name} → ${nextStatus}`;
        return {
          ...a,
          status: nextStatus,
          updatedDate: today,
          masteredDate: nextStatus === 'Mastered' ? today : a.masteredDate,
        };
      })
    );
    if (updatedLabel) {
      pushSyncToast(`Synced live: ${updatedLabel}`, 'Parent App');
    }
  };

  const updateStudentAttendance = (studentId: string, status: 'Present' | 'Absent', source: 'RFID' | 'Manual' = 'Manual') => {
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setStudents((prev) =>
      prev.map((s) =>
        s.id !== studentId
          ? s
          : {
              ...s,
              attendanceToday: {
                status,
                punchIn: status === 'Present' ? s.attendanceToday.punchIn || now : undefined,
                punchOut: status === 'Present' ? s.attendanceToday.punchOut : undefined,
                source,
              },
              dailyReport: status === 'Present' ? { ...s.dailyReport, arrival: s.attendanceToday.punchIn || now } : s.dailyReport,
            }
      )
    );
    const stu = students.find((s) => s.id === studentId);
    if (stu) {
      pushSyncToast(`${stu.name} marked ${status} (${source})`, 'Parent & Admin');
    }
  };

  const markAllClassPresent = (className: string) => {
    const now = '08:55 AM';
    setStudents((prev) =>
      prev.map((s) =>
        s.className !== className
          ? s
          : {
              ...s,
              attendanceToday: {
                status: 'Present',
                punchIn: s.attendanceToday.punchIn || now,
                punchOut: s.attendanceToday.punchOut,
                source: s.attendanceToday.source === 'RFID' ? 'RFID' : 'Manual',
              },
            }
      )
    );
    pushSyncToast(`All ${className} students marked Present & synced`, 'Parent & Admin');
  };

  const runAutoAbsentJob = () => {
    let count = 0;
    setStudents((prev) =>
      prev.map((s) => {
        if (s.attendanceToday.status !== 'Unmarked') return s;
        count += 1;
        return {
          ...s,
          attendanceToday: { status: 'Absent', source: 'Auto-Absent' },
        };
      })
    );
    pushSyncToast(`Auto-Absent job ran (${rfidCutoffTime} cutoff): ${count} flagged`, 'Admin & Teacher');
  };

  const updateDailyReport = (studentId: string, meal: MealStatus, note?: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id !== studentId
          ? s
          : {
              ...s,
              dailyReport: {
                ...s.dailyReport,
                meal,
                teacherNote: note !== undefined ? note : s.dailyReport.teacherNote,
              },
            }
      )
    );
    pushSyncToast('Daily activity diary synced instantly', 'Parent App');
  };

  const applyNoteToClass = (className: string, note: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.className !== className
          ? s
          : {
              ...s,
              dailyReport: { ...s.dailyReport, teacherNote: note, teacherNoteTa: note },
            }
      )
    );
    pushSyncToast(`Applied class diary note to all ${className} parents`, 'Parent App');
  };

  const addObservation = (obs: Omit<Observation, 'id' | 'tenantId' | 'date' | 'time'>) => {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    const newObs: Observation = {
      ...obs,
      id: `obs-${Date.now()}`,
      tenantId: TENANT_ID,
      date: '2026-08-07',
      time,
    };
    setObservations((prev) => [newObs, ...prev]);
    pushSyncToast('Observation published to Child Portfolio', 'Parent & Admin');
  };

  const addMilestone = (ms: Omit<Milestone, 'id' | 'tenantId' | 'date'>) => {
    const newMs: Milestone = {
      ...ms,
      id: `ms-${Date.now()}`,
      tenantId: TENANT_ID,
      date: '2026-08-07',
    };
    setMilestones((prev) => [newMs, ...prev]);
    pushSyncToast(`Milestone "${ms.title}" added to Portfolio highlight strip`, 'Parent App');
  };

  const addWorkCycle = (wc: Omit<WorkCycleEntry, 'id' | 'tenantId'>) => {
    setWorkCycles((prev) => [{ ...wc, id: `wc-${Date.now()}`, tenantId: TENANT_ID }, ...prev]);
    pushSyncToast(`Work cycle logged: ${wc.material}`, 'Learning Progress');
  };

  const toggleWorkCycleComplete = (id: string) => {
    setWorkCycles((prev) =>
      prev.map((w) => (w.id !== id ? w : { ...w, completed: !w.completed, durationMin: w.completed ? w.durationMin : Math.max(w.durationMin, 20) }))
    );
  };

  const addIlpGoal = (studentId: string, bucket: 'strengths' | 'supportAreas' | 'focusGoals', text: string) => {
    if (!text.trim()) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id !== studentId ? s : { ...s, ilp: { ...s.ilp, [bucket]: [...s.ilp[bucket], text.trim()] } }
      )
    );
    pushSyncToast('ILP updated — visible in Parent Learning Progress', 'Parent App');
  };

  const updateIlpReviewDate = (studentId: string, reviewDate: string) => {
    setStudents((prev) => prev.map((s) => (s.id !== studentId ? s : { ...s, ilp: { ...s.ilp, reviewDate } })));
    pushSyncToast('ILP review reminder date saved', 'Teacher & Parent');
  };

  const payFeesUpi = (feeIds: string[]) => {
    const receiptNo = `RCPT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setFees((prev) =>
      prev.map((f) =>
        feeIds.includes(f.id)
          ? { ...f, status: 'Paid', paidDate: '2026-08-07', mode: 'UPI', receiptNo }
          : f
      )
    );
    pushSyncToast(`UPI payment reconciled · Receipt ${receiptNo}`, 'Admin Ledger');
    return receiptNo;
  };

  const recordCashFee = (studentId: string, head: FeeItem['head'], amount: number) => {
    const receiptNo = `RCPT-CASH-${Math.floor(1000 + Math.random() * 9000)}`;
    setFees((prev) => {
      const existingDue = prev.find((f) => f.studentId === studentId && f.head === head && f.status === 'Due');
      if (existingDue) {
        return prev.map((f) =>
          f.id === existingDue.id
            ? { ...f, status: 'Paid', paidDate: '2026-08-07', mode: 'Cash', receiptNo }
            : f
        );
      }
      return [
        {
          tenantId: TENANT_ID,
          id: `fee-${Date.now()}`,
          studentId,
          head,
          termLabel: 'Aug 2026 (School Counter)',
          amount,
          dueDate: '2026-08-07',
          status: 'Paid',
          paidDate: '2026-08-07',
          mode: 'Cash',
          receiptNo,
        },
        ...prev,
      ];
    });
    pushSyncToast(`Cash receipt ${receiptNo} sent via WhatsApp & synced`, 'Parent App');
  };

  const togglePhotoLike = (albumId: string, photoId: string) => {
    setAlbums((prev) =>
      prev.map((alb) =>
        alb.id !== albumId
          ? alb
          : {
              ...alb,
              photos: alb.photos.map((p) =>
                p.id !== photoId
                  ? p
                  : { ...p, likedByParent: !p.likedByParent, likes: p.likedByParent ? p.likes - 1 : p.likes + 1 }
              ),
            }
      )
    );
  };

  const uploadGalleryPhoto = (
    title: string,
    className: string,
    caption: string,
    taggedStudentIds: string[],
    theme: GalleryAlbum['photos'][0]['theme']
  ) => {
    const newPhoto = {
      id: `ph-${Date.now()}`,
      caption,
      theme,
      taggedStudentIds,
      likes: 0,
      likedByParent: false,
    };
    const status = galleryRequireApproval ? 'Pending' : 'Approved';
    setAlbums((prev) => {
      const existing = prev.find((a) => a.title.toLowerCase() === title.toLowerCase());
      if (existing) {
        return prev.map((a) =>
          a.id === existing.id
            ? { ...a, moderationStatus: status, photos: [newPhoto, ...a.photos] }
            : a
        );
      }
      return [
        {
          tenantId: TENANT_ID,
          id: `alb-${Date.now()}`,
          title,
          date: '2026-08-07',
          className,
          uploadedBy: 'Ms. Kavitha R.',
          moderationStatus: status,
          photos: [newPhoto],
        },
        ...prev,
      ];
    });
    pushSyncToast(
      galleryRequireApproval ? 'Album queued for Principal Moderation' : 'Photo published live to Parent Gallery!',
      galleryRequireApproval ? 'Admin Moderation' : 'Parent Gallery'
    );
  };

  const moderateAlbum = (albumId: string, decision: 'Approved' | 'Rejected') => {
    setAlbums((prev) => prev.map((a) => (a.id !== albumId ? a : { ...a, moderationStatus: decision })));
    pushSyncToast(`Gallery album ${decision}`, decision === 'Approved' ? 'Parent Gallery' : 'Teacher App');
  };

  const markNoticeRead = (noticeId: string) => {
    setNotices((prev) => prev.map((n) => (n.id === noticeId ? { ...n, read: true } : n)));
  };

  const sendNotice = (title: string, body: string, category: NoticeCategory, audience: string) => {
    const newNotice: Notice = {
      tenantId: TENANT_ID,
      id: `not-${Date.now()}`,
      title,
      titleTa: title,
      body,
      bodyTa: body,
      category,
      date: '2026-08-07',
      audience,
      read: false,
      whatsappSent: true,
    };
    setNotices((prev) => [newNotice, ...prev]);
    pushSyncToast(`Notice sent in-app + WhatsApp (${audience})`, 'Parent App');
  };

  const updateEventRsvp = (eventId: string, choice: RsvpChoice, guests: number) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== eventId) return e;
        const counts = { ...e.counts };
        if (e.parentRsvp === 'Attending') counts.attending = Math.max(0, counts.attending - 1);
        if (e.parentRsvp === 'Not Attending') counts.notAttending = Math.max(0, counts.notAttending - 1);
        if (e.parentRsvp === 'Maybe') counts.maybe = Math.max(0, counts.maybe - 1);
        if (choice === 'Attending') counts.attending += 1;
        if (choice === 'Not Attending') counts.notAttending += 1;
        if (choice === 'Maybe') counts.maybe += 1;
        return { ...e, parentRsvp: choice, parentGuests: guests, counts };
      })
    );
    pushSyncToast(`RSVP confirmed (${choice}) · WhatsApp reminder scheduled`, 'Admin Events');
  };

  const createEvent = (evt: Omit<SchoolEvent, 'id' | 'tenantId' | 'parentRsvp' | 'parentGuests' | 'counts'>) => {
    setEvents((prev) => [
      {
        ...evt,
        id: `evt-${Date.now()}`,
        tenantId: TENANT_ID,
        parentRsvp: null,
        parentGuests: 1,
        counts: { attending: 0, notAttending: 0, maybe: 0 },
      },
      ...prev,
    ]);
    pushSyncToast(`Event "${evt.title}" published & WhatsApp alert sent`, 'Parent App');
  };

  const requestConference = (studentId: string, date: string, time: string, note: string) => {
    const stu = students.find((s) => s.id === studentId);
    setConferences((prev) => [
      {
        tenantId: TENANT_ID,
        id: `conf-${Date.now()}`,
        studentId,
        parentName: stu?.guardianName || 'Parent',
        teacherName: 'Ms. Kavitha R.',
        date,
        time,
        status: 'Requested',
        notes: note || 'Parent requested a 1-on-1 check-in.',
        actionItems: [],
      },
      ...prev,
    ]);
    pushSyncToast('Conference slot requested — Teacher notified', 'Teacher App');
  };

  const scheduleConference = (studentId: string, date: string, time: string) => {
    const stu = students.find((s) => s.id === studentId);
    setConferences((prev) => [
      {
        tenantId: TENANT_ID,
        id: `conf-${Date.now()}`,
        studentId,
        parentName: stu?.guardianName || 'Parent',
        teacherName: 'Ms. Kavitha R.',
        date,
        time,
        status: 'Scheduled',
        notes: 'Scheduled by guide.',
        actionItems: [],
      },
      ...prev,
    ]);
    pushSyncToast('Parent conference scheduled & synced', 'Parent App');
  };

  const completeConference = (confId: string, notes: string, actionItems: string[]) => {
    setConferences((prev) =>
      prev.map((c) => (c.id !== confId ? c : { ...c, status: 'Completed', notes, actionItems }))
    );
    pushSyncToast('Conference notes published to Parent App', 'Parent App');
  };

  const submitProfileChangeRequest = (studentId: string, section: 'Family & Guardian' | 'Medical & Allergies', details: string) => {
    setProfileChangeRequests((prev) => [
      {
        id: `pcr-${Date.now()}`,
        studentId,
        section,
        details,
        status: 'Pending Admin Approval',
        date: '2026-08-07',
      },
      ...prev,
    ]);
    pushSyncToast(`Edit request for ${section} sent for Admin verification`, 'Admin Dashboard');
  };

  const teacherPunchIn = (staffId: string) => {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setStaff((prev) =>
      prev.map((s) => (s.id !== staffId ? s : { ...s, status: 'Present', punchIn: time }))
    );
    pushSyncToast(`RFID Punch-In at ${time} · Management WhatsApp Alert fired`, 'Admin Live Attendance');
    return time;
  };

  const toggleTeacherBreak = (staffId: string) => {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setStaff((prev) =>
      prev.map((s) =>
        s.id !== staffId ? s : { ...s, onBreak: !s.onBreak, breakStart: !s.onBreak ? time : undefined }
      )
    );
  };

  const applyStaffLeave = (staffId: string, leaveType: LeaveRequest['leaveType'], fromDate: string, toDate: string, reason: string) => {
    const member = staff.find((s) => s.id === staffId);
    setLeaves((prev) => [
      {
        tenantId: TENANT_ID,
        id: `lv-${Date.now()}`,
        staffId,
        staffName: member?.name || 'Teacher',
        leaveType,
        fromDate,
        toDate,
        days: 1,
        reason,
        status: 'Pending',
      },
      ...prev,
    ]);
    pushSyncToast('Leave application sent to Principal approval queue', 'Admin Dashboard');
  };

  const decideLeave = (leaveId: string, status: 'Approved' | 'Rejected', comment: string) => {
    setLeaves((prev) =>
      prev.map((l) => (l.id !== leaveId ? l : { ...l, status, adminComment: comment }))
    );
    pushSyncToast(`Leave ${status} · Teacher notified via WhatsApp & App`, 'Teacher App');
  };

  const addStaffReview = (staffId: string, pedagogy: number, punctuality: number, parentComm: number, comments: string) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id !== staffId
          ? s
          : {
              ...s,
              reviews: [
                {
                  id: `rev-${Date.now()}`,
                  period: 'Q3 2026',
                  pedagogyRating: pedagogy,
                  punctualityRating: punctuality,
                  parentCommRating: parentComm,
                  comments,
                  reviewer: 'Dr. Malathi (Principal)',
                  date: '2026-08-07',
                },
                ...s.reviews,
              ],
            }
      )
    );
    pushSyncToast('Performance review saved to Staff Profile', 'Teacher Profile');
  };

  const addStaffMember = (
    s: Omit<
      StaffMember,
      'id' | 'tenantId' | 'initials' | 'avatarColor' | 'status' | 'lateMinutes' | 'workingHoursThisWeek' | 'onBreak' | 'leaveBalance' | 'qualifications' | 'reviews'
    >
  ) => {
    const initials = s.name
      .split(' ')
      .filter((w) => !w.endsWith('.'))
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    setStaff((prev) => [
      {
        ...s,
        id: `stf-${Date.now()}`,
        tenantId: TENANT_ID,
        initials: initials || 'ST',
        avatarColor: '#4A7C59',
        status: 'Present',
        punchIn: '08:15 AM',
        lateMinutes: 0,
        workingHoursThisWeek: 35,
        onBreak: false,
        leaveBalance: { casual: 6, sick: 6, earned: 10 },
        qualifications: [],
        reviews: [],
      },
      ...prev,
    ]);
    pushSyncToast(`${s.name} added with Smart Card ${s.rfidCardId}`, 'Staff Master');
  };

  const addStaffQualification = (staffId: string, title: string, institution: string, year: string, docName: string) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id !== staffId
          ? s
          : { ...s, qualifications: [{ id: `q-${Date.now()}`, title, institution, year, docName }, ...s.qualifications] }
      )
    );
    pushSyncToast('Certificate uploaded to HR profile', 'Admin Staff Master');
  };

  const addStudentAdmission = (s: {
    name: string;
    className: string;
    dob: string;
    guardianName: string;
    parentPhone: string;
    allergies: string;
    rfidCardId: string;
  }) => {
    const newId = `stu-${Date.now()}`;
    const initials = s.name
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const newStudent: Student = {
      tenantId: TENANT_ID,
      id: newId,
      name: s.name,
      tamilName: s.name,
      className: s.className,
      dob: s.dob,
      ageLabel: '3 yrs 4 mos',
      avatarColor: '#4A7C59',
      initials: initials || 'NS',
      rfidCardId: s.rfidCardId,
      status: 'Active',
      parentPhone: s.parentPhone,
      guardianName: s.guardianName,
      guardianRelation: 'Parent',
      secondaryContact: 'On file',
      address: 'Chennai',
      bloodGroup: 'O+',
      allergies: s.allergies || 'None',
      medicalNotes: 'Verified during admission.',
      documents: [{ id: `doc-${Date.now()}`, name: 'Admission_Packet.pdf', type: 'Enrollment', uploadedAt: '2026-08-07' }],
      attendanceToday: { status: 'Present', punchIn: '09:00 AM', source: 'RFID' },
      attendanceHistory: [{ date: '2026-08-07', status: 'Present', punchIn: '09:00 AM' }],
      dailyReport: {
        date: '2026-08-07',
        arrival: '09:00 AM',
        meal: 'Ate well',
        mealDetail: 'Welcome fruit snack',
        nap: '30 mins',
        napEnabled: true,
        teacherNote: 'Warm first morning settling into the Montessori environment!',
        teacherNoteTa: 'முதல் நாள் வகுப்பறையில் மகிழ்ச்சியுடன் இணைந்தார்!',
        hasPhoto: false,
      },
      ilp: { strengths: ['Curious explorer'], supportAreas: ['Routine orientation'], focusGoals: ['Rolling floor mat'], reviewDate: '2026-09-30' },
      aiSummaryEn: 'Newly enrolled — initial orientation and Practical Life introductions underway.',
      aiSummaryTa: 'புதிதாக சேர்க்கப்பட்டார் — ஆரம்ப அறிமுக பயிற்சிகள் தொடங்கப்பட்டுள்ளன.',
    };
    setStudents((prev) => [newStudent, ...prev]);
    setAdmissions((prev) => [
      {
        tenantId: TENANT_ID,
        id: `adm-${Date.now()}`,
        childName: s.name,
        dob: s.dob,
        targetClass: s.className,
        parentName: s.guardianName,
        phone: s.parentPhone,
        stage: 'Admitted',
        date: '2026-08-07',
        notes: `Enrolled with Smart Card ${s.rfidCardId}`,
      },
      ...prev,
    ]);
    pushSyncToast(`${s.name} admitted & synced to ${s.className} roster`, 'Teacher & Student Master');
  };

  const updateStudentProfile = (studentId: string, patch: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, ...patch } : s)));
    pushSyncToast('Student Digital Profile updated', 'Parent & Teacher');
  };

  const updateFeeStructure = (rowId: string, patch: Partial<FeeStructureRow>) => {
    setFeeStructures((prev) => prev.map((r) => (r.id === rowId ? { ...r, ...patch } : r)));
    pushSyncToast('Fee structure updated for term', 'Fee Collection');
  };

  const updatePlanSlot = (
    planId: string,
    day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri',
    activity: string,
    area: MontessoriArea,
    materials: string
  ) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id !== planId
          ? p
          : { ...p, slots: [...p.slots, { id: `sl-${Date.now()}`, day, activity, area, materials }] }
      )
    );
  };

  const submitWeeklyPlan = (planId: string) => {
    setPlans((prev) => prev.map((p) => (p.id !== planId ? p : { ...p, status: 'Submitted' })));
    pushSyncToast('Weekly curriculum plan submitted for Principal review', 'Admin Academic Planning');
  };

  const reviewWeeklyPlan = (planId: string, decision: 'Approved' | 'Changes Requested', comment: string) => {
    setPlans((prev) =>
      prev.map((p) => (p.id !== planId ? p : { ...p, status: decision, adminComment: comment }))
    );
    pushSyncToast(`Academic plan marked "${decision}"`, 'Teacher Planner');
  };

  const adjustInventory = (itemId: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id !== itemId ? item : { ...item, quantity: Math.max(0, item.quantity + delta) }
      )
    );
    pushSyncToast(delta > 0 ? `Stock In (+${delta}) recorded` : `Stock Out (${delta}) recorded`, 'Inventory');
  };

  const addVendor = (name: string, category: string, contact: string, phone: string) => {
    setVendors((prev) => [{ tenantId: TENANT_ID, id: `vnd-${Date.now()}`, name, category, contact, phone }, ...prev]);
    pushSyncToast(`Vendor "${name}" added`, 'Inventory');
  };

  const toggleWhatsAppTemplate = (id: string) => {
    setWhatsappTemplates((prev) => prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t)));
  };

  const updateWhatsAppTemplate = (id: string, bodyEn: string, bodyTa: string, triggerRule: string) => {
    setWhatsappTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, bodyEn, bodyTa, triggerRule } : t))
    );
    pushSyncToast('WhatsApp automation rule saved (EN & தமிழ்)', 'Automation Engine');
  };

  const addSocialPost = (platform: SocialPost['platform'], title: string, caption: string, scheduledDate: string) => {
    setSocialPosts((prev) => [
      { tenantId: TENANT_ID, id: `soc-${Date.now()}`, platform, title, caption, scheduledDate, status: 'Scheduled' },
      ...prev,
    ]);
    pushSyncToast(`Scheduled ${platform} post for ${scheduledDate}`, 'Marketing Hub');
  };

  const markReferralPaid = (id: string) => {
    setReferrals((prev) => prev.map((r) => (r.id === id ? { ...r, rewardPaid: true } : r)));
    pushSyncToast('Referral reward marked as paid', 'Parent Referral Tracker');
  };

  const addTenantSchool = (name: string, city: string, adminEmail: string, plan: TenantSchool['plan']) => {
    const feesMap = { Basic: 2499, Standard: 4999, Premium: 8999 };
    setTenants((prev) => [
      {
        id: `tenant-${Date.now()}`,
        name,
        city,
        adminEmail,
        plan,
        status: 'Active',
        studentsCount: 0,
        staffCount: 1,
        onboardedDate: '2026-08-07',
        monthlyFee: feesMap[plan],
      },
      ...prev,
    ]);
    pushSyncToast(`Tenant "${name}" provisioned with isolated data space`, 'SaaS Control Panel');
  };

  const toggleTenantStatus = (id: string) => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id !== id ? t : { ...t, status: t.status === 'Suspended' ? 'Active' : 'Suspended' }
      )
    );
  };

  const changeTenantPlan = (id: string, plan: TenantSchool['plan']) => {
    const feesMap = { Basic: 2499, Standard: 4999, Premium: 8999 };
    setTenants((prev) =>
      prev.map((t) => (t.id !== id ? t : { ...t, plan, monthlyFee: feesMap[plan] }))
    );
    pushSyncToast(`Tenant plan updated to ${plan}`, 'Billing & Entitlements');
  };

  return (
    <AppContext.Provider
      value={{
        surface,
        setSurface,
        language,
        setLanguage,
        adminRole,
        setAdminRole,
        parentScreen,
        setParentScreen,
        teacherScreen,
        setTeacherScreen,
        adminScreen,
        setAdminScreen,
        superAdminScreen,
        setSuperAdminScreen,
        parentLoggedIn,
        setParentLoggedIn,
        teacherLoggedIn,
        setTeacherLoggedIn,
        adminLoggedIn,
        setAdminLoggedIn,
        superAdminLoggedIn,
        setSuperAdminLoggedIn,
        activeChildId,
        setActiveChildId,
        activeTeacherId,
        syncLogs,
        pushSyncToast,
        students,
        activities,
        observations,
        milestones,
        workCycles,
        fees,
        feeStructures,
        albums,
        galleryRequireApproval,
        setGalleryRequireApproval,
        notices,
        events,
        conferences,
        referrals,
        staff,
        leaves,
        plans,
        admissions,
        inventory,
        vendors,
        purchaseOrders,
        whatsappTemplates,
        socialPosts,
        tenants,
        profileChangeRequests,
        rfidCutoffTime,
        setRfidCutoffTime,
        schoolBranding,
        setSchoolBranding,
        featureMatrix,
        togglePlanFeature,
        cycleMontessoriActivity,
        updateStudentAttendance,
        markAllClassPresent,
        runAutoAbsentJob,
        updateDailyReport,
        applyNoteToClass,
        addObservation,
        addMilestone,
        addWorkCycle,
        toggleWorkCycleComplete,
        addIlpGoal,
        updateIlpReviewDate,
        payFeesUpi,
        recordCashFee,
        togglePhotoLike,
        uploadGalleryPhoto,
        moderateAlbum,
        markNoticeRead,
        sendNotice,
        updateEventRsvp,
        createEvent,
        requestConference,
        completeConference,
        scheduleConference,
        submitProfileChangeRequest,
        teacherPunchIn,
        toggleTeacherBreak,
        applyStaffLeave,
        decideLeave,
        addStaffReview,
        addStaffMember,
        addStaffQualification,
        addStudentAdmission,
        updateStudentProfile,
        updateFeeStructure,
        updatePlanSlot,
        submitWeeklyPlan,
        reviewWeeklyPlan,
        adjustInventory,
        addVendor,
        toggleWhatsAppTemplate,
        updateWhatsAppTemplate,
        addSocialPost,
        markReferralPaid,
        addTenantSchool,
        toggleTenantStatus,
        changeTenantPlan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
