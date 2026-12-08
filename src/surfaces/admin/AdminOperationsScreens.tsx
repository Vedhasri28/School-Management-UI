import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  Gift,
  Globe,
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

// 15. Event Management (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminEventsScreen: React.FC = () => {
  const { events, createEvent } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-08-29');
  const [time, setTime] = useState('09:30 AM – 11:30 AM');
  const [venue, setVenue] = useState('Thulir Banyan Courtyard');
  const [desc, setDesc] = useState('');
  const [rsvpEnabled, setRsvpEnabled] = useState(true);

  const cardThemes = [
    { bg: 'bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6]', pill: 'clay-icon-butter' },
    { bg: 'bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC]', pill: 'clay-icon-purple' },
    { bg: 'bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE]', pill: 'clay-icon-sky' },
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Event Management & Live RSVPs</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Publish events to Parent App + WhatsApp and track live family RSVP counts</p>
        </div>
        <button onClick={() => setShowNew((v) => !v)} className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center gap-1.5 active:scale-95">
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

      {showNew && (
        <div className="montessori-card p-5 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event Title (e.g., Pottery Workshop)" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold outline-none" />
            <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Venue" className="px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          </div>
          <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Event description for parents..." className="w-full p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs outline-none" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs font-extrabold text-[#2D1F54]">
              <input type="checkbox" checked={rsvpEnabled} onChange={(e) => setRsvpEnabled(e.target.checked)} className="accent-[#7F5CEB] w-4 h-4" />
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
              className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
            >
              Publish Event
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {events.map((ev, idx) => {
          const th = cardThemes[idx % cardThemes.length];
          return (
            <div key={ev.id} className={`rounded-[26px] ${th.bg} p-5 clay-card border border-white/90 space-y-3`}>
              <div className="flex items-center justify-between text-xs gap-2">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold text-white flex items-center gap-1 ${th.pill}`}>
                  <Calendar className="w-3 h-3" /> {ev.date}
                </span>
                <span className="text-[11px] font-bold text-[#64558A]">{ev.time}</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#2D1F54] leading-snug">{ev.title}</h3>
              <div className="text-xs font-bold text-[#64558A]">📍 {ev.venue}</div>
              <p className="text-xs font-medium text-[#544675]">{ev.description}</p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/70 text-center">
                <div className="rounded-[18px] bg-white/90 py-2 clay-card">
                  <div className="text-base font-extrabold text-[#2B7A4B]">{ev.counts.attending}</div>
                  <div className="text-[10px] font-extrabold text-[#3B7D56]">Attending</div>
                </div>
                <div className="rounded-[18px] bg-white/90 py-2 clay-card">
                  <div className="text-base font-extrabold text-[#B2760E]">{ev.counts.maybe}</div>
                  <div className="text-[10px] font-extrabold text-[#9A6A18]">Maybe</div>
                </div>
                <div className="rounded-[18px] bg-white/90 py-2 clay-card">
                  <div className="text-base font-extrabold text-[#D84C5B]">{ev.counts.notAttending}</div>
                  <div className="text-[10px] font-extrabold text-[#B54B58]">Not Going</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 16. Gallery Moderation (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminGalleryModerationScreen: React.FC = () => {
  const { albums, galleryRequireApproval, setGalleryRequireApproval, moderateAlbum } = useApp();

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2D1F54]">Gallery Moderation</h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Optional quality gate on teacher photo/video uploads</p>
        </div>
        <label className="bg-white/95 clay-card px-4 py-2.5 rounded-full flex items-center gap-3 cursor-pointer">
          <span className="text-xs font-extrabold text-[#2D1F54]">
            Mode: {galleryRequireApproval ? 'Require Principal Approval' : 'Auto-Publish to Parents'}
          </span>
          <input
            type="checkbox"
            checked={galleryRequireApproval}
            onChange={(e) => setGalleryRequireApproval(e.target.checked)}
            className="accent-[#7F5CEB] w-4 h-4"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {albums.map((alb) => (
          <div key={alb.id} className="montessori-card p-4 space-y-3">
            <div className="rounded-[20px] overflow-hidden shadow-xs">
              <MontessoriPhotoArt theme={alb.photos[0]?.theme || 'wood'} className="h-36 w-full" />
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-sm text-[#2D1F54]">{alb.title}</h3>
                <div className="text-[11px] font-semibold text-[#7A6D99]">{alb.className} · {alb.uploadedBy} · {alb.photos.length} media</div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white shrink-0 ${
                alb.moderationStatus === 'Approved'
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'
                  : alb.moderationStatus === 'Pending'
                  ? 'clay-icon-butter'
                  : 'clay-icon-peach'
              }`}>
                {alb.moderationStatus}
              </span>
            </div>
            {alb.moderationStatus === 'Pending' && (
              <div className="flex gap-2">
                <button onClick={() => moderateAlbum(alb.id, 'Approved')} className="flex-1 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Approve & Publish
                </button>
                <button onClick={() => moderateAlbum(alb.id, 'Rejected')} className="px-3.5 py-2.5 rounded-full clay-icon-peach text-white text-xs font-extrabold">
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

// 17. Notices & Circulars Manager (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminNoticesScreen: React.FC = () => {
  const { notices, sendNotice } = useApp();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('General');
  const [audience, setAudience] = useState('Whole School');

  const catPill = (cat: string) => {
    if (cat === 'Holiday') return 'clay-icon-butter';
    if (cat === 'Fee') return 'clay-icon-peach';
    if (cat === 'Event') return 'clay-icon-purple';
    return 'clay-icon-sky';
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Notices & Circulars Manager</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Compose once · Delivered simultaneously to Parent App Inbox & WhatsApp</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="montessori-card p-5 space-y-3.5">
          <h2 className="text-lg font-extrabold text-[#2D1F54]">+ Compose New Notice</h2>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notice headline..." className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none" />
          <div className="grid grid-cols-2 gap-2">
            <select value={category} onChange={(e) => setCategory(e.target.value as NoticeCategory)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none">
              <option value="General">General</option>
              <option value="Holiday">Holiday</option>
              <option value="Fee">Fee</option>
              <option value="Event">Event</option>
            </select>
            <select value={audience} onChange={(e) => setAudience(e.target.value)} className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none">
              <option>Whole School</option>
              <option>Casa Primary A</option>
              <option>Toddler Nido</option>
            </select>
          </div>
          <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Full circular details (English / தமிழ்)..." className="w-full p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs outline-none" />
          <button
            onClick={() => {
              if (!title.trim() || !body.trim()) return;
              sendNotice(title.trim(), body.trim(), category, audience);
              setTitle('');
              setBody('');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn flex items-center justify-center gap-2 active:scale-95"
          >
            <Send className="w-4 h-4" /> Send Now (App + WhatsApp)
          </button>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {notices.map((n) => (
            <div key={n.id} className="montessori-card p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-white font-extrabold text-[10px] ${catPill(n.category)}`}>{n.category}</span>
                  <span className="font-bold text-[#64558A]">{n.audience}</span>
                </div>
                <span className="text-[11px] text-[#2F7D4E] bg-[#ECF9F1] px-2.5 py-0.5 rounded-full font-extrabold">✓ WhatsApp Delivered · {n.date}</span>
              </div>
              <div className="text-sm font-extrabold text-[#2D1F54]">{n.title}</div>
              <p className="text-xs font-medium text-[#544675]">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 18. WhatsApp Automation Console (3D Claymorphic Pastel UI — Workflow & Content Preserved)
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
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">WhatsApp Automation Console</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Rules engine (sole communication channel at launch) · Bilingual EN & தமிழ் templates</p>
      </div>

      {/* Principal Manual Emergency Override Bar */}
      <div className="rounded-[26px] p-4 bg-gradient-to-r from-[#FFE8E6] to-[#FAD3D5] clay-card border border-white flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-[#B83242] font-extrabold text-xs shrink-0">
          <span className="w-8 h-8 rounded-xl clay-icon-peach text-white flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </span>
          Principal Emergency Alert Override:
        </div>
        <input
          value={emergencyMsg}
          onChange={(e) => setEmergencyMsg(e.target.value)}
          placeholder="e.g., Heavy rain alert — school dispersing early at 12:00 PM today."
          className="flex-1 min-w-[220px] px-4 py-2.5 rounded-full bg-white/95 clay-inset text-xs font-medium outline-none"
        />
        <button
          onClick={() => {
            if (!emergencyMsg.trim()) return;
            sendNotice('URGENT EMERGENCY ALERT', emergencyMsg.trim(), 'General', 'Whole School');
            pushSyncToast('EMERGENCY BULK WHATSAPP SENT to all parents & staff!', 'Emergency Override');
            setEmergencyMsg('');
          }}
          className="px-4 py-2.5 rounded-full clay-icon-peach text-white text-xs font-extrabold shrink-0 active:scale-95"
        >
          Immediate Bulk Send
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-2.5">
          {whatsappTemplates.map((tpl) => (
            <div
              key={tpl.id}
              onClick={() => selectTemplate(tpl.id)}
              className={`rounded-[22px] p-4 cursor-pointer flex items-center justify-between gap-2 transition-all clay-card border ${
                editingId === tpl.id
                  ? 'bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC] border-white ring-2 ring-[#9E80F7]'
                  : 'bg-white border-white hover:bg-[#FAF7FF]'
              }`}
            >
              <div>
                <div className="text-xs font-extrabold text-[#2D1F54]">{tpl.name}</div>
                <div className="text-[10.5px] font-semibold text-[#7A6D99] mt-0.5">{tpl.triggerRule}</div>
              </div>
              <input
                type="checkbox"
                checked={tpl.enabled}
                onClick={(e) => e.stopPropagation()}
                onChange={() => toggleWhatsAppTemplate(tpl.id)}
                className="accent-[#1DB954] w-4 h-4 shrink-0"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 montessori-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-[#2D1F54] flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-b from-[#34D873] to-[#1DB954] text-white flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </span>
              {active.name}
            </h2>
            <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${active.enabled ? 'bg-[#ECF9F1] text-[#2B7A4B]' : 'bg-[#F5F1FC] text-[#6D5D93]'}`}>
              {active.enabled ? 'Automation Active' : 'Paused'}
            </span>
          </div>
          <div>
            <label className="text-xs font-extrabold text-[#5F4F83]">Trigger Condition</label>
            <input value={trigger} onChange={(e) => setTrigger(e.target.value)} className="w-full mt-1 px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-bold text-[#2D1F54] outline-none" />
          </div>
          <div>
            <label className="text-xs font-extrabold text-[#5F4F83]">English Template (Placeholders supported)</label>
            <textarea rows={3} value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className="w-full mt-1 p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs font-mono outline-none" />
          </div>
          <div>
            <label className="text-xs font-extrabold text-[#5F4F83]">தமிழ் Template (First-Class Language Pack)</label>
            <textarea rows={3} value={bodyTa} onChange={(e) => setBodyTa(e.target.value)} className="w-full mt-1 p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs outline-none" />
          </div>
          <button
            onClick={() => updateWhatsAppTemplate(active.id, bodyEn, bodyTa, trigger)}
            className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
          >
            Save Automation Rule
          </button>
        </div>
      </div>
    </div>
  );
};

// 19. Academic Planning Overview (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminAcademicPlanningScreen: React.FC = () => {
  const { plans, reviewWeeklyPlan } = useApp();
  const [comment, setComment] = useState('');
  const slotBgs = [
    'bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC]',
    'bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC]',
    'bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6]',
    'bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE]',
    'bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2]',
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Academic Planning Overview</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Principal visibility into class-wise weekly Montessori plans</p>
      </div>

      <div className="space-y-4">
        {plans.map((p) => (
          <div key={p.id} className="montessori-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#2D1F54]">{p.className} · {p.weekLabel}</h2>
                <div className="text-xs font-semibold text-[#6D5D93]">Submitted by {p.teacherName}</div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-white ${
                p.status === 'Approved'
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62]'
                  : p.status === 'Submitted'
                  ? 'clay-icon-butter'
                  : 'clay-icon-peach'
              }`}>
                {p.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {p.slots.map((sl, idx) => (
                <div key={sl.id} className={`p-3.5 rounded-[20px] ${slotBgs[idx % slotBgs.length]} clay-card border border-white space-y-1`}>
                  <div className="text-[10px] font-extrabold uppercase text-[#6D4BD8]">{sl.day} · {sl.area}</div>
                  <div className="text-xs font-extrabold text-[#2D1F54]">{sl.activity}</div>
                  <div className="text-[10.5px] font-medium text-[#64558A]">{sl.materials}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F4EFFB]">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add Principal comment for teacher..."
                className="flex-1 min-w-[200px] px-4 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs outline-none"
              />
              <button
                onClick={() => {
                  reviewWeeklyPlan(p.id, 'Approved', comment || 'Wonderful Montessori balance across areas!');
                  setComment('');
                }}
                className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
              >
                Approve Plan
              </button>
              <button
                onClick={() => {
                  reviewWeeklyPlan(p.id, 'Changes Requested', comment || 'Please add one Tamil Language material.');
                  setComment('');
                }}
                className="px-4 py-2.5 rounded-full clay-icon-butter text-white text-xs font-extrabold active:scale-95"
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

// 20. Sales & Marketing Hub (3D Claymorphic Pastel UI — Workflow & Content Preserved)
export const AdminMarketingHubScreen: React.FC = () => {
  const { socialPosts, addSocialPost, referrals, markReferralPaid } = useApp();
  const [platform, setPlatform] = useState<SocialPost['platform']>('Instagram');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState('2026-08-18');

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">Sales & Marketing Hub</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Social media post scheduler + Parent/Student/Teacher Referral program</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Social Post Scheduler */}
        <div className="montessori-card p-5 space-y-4">
          <h2 className="text-lg font-extrabold text-[#2D1F54] flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl clay-icon-purple text-white flex items-center justify-center">
              <Share2 className="w-4 h-4" />
            </span>
            Social Media Scheduler
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <select value={platform} onChange={(e) => setPlatform(e.target.value as SocialPost['platform'])} className="px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none">
              <option>Instagram</option>
              <option>Facebook</option>
              <option>YouTube</option>
              <option>Website</option>
            </select>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold outline-none" />
          </div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Campaign / Post title" className="w-full px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          <textarea rows={2} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Post caption..." className="w-full p-3.5 rounded-[20px] bg-[#F5F1FC] clay-inset text-xs outline-none" />
          <button
            onClick={() => {
              if (!title.trim()) return;
              addSocialPost(platform, title.trim(), caption || 'Discover Thulir Montessori Adyar.', date);
              setTitle('');
              setCaption('');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95"
          >
            Schedule Post
          </button>

          <div className="space-y-2 pt-2">
            {socialPosts.map((sp) => (
              <div key={sp.id} className="p-3.5 rounded-[20px] bg-[#F7F3FD] clay-inset flex items-center justify-between text-xs gap-2">
                <div>
                  <span className="font-extrabold text-[#7F5CEB] mr-1.5">[{sp.platform}]</span>
                  <strong className="text-[#2D1F54]">{sp.title}</strong>
                  <div className="text-[10.5px] font-semibold text-[#7A6D99]">{sp.scheduledDate}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-extrabold text-[#5B478F] shadow-xs shrink-0">{sp.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Config & Tracking */}
        <div className="montessori-card p-5 space-y-4">
          <h2 className="text-lg font-extrabold text-[#2D1F54] flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl clay-icon-butter text-white flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </span>
            Referral Rewards & Tracking
          </h2>
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="p-3 rounded-[20px] bg-gradient-to-b from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white"><div className="font-extrabold text-[#4E3912]">₹2,500</div><div className="text-[10px] font-bold text-[#856527]">Parent Referral</div></div>
            <div className="p-3 rounded-[20px] bg-gradient-to-b from-[#ECF9F1] to-[#D8F2E2] clay-card border border-white"><div className="font-extrabold text-[#1E4F33]">₹1,500</div><div className="text-[10px] font-bold text-[#2F7D4E]">Teacher Referral</div></div>
            <div className="p-3 rounded-[20px] bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE] clay-card border border-white"><div className="font-extrabold text-[#243B5E]">Gift Kit</div><div className="text-[10px] font-bold text-[#4B688F]">Student Sibling</div></div>
          </div>

          <div className="space-y-2.5">
            {referrals.map((r) => (
              <div key={r.id} className="p-3.5 rounded-[20px] bg-[#F7F3FD] clay-inset flex items-center justify-between text-xs gap-2">
                <div>
                  <div className="font-extrabold text-[#2D1F54]">{r.referrerName} ({r.referrerType}) → {r.referredName}</div>
                  <div className="text-[10.5px] font-semibold text-[#64558A]">Status: <strong>{r.status}</strong> · Reward ₹{r.rewardAmount}</div>
                </div>
                {r.status === 'Enrolled' && !r.rewardPaid ? (
                  <button onClick={() => markReferralPaid(r.id)} className="px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-[11px] font-extrabold clay-pill-btn shrink-0">
                    Mark Paid
                  </button>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-extrabold text-[#2F7D4E] shadow-xs shrink-0">{r.rewardPaid ? 'Paid ✓' : 'Tracking'}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 21. Settings & Roles (3D Claymorphic Pastel UI — Workflow & Content Preserved)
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
      <div className="rounded-[28px] bg-gradient-to-r from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-5 clay-card border border-white/80">
        <h1 className="text-2xl font-extrabold text-[#2D1F54]">School Settings, Roles & RFID Config</h1>
        <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Tenant-level branding, classes, permissions matrix & bilingual language packs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="montessori-card p-5 space-y-3.5">
          <h2 className="text-base font-extrabold text-[#2D1F54] flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl clay-icon-purple text-white flex items-center justify-center"><Settings className="w-4 h-4" /></span>
            School Profile (Tenant Branding)
          </h2>
          <div>
            <label className="text-[11px] font-extrabold text-[#5F4F83]">School Name</label>
            <input value={schoolBranding.name} onChange={(e) => setSchoolBranding({ ...schoolBranding, name: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-extrabold text-[#2D1F54] outline-none" />
          </div>
          <div>
            <label className="text-[11px] font-extrabold text-[#5F4F83]">Campus Address</label>
            <input value={schoolBranding.address} onChange={(e) => setSchoolBranding({ ...schoolBranding, address: e.target.value })} className="w-full mt-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-semibold outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-[#5F4F83]">Auto-Absent Cutoff Time</label>
              <input value={rfidCutoffTime} onChange={(e) => setRfidCutoffTime(e.target.value)} className="w-full mt-1 px-3.5 py-2.5 rounded-full bg-[#F5F1FC] clay-inset text-xs font-extrabold outline-none" />
            </div>
            <div>
              <label className="text-[11px] font-extrabold text-[#5F4F83]">Active Language Packs</label>
              <div className="mt-1 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] text-[#2B7A4B] text-xs font-extrabold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> English + தமிழ் (v1)
              </div>
            </div>
          </div>
          <button onClick={() => pushSyncToast('School tenant settings saved', 'Settings')} className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95">
            Save School Configuration
          </button>
        </div>

        <div className="montessori-card p-5 space-y-3">
          <h2 className="text-base font-extrabold text-[#2D1F54] flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl clay-icon-sky text-white flex items-center justify-center"><Radio className="w-4 h-4" /></span>
            Smart Card / RFID Readers
          </h2>
          <div className="p-3.5 rounded-[20px] bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] clay-card border border-white flex justify-between text-xs gap-2">
            <div><strong className="text-[#1E4F33]">Main Entrance Gate Reader #1</strong><div className="text-[10.5px] font-semibold text-[#2F7D4E]">Student + Staff Tap · Event Pipeline Online</div></div>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#2B7A4B] font-extrabold h-fit shadow-xs">Connected</span>
          </div>
          <div className="p-3.5 rounded-[20px] bg-[#F7F3FD] clay-inset flex justify-between text-xs gap-2">
            <div><strong className="text-[#2D1F54]">Parent Arrival WhatsApp Event</strong><div className="text-[10.5px] font-semibold text-[#64558A]">Pipeline ready · Deferred for v2 per scope</div></div>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#6D5D93] font-extrabold h-fit shadow-xs">Standby (v2)</span>
          </div>
          <div className="p-3.5 rounded-[20px] bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white flex justify-between text-xs gap-2">
            <div><strong className="text-[#4E3912]">Classes / Environments Active</strong><div className="text-[10.5px] font-semibold text-[#856527]">Toddler Nido · Casa Primary A · Casa Primary B</div></div>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#B2760E] font-extrabold h-fit shadow-xs">3 Active</span>
          </div>
        </div>
      </div>

      {/* Roles & Permissions Matrix */}
      <div className="montessori-card overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#F5EFFF] to-[#FAF6FF] border-b border-[#EBE2FA] flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl clay-icon-peach text-white flex items-center justify-center"><Shield className="w-4 h-4" /></span>
          <h2 className="text-base font-extrabold text-[#2D1F54]">API-Enforced Roles & Permissions Matrix</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] uppercase">
                <th className="py-3.5 px-4">Module</th>
              <th className="py-3.5 px-4 text-center">Principal / Admin</th>
              <th className="py-3.5 px-4 text-center">Accountant / Front Office</th>
              <th className="py-3.5 px-4 text-center">Teacher</th>
              <th className="py-3.5 px-4 text-center">Parent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EEFA]">
            {matrix.map((row) => (
              <tr key={row.module} className="hover:bg-[#FAF7FF]">
                <td className="py-3 px-4 font-extrabold text-[#2D1F54]">{row.module}</td>
                {[row.principal, row.accountant, row.teacher, row.parent].map((ok, i) => (
                  <td key={i} className="py-3 px-4 text-center">
                    {ok ? (
                      <span className="inline-flex w-6 h-6 rounded-full bg-[#ECF9F1] text-[#2B7A4B] font-extrabold items-center justify-center">✓</span>
                    ) : (
                      <span className="text-[#C8BDD9] font-bold">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
