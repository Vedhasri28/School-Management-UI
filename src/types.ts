export type Surface = 'parent' | 'teacher' | 'admin' | 'superadmin';
export type Language = 'en' | 'ta';
export type AdminRole = 'principal' | 'accountant';

export type MontessoriArea =
  | 'Practical Life'
  | 'Sensorial'
  | 'Language'
  | 'Mathematics'
  | 'Culture'
  | 'Arts'
  | 'Social Development';

export type MasteryStatus = 'Introduced' | 'Practicing' | 'Mastered';
export type MealStatus = 'Ate well' | 'Partially' | 'Not much';
export type FeeHead = 'Admission' | 'Term' | 'Tuition' | 'Activity';
export type NoticeCategory = 'Holiday' | 'Fee' | 'Event' | 'General';
export type RsvpChoice = 'Attending' | 'Not Attending' | 'Maybe';

export interface AttendanceDayRecord {
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Holiday';
  punchIn?: string;
  punchOut?: string;
}

export interface Student {
  tenantId: string;
  id: string;
  name: string;
  tamilName: string;
  className: string;
  dob: string;
  ageLabel: string;
  avatarColor: string;
  initials: string;
  rfidCardId: string;
  status: 'Active' | 'Inactive' | 'Transferred';
  parentPhone: string;
  guardianName: string;
  guardianRelation: string;
  secondaryContact: string;
  address: string;
  bloodGroup: string;
  allergies: string;
  medicalNotes: string;
  documents: { id: string; name: string; type: string; uploadedAt: string }[];
  attendanceToday: {
    status: 'Present' | 'Absent' | 'Unmarked';
    punchIn?: string;
    punchOut?: string;
    source: 'RFID' | 'Manual' | 'Auto-Absent';
  };
  attendanceHistory: AttendanceDayRecord[];
  dailyReport: {
    date: string;
    arrival: string;
    meal: MealStatus;
    mealDetail: string;
    nap: string;
    napEnabled: boolean;
    teacherNote: string;
    teacherNoteTa: string;
    hasPhoto: boolean;
  };
  ilp: {
    strengths: string[];
    supportAreas: string[];
    focusGoals: string[];
    reviewDate: string;
  };
  aiSummaryEn: string;
  aiSummaryTa: string;
}

export interface MontessoriActivity {
  tenantId: string;
  id: string;
  studentId: string;
  area: MontessoriArea;
  name: string;
  nameTa: string;
  status: MasteryStatus;
  introducedDate: string;
  updatedDate: string;
  masteredDate?: string;
  teacherComment: string;
}

export interface Observation {
  tenantId: string;
  id: string;
  studentIds: string[];
  area: MontessoriArea;
  text: string;
  date: string;
  time: string;
  hasVoice: boolean;
  photoTheme?: 'wood' | 'garden' | 'art' | 'beads' | 'reading';
  photoCaption?: string;
  teacherName: string;
}

export interface Milestone {
  tenantId: string;
  id: string;
  studentId: string;
  title: string;
  category: MontessoriArea;
  date: string;
  note: string;
  icon: string;
}

export interface WorkCycleEntry {
  tenantId: string;
  id: string;
  studentId: string;
  material: string;
  area: MontessoriArea;
  startTime: string;
  endTime?: string;
  durationMin: number;
  completed: boolean;
  notes: string;
}

export interface FeeItem {
  tenantId: string;
  id: string;
  studentId: string;
  head: FeeHead;
  termLabel: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Due';
  paidDate?: string;
  mode?: 'UPI' | 'Cash';
  receiptNo?: string;
}

export interface FeeStructureRow {
  tenantId: string;
  id: string;
  className: string;
  admission: number;
  term: number;
  tuition: number;
  activity: number;
  dueDay: number;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  theme: 'wood' | 'garden' | 'art' | 'beads' | 'reading' | 'sports';
  isVideo?: boolean;
  taggedStudentIds: string[];
  likes: number;
  likedByParent: boolean;
}

export interface GalleryAlbum {
  tenantId: string;
  id: string;
  title: string;
  date: string;
  className: string;
  uploadedBy: string;
  moderationStatus: 'Approved' | 'Pending' | 'Rejected';
  photos: GalleryPhoto[];
}

export interface Notice {
  tenantId: string;
  id: string;
  title: string;
  titleTa: string;
  body: string;
  bodyTa: string;
  category: NoticeCategory;
  date: string;
  audience: string;
  read: boolean;
  whatsappSent: boolean;
  attachmentName?: string;
}

export interface SchoolEvent {
  tenantId: string;
  id: string;
  title: string;
  titleTa: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  rsvpEnabled: boolean;
  allowGuests: boolean;
  parentRsvp: RsvpChoice | null;
  parentGuests: number;
  counts: { attending: number; notAttending: number; maybe: number };
}

export interface Conference {
  tenantId: string;
  id: string;
  studentId: string;
  parentName: string;
  teacherName: string;
  date: string;
  time: string;
  status: 'Requested' | 'Scheduled' | 'Completed';
  notes: string;
  actionItems: string[];
}

export interface Referral {
  tenantId: string;
  id: string;
  referrerName: string;
  referrerType: 'Parent' | 'Student' | 'Teacher';
  referredName: string;
  phone: string;
  status: 'Sent' | 'Enquiry' | 'Enrolled';
  rewardAmount: number;
  rewardPaid: boolean;
  date: string;
}

export interface StaffReview {
  id: string;
  period: string;
  pedagogyRating: number;
  punctualityRating: number;
  parentCommRating: number;
  comments: string;
  reviewer: string;
  date: string;
}

export interface StaffMember {
  tenantId: string;
  id: string;
  name: string;
  role: string;
  assignedClass: string;
  phone: string;
  email: string;
  rfidCardId: string;
  initials: string;
  avatarColor: string;
  status: 'Present' | 'Absent' | 'On Leave';
  punchIn?: string;
  punchOut?: string;
  lateMinutes: number;
  workingHoursThisWeek: number;
  onBreak: boolean;
  breakStart?: string;
  leaveBalance: { casual: number; sick: number; earned: number };
  baseSalary: number;
  deductions: number;
  qualifications: { id: string; title: string; institution: string; year: string; docName: string }[];
  reviews: StaffReview[];
}

export interface LeaveRequest {
  tenantId: string;
  id: string;
  staffId: string;
  staffName: string;
  leaveType: 'Casual' | 'Sick' | 'Earned';
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  adminComment?: string;
}

export interface WeeklyPlanSlot {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  activity: string;
  area: MontessoriArea;
  materials: string;
}

export interface WeeklyPlan {
  tenantId: string;
  id: string;
  className: string;
  teacherName: string;
  weekLabel: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Changes Requested';
  adminComment?: string;
  slots: WeeklyPlanSlot[];
}

export interface AdmissionLead {
  tenantId: string;
  id: string;
  childName: string;
  dob: string;
  targetClass: string;
  parentName: string;
  phone: string;
  stage: 'Enquiry' | 'Interview' | 'Admitted' | 'Rejected';
  date: string;
  notes: string;
}

export interface InventoryItem {
  tenantId: string;
  id: string;
  name: string;
  category: 'Montessori Material' | 'Furniture' | 'Classroom Supply';
  quantity: number;
  minStock: number;
  condition: 'Good' | 'Needs Repair' | 'New';
  location: string;
}

export interface Vendor {
  tenantId: string;
  id: string;
  name: string;
  category: string;
  contact: string;
  phone: string;
}

export interface PurchaseOrder {
  tenantId: string;
  id: string;
  poNumber: string;
  vendorName: string;
  itemsSummary: string;
  amount: number;
  date: string;
  status: 'Ordered' | 'Received' | 'Pending Approval';
}

export interface WhatsAppTemplate {
  tenantId: string;
  id: string;
  key: 'attendance' | 'fee_reminder' | 'event' | 'holiday' | 'birthday' | 'emergency';
  name: string;
  enabled: boolean;
  triggerRule: string;
  bodyEn: string;
  bodyTa: string;
}

export interface SocialPost {
  tenantId: string;
  id: string;
  platform: 'Website' | 'Instagram' | 'Facebook' | 'YouTube';
  title: string;
  caption: string;
  scheduledDate: string;
  status: 'Scheduled' | 'Published' | 'Draft';
}

export interface TenantSchool {
  id: string;
  name: string;
  city: string;
  adminEmail: string;
  plan: 'Basic' | 'Standard' | 'Premium';
  status: 'Active' | 'Trial' | 'Suspended';
  studentsCount: number;
  staffCount: number;
  onboardedDate: string;
  monthlyFee: number;
}

export interface ProfileChangeRequest {
  id: string;
  studentId: string;
  section: 'Family & Guardian' | 'Medical & Allergies';
  details: string;
  status: 'Pending Admin Approval' | 'Approved';
  date: string;
}
