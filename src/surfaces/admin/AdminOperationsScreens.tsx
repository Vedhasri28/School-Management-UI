import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BookOpen,
  Calendar,
  Check,
  Gift,
  Globe,
  Image,
  Megaphone,
  MessageSquare,
  Plus,
  Radio,
  Send,
  Settings,
  Share2,
  Shield,
  X,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { MontessoriPhotoArt } from '../../components/shared/Visuals';
import { NoticeCategory, SocialPost } from '../../types';

// 15. Event Management
export const AdminEventsScreen: React.FC = () => {
  const { events, createEvent } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-08-29');
  const [time, setTime] = useState('09:30 AM – 11:30 AM');
  const [venue, setVenue] = useState('Thulir Banyan Courtyard');
  const [desc, setDesc] = useState('');
  const [rsvpEnabled, setRsvpEnabled] = useState(true);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Event Management & Live RSVPs</h1>
          <p className="text-xs text-[#6B5E54]">Publish events to Parent App + WhatsApp and track live family RSVP counts</p>
        </div>
        <button onClick={() => setShowNew((v) => !v)} className="px-4 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

      {showNew && (
        <div className="montessori-card rounded-2xl p-5 space-y-3 border-[#C86446]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event Title (e.g., Pottery Workshop)" className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
            <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Venue" className="px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Event description for parents..." className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs font-bold text-[#2C241E]">
              <input type="checkbox" checked={rsvpEnabled} onChange={(e) => setRsvpEnabled(e.target.checked)} className="accent-[#4A7C59] w-4 h-4" />
              Enable 1-Tap RSVP & Guest Count in Parent App
            </label>
            <button
              onClick={() => {
                if (!title.trim()) return;
                createEvent({ title: title.trim(), titleTa: title.trim(), date, time, venue, description: desc || 'Warm Montessori community gathering.', rsvpEnabled, allowGuests: true });
                setTitle('');
                setDesc('');
                setShowNew(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
            >
              Publish Event
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {events.map((ev) => (
          <div key={ev.id} className="montessori-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#C86446] flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {ev.date}</span>
              <span className="text-[#6B5E54]">{ev.time}</span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#2C241E]">{ev.title}</h3>
            <div className="text-xs text-[#6B5E54]">📍 {ev.venue}</div>
            <p className="text-xs text-[#6B5E54]">{ev.description}</p>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#F0E8DC] text-center">
              <div className="rounded-xl bg-[#E9F4EC] py-2">
                <div className="text-base font-bold text-[#326141]">{ev.counts.attending}</div>
                <div className="text-[10px] font-bold text-[#326141]">Attending</div>
              </div>
              <div className="rounded-xl bg-[#FDF5E2] py-2">
                <div className="text-base font-bold text-[#A46B0E]">{ev.counts.maybe}</div>
                <div className="text-[10px] font-bold text-[#A46B0E]">Maybe</div>
              </div>
              <div className="rounded-xl bg-[#FCECE9] py-2">
                <div className="text-base font-bold text-[#B34331]">{ev.counts.notAttending}</div>
                <div className="text-[10px] font-bold text-[#B34331]">Not Going</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 16. Gallery Moderation
export const AdminGalleryModerationScreen: React.FC = () => {
  const { albums, galleryRequireApproval, setGalleryRequireApproval, moderateAlbum } = useApp();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2C241E]">Gallery Moderation</h1>
          <p className="text-xs text-[#6B5E54]">Optional quality gate on teacher photo/video uploads</p>
        </div>
        <label className="montessori-card px-4 py-2.5 rounded-xl flex items-center gap-3 cursor-pointer">
          <span className="text-xs font-bold text-[#2C241E]">
            Mode: {galleryRequireApproval ? 'Require Principal Approval' : 'Auto-Publish to Parents'}
          </span>
          <input
            type="checkbox"
            checked={galleryRequireApproval}
            onChange={(e) => setGalleryRequireApproval(e.target.checked)}
            className="accent-[#C86446] w-4 h-4"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {albums.map((alb) => (
          <div key={alb.id} className="montessori-card rounded-2xl p-4 space-y-3">
            <MontessoriPhotoArt theme={alb.photos[0]?.theme || 'wood'} className="h-36 w-full" />
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-sm text-[#2C241E]">{alb.title}</h3>
                <div className="text-[11px] text-[#6B5E54]">{alb.className} · {alb.uploadedBy} · {alb.photos.length} media</div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                alb.moderationStatus === 'Approved' ? 'bg-[#E9F4EC] text-[#326141]' : alb.moderationStatus === 'Pending' ? 'bg-[#FDF5E2] text-[#A46B0E]' : 'bg-[#FCECE9] text-[#B34331]'
              }`}>
                {alb.moderationStatus}
              </span>
            </div>
            {alb.moderationStatus === 'Pending' && (
              <div className="flex gap-2">
                <button onClick={() => moderateAlbum(alb.id, 'Approved')} className="flex-1 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Approve & Publish
                </button>
                <button onClick={() => moderateAlbum(alb.id, 'Rejected')} className="px-3 py-2 rounded-xl bg-[#FCECE9] text-[#B34331] text-xs font-bold">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// 17. Notices & Circulars Manager
export const AdminNoticesScreen: React.FC = () => {
  const { notices, sendNotice } = useApp();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('General');
  const [audience, setAudience] = useState('Whole School');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Notices & Circulars Manager</h1>
        <p className="text-xs text-[#6B5E54]">Compose once · Delivered simultaneously to Parent App Inbox & WhatsApp</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#2C241E]">+ Compose New Notice</h2>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notice headline..." className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold" />
          <div className="grid grid-cols-2 gap-2">
            <select value={category} onChange={(e) => setCategory(e.target.value as NoticeCategory)} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
              <option value="General">General</option>
              <option value="Holiday">Holiday</option>
              <option value="Fee">Fee</option>
              <option value="Event">Event</option>
            </select>
            <select value={audience} onChange={(e) => setAudience(e.target.value)} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
              <option>Whole School</option>
              <option>Casa Primary A</option>
              <option>Toddler Nido</option>
            </select>
          </div>
          <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Full circular details (English / தமிழ்)..." className="w-full p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <button
            onClick={() => {
              if (!title.trim() || !body.trim()) return;
              sendNotice(title.trim(), body.trim(), category, audience);
              setTitle('');
              setBody('');
            }}
            className="w-full py-3 rounded-xl bg-[#C86446] text-white text-xs font-bold flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Send Now (App + WhatsApp)
          </button>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {notices.map((n) => (
            <div key={n.id} className="montessori-card rounded-2xl p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FDF1EC] text-[#C86446] font-bold text-[10px]">{n.category}</span>
                  <span className="font-semibold text-[#6B5E54]">{n.audience}</span>
                </div>
                <span className="text-[11px] text-[#4A7C59] font-bold">✓ WhatsApp Delivered · {n.date}</span>
              </div>
              <div className="text-sm font-bold text-[#2C241E]">{n.title}</div>
              <p className="text-xs text-[#6B5E54]">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 18. WhatsApp Automation Console (Rules Engine + Principal Emergency Override)
export const AdminWhatsAppConsoleScreen: React.FC = () => {
  const { whatsappTemplates, toggleWhatsAppTemplate, updateWhatsAppTemplate, sendNotice, pushSyncToast } = useApp();
  const [editingId, setEditingId] = useState<string>(whatsappTemplates[1]?.id || 'wa-2');
  const [emergencyMsg, setEmergencyMsg] = useState('');

  const active = whatsappTemplates.find((t) => t.id === editingId) || whatsappTemplates[0];
  const [bodyEn, setBodyEn] = useState(active.bodyEn);
  const [bodyTa, setBodyTa] = useState(active.bodyTa);
  const [trigger, setTrigger] = useState(active.triggerRule);

  const selectTemplate = (id: string) => {
    const found = whatsappTemplates.find((t) => t.id === id);
    if (!found) return;
    setEditingId(id);
    setBodyEn(found.bodyEn);
    setBodyTa(found.bodyTa);
    setTrigger(found.triggerRule);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">WhatsApp Automation Console</h1>
        <p className="text-xs text-[#6B5E54]">Rules engine (sole communication channel at launch) · Bilingual EN & தமிழ் templates</p>
      </div>

      {/* Principal Manual Emergency Override Bar */}
      <div className="rounded-2xl p-4 bg-[#FCECE9] border-2 border-[#E6B0A4] flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-[#B34331] font-bold text-xs shrink-0">
          <AlertTriangle className="w-5 h-5" /> Principal Emergency Alert Override:
        </div>
        <input
          value={emergencyMsg}
          onChange={(e) => setEmergencyMsg(e.target.value)}
          placeholder="e.g., Heavy rain alert — school dispersing early at 12:00 PM today."
          className="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-white border border-[#E6B0A4] text-xs"
        />
        <button
          onClick={() => {
            if (!emergencyMsg.trim()) return;
            sendNotice('URGENT EMERGENCY ALERT', emergencyMsg.trim(), 'General', 'Whole School');
            pushSyncToast('EMERGENCY BULK WHATSAPP SENT to all parents & staff!', 'Emergency Override');
            setEmergencyMsg('');
          }}
          className="px-4 py-2.5 rounded-xl bg-[#B34331] text-white text-xs font-bold shrink-0"
        >
          Immediate Bulk Send
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-2">
          {whatsappTemplates.map((tpl) => (
            <div
              key={tpl.id}
              onClick={() => selectTemplate(tpl.id)}
              className={`montessori-card rounded-2xl p-3.5 cursor-pointer flex items-center justify-between gap-2 ${
                editingId === tpl.id ? 'border-[#4A7C59] bg-[#EEF5F0]/50' : ''
              }`}
            >
              <div>
                <div className="text-xs font-bold text-[#2C241E]">{tpl.name}</div>
                <div className="text-[10px] text-[#6B5E54] mt-0.5">{tpl.triggerRule}</div>
              </div>
              <input
                type="checkbox"
                checked={tpl.enabled}
                onClick={(e) => e.stopPropagation()}
                onChange={() => toggleWhatsAppTemplate(tpl.id)}
                className="accent-[#25D366] w-4 h-4 shrink-0"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 montessori-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#2C241E] flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#25D366]" /> {active.name}
            </h2>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${active.enabled ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#F4EFE6] text-[#6B5E54]'}`}>
              {active.enabled ? 'Automation Active' : 'Paused'}
            </span>
          </div>
          <div>
            <label className="text-xs font-bold text-[#6B5E54]">Trigger Condition</label>
            <input value={trigger} onChange={(e) => setTrigger(e.target.value)} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-semibold" />
          </div>
          <div>
            <label className="text-xs font-bold text-[#6B5E54]">English Template (Placeholders supported)</label>
            <textarea rows={3} value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className="w-full mt-1 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-mono" />
          </div>
          <div>
            <label className="text-xs font-bold text-[#6B5E54]">தமிழ் Template (First-Class Language Pack)</label>
            <textarea rows={3} value={bodyTa} onChange={(e) => setBodyTa(e.target.value)} className="w-full mt-1 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <button
            onClick={() => updateWhatsAppTemplate(active.id, bodyEn, bodyTa, trigger)}
            className="px-5 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Save Automation Rule
          </button>
        </div>
      </div>
    </div>
  );
};

// 19. Academic Planning Overview
export const AdminAcademicPlanningScreen: React.FC = () => {
  const { plans, reviewWeeklyPlan } = useApp();
  const [comment, setComment] = useState('');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Academic Planning Overview</h1>
        <p className="text-xs text-[#6B5E54]">Principal visibility into class-wise weekly Montessori plans</p>
      </div>

      <div className="space-y-4">
        {plans.map((p) => (
          <div key={p.id} className="montessori-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[#2C241E]">{p.className} · {p.weekLabel}</h2>
                <div className="text-xs text-[#6B5E54]">Submitted by {p.teacherName}</div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                p.status === 'Approved' ? 'bg-[#E9F4EC] text-[#326141]' : p.status === 'Submitted' ? 'bg-[#FDF5E2] text-[#A46B0E]' : 'bg-[#FCECE9] text-[#B34331]'
              }`}>
                {p.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {p.slots.map((sl) => (
                <div key={sl.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] space-y-1">
                  <div className="text-[10px] font-bold uppercase text-[#C86446]">{sl.day} · {sl.area}</div>
                  <div className="text-xs font-bold text-[#2C241E]">{sl.activity}</div>
                  <div className="text-[10px] text-[#6B5E54]">{sl.materials}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0E8DC]">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add Principal comment for teacher..."
                className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs"
              />
              <button
                onClick={() => {
                  reviewWeeklyPlan(p.id, 'Approved', comment || 'Wonderful Montessori balance across areas!');
                  setComment('');
                }}
                className="px-4 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
              >
                Approve Plan
              </button>
              <button
                onClick={() => {
                  reviewWeeklyPlan(p.id, 'Changes Requested', comment || 'Please add one Tamil Language material.');
                  setComment('');
                }}
                className="px-4 py-2 rounded-xl bg-[#FDF5E2] text-[#A46B0E] text-xs font-bold"
              >
                Request Changes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 20. Sales & Marketing Hub
export const AdminMarketingHubScreen: React.FC = () => {
  const { socialPosts, addSocialPost, referrals, markReferralPaid } = useApp();
  const [platform, setPlatform] = useState<SocialPost['platform']>('Instagram');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState('2026-08-18');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">Sales & Marketing Hub</h1>
        <p className="text-xs text-[#6B5E54]">Social media post scheduler + Parent/Student/Teacher Referral program</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Social Post Scheduler */}
        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#2C241E] flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#C86446]" /> Social Media Scheduler
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <select value={platform} onChange={(e) => setPlatform(e.target.value as SocialPost['platform'])} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold">
              <option>Instagram</option>
              <option>Facebook</option>
              <option>YouTube</option>
              <option>Website</option>
            </select>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Campaign / Post title" className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <textarea rows={2} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Post caption..." className="w-full p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          <button
            onClick={() => {
              if (!title.trim()) return;
              addSocialPost(platform, title.trim(), caption || 'Discover Thulir Montessori Adyar.', date);
              setTitle('');
              setCaption('');
            }}
            className="w-full py-2.5 rounded-xl bg-[#2C241E] text-white text-xs font-bold"
          >
            Schedule Post
          </button>

          <div className="space-y-2 pt-2">
            {socialPosts.map((sp) => (
              <div key={sp.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#C86446] mr-1.5">[{sp.platform}]</span>
                  <strong className="text-[#2C241E]">{sp.title}</strong>
                  <div className="text-[10px] text-[#6B5E54]">{sp.scheduledDate}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#EAE1D3] text-[10px] font-bold">{sp.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Config & Tracking */}
        <div className="montessori-card rounded-2xl p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#2C241E] flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#D99B26]" /> Referral Rewards & Tracking
          </h2>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-[#FDF5E2]"><div className="font-bold text-[#2C241E]">₹2,500</div><div className="text-[10px] text-[#A46B0E]">Parent Referral</div></div>
            <div className="p-2.5 rounded-xl bg-[#E9F4EC]"><div className="font-bold text-[#2C241E]">₹1,500</div><div className="text-[10px] text-[#326141]">Teacher Referral</div></div>
            <div className="p-2.5 rounded-xl bg-[#EBF4F9]"><div className="font-bold text-[#2C241E]">Gift Kit</div><div className="text-[10px] text-[#2F6686]">Student Sibling</div></div>
          </div>

          <div className="space-y-2">
            {referrals.map((r) => (
              <div key={r.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#2C241E]">{r.referrerName} ({r.referrerType}) → {r.referredName}</div>
                  <div className="text-[10px] text-[#6B5E54]">Status: <strong>{r.status}</strong> · Reward ₹{r.rewardAmount}</div>
                </div>
                {r.status === 'Enrolled' && !r.rewardPaid ? (
                  <button onClick={() => markReferralPaid(r.id)} className="px-3 py-1.5 rounded-lg bg-[#4A7C59] text-white text-[11px] font-bold">
                    Mark Paid
                  </button>
                ) : (
                  <span className="text-[10px] font-bold text-[#4A7C59]">{r.rewardPaid ? 'Paid ✓' : 'Tracking'}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 21. Settings & Roles
export const AdminSettingsRolesScreen: React.FC = () => {
  const { schoolBranding, setSchoolBranding, rfidCutoffTime, setRfidCutoffTime, pushSyncToast } = useApp();

  const matrix = [
    { module: 'Admissions & Student Master', principal: true, accountant: true, teacher: false, parent: false },
    { module: 'Fee Collection & Reports', principal: true, accountant: true, teacher: false, parent: true },
    { module: 'Payroll & MIS Finance', principal: true, accountant: false, teacher: false, parent: false },
    { module: 'Montessori Tracker & Daily Diary', principal: true, accountant: false, teacher: true, parent: true },
    { module: 'WhatsApp Automation & Emergency', principal: true, accountant: false, teacher: false, parent: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#2C241E]">School Settings, Roles & RFID Config</h1>
        <p className="text-xs text-[#6B5E54]">Tenant-level branding, classes, permissions matrix & bilingual language packs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#2C241E] flex items-center gap-2"><Settings className="w-4 h-4 text-[#C86446]" /> School Profile (Tenant Branding)</h2>
          <div>
            <label className="text-[11px] font-bold text-[#6B5E54]">School Name</label>
            <input value={schoolBranding.name} onChange={(e) => setSchoolBranding({ ...schoolBranding, name: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold" />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#6B5E54]">Campus Address</label>
            <input value={schoolBranding.address} onChange={(e) => setSchoolBranding({ ...schoolBranding, address: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-[#6B5E54]">Auto-Absent Cutoff Time</label>
              <input value={rfidCutoffTime} onChange={(e) => setRfidCutoffTime(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#6B5E54]">Active Language Packs</label>
              <div className="mt-1 px-3 py-2 rounded-xl bg-[#E9F4EC] text-[#326141] text-xs font-bold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> English + தமிழ் (v1)
              </div>
            </div>
          </div>
          <button onClick={() => pushSyncToast('School tenant settings saved', 'Settings')} className="px-4 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold">
            Save School Configuration
          </button>
        </div>

        <div className="montessori-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#2C241E] flex items-center gap-2"><Radio className="w-4 h-4 text-[#4A7C59]" /> Smart Card / RFID Readers</h2>
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex justify-between text-xs">
            <div><strong>Main Entrance Gate Reader #1</strong><div className="text-[10px] text-[#6B5E54]">Student + Staff Tap · Event Pipeline Online</div></div>
            <span className="px-2 py-0.5 rounded-full bg-[#E9F4EC] text-[#326141] font-bold h-fit">Connected</span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex justify-between text-xs">
            <div><strong>Parent Arrival WhatsApp Event</strong><div className="text-[10px] text-[#6B5E54]">Pipeline ready · Deferred for v2 per scope</div></div>
            <span className="px-2 py-0.5 rounded-full bg-[#F4EFE6] text-[#6B5E54] font-bold h-fit">Standby (v2)</span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] flex justify-between text-xs">
            <div><strong>Classes / Environments Active</strong><div className="text-[10px] text-[#6B5E54]">Toddler Nido · Casa Primary A · Casa Primary B</div></div>
            <span className="font-bold text-[#C86446]">3 Active</span>
          </div>
        </div>
      </div>

      {/* Roles & Permissions Matrix */}
      <div className="montessori-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#FAF7F2] border-b border-[#EAE1D3] flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#C86446]" />
          <h2 className="font-display text-base font-bold text-[#2C241E]">API-Enforced Roles & Permissions Matrix</h2>
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#EAE1D3] text-[11px] uppercase text-[#6B5E54]">
              <th className="py-3 px-4">Module</th>
              <th className="py-3 px-4 text-center">Principal / Admin</th>
              <th className="py-3 px-4 text-center">Accountant / Front Office</th>
              <th className="py-3 px-4 text-center">Teacher</th>
              <th className="py-3 px-4 text-center">Parent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8DC]">
            {matrix.map((row) => (
              <tr key={row.module}>
                <td className="py-3 px-4 font-bold text-[#2C241E]">{row.module}</td>
                {[row.principal, row.accountant, row.teacher, row.parent].map((ok, i) => (
                  <td key={i} className="py-3 px-4 text-center">
                    {ok ? <span className="text-[#4A7C59] font-bold">✓</span> : <span className="text-[#D1C4B4]">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
