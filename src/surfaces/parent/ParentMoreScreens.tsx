import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Gift,
  Globe,
  Heart,
  LogOut,
  MessageSquare,
  Receipt,
  Share2,
  ShieldAlert,
  Smartphone,
  User,
  Users,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { useT } from '../../i18n/translations';
import { MontessoriPhotoArt } from '../../components/shared/Visuals';
import { RsvpChoice } from '../../types';

// 7. Fee Status & Payment (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentFeesScreen: React.FC = () => {
  const { language, students, activeChildId, fees, payFeesUpi, pushSyncToast } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const childFees = fees.filter((f) => f.studentId === child.id);
  const dueFees = childFees.filter((f) => f.status === 'Due');
  const paidFees = childFees.filter((f) => f.status === 'Paid');
  const totalDue = dueFees.reduce((s, f) => s + f.amount, 0);

  const [paySheetOpen, setPaySheetOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(dueFees.map((f) => f.id));
  const [upiApp, setUpiApp] = useState<'GPay' | 'PhonePe' | 'BHIM UPI'>('GPay');
  const [receiptModal, setReceiptModal] = useState<string | null>(null);

  const openPaySheet = () => {
    setSelectedIds(dueFees.map((f) => f.id));
    setPaySheetOpen(true);
  };

  const selectedAmount = dueFees
    .filter((f) => selectedIds.includes(f.id))
    .reduce((s, f) => s + f.amount, 0);

  const handleUpiConfirm = () => {
    if (selectedIds.length === 0) return;
    const rcpt = payFeesUpi(selectedIds);
    setPaySheetOpen(false);
    setReceiptModal(rcpt);
  };

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Top Title Row */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1
            className="text-xl font-extrabold text-[#2D1F54] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('fees')}
          </h1>
          <p className="text-xs font-semibold text-[#6D5D93]">{child.name} · UPI Direct & School Cash Receipts</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center shrink-0">
          <Receipt className="w-5 h-5" />
        </span>
      </div>

      {/* Total Due 3D Claymorphic Lavender-Purple Hero Card */}
      <div className="rounded-[28px] p-5 bg-gradient-to-br from-[#9E81F6] via-[#8B68EE] to-[#7451E0] text-white clay-card border border-white/40 relative overflow-hidden">
        <div className="text-xs text-white/85 font-bold">{t('totalDue')}</div>
        <div
          className="text-3xl font-extrabold mt-1 tracking-tight drop-shadow-xs"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          {totalDue > 0 ? `₹${totalDue.toLocaleString('en-IN')}` : '₹0'}
        </div>
        <div className="text-[11px] font-semibold text-white/85 mt-1">
          {totalDue > 0 ? `${dueFees.length} pending fee head(s) · Due 15 Aug 2026` : t('allPaid')}
        </div>
        {totalDue > 0 && (
          <button
            onClick={openPaySheet}
            className="mt-4 w-full tap-target py-3.5 rounded-full clay-icon-peach text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Smartphone className="w-4 h-4" /> {t('payNowUpi')}
          </button>
        )}
      </div>

      {/* Fee Breakup List */}
      <div>
        <h2
          className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83] mb-2.5 px-0.5"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          {t('feeBreakup')}
        </h2>
        <div className="space-y-2.5">
          {dueFees.length === 0 ? (
            <div className="rounded-[22px] p-4 flex items-center gap-2.5 text-xs font-extrabold text-[#2B7A4B] bg-gradient-to-r from-[#ECF9F1] to-[#D8F2E2] clay-card border border-white">
              <CheckCircle2 className="w-4 h-4" /> All term & tuition dues are up to date!
            </div>
          ) : (
            dueFees.map((f) => (
              <div
                key={f.id}
                className="rounded-[24px] bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC] p-4 clay-card border border-white/90 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-extrabold text-[#3D2531]">{f.head} Fee</div>
                  <div className="text-[11px] font-semibold text-[#7A545E]">{f.termLabel} · Due {f.dueDate}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold text-[#D84C5B]">₹{f.amount.toLocaleString('en-IN')}</div>
                  <span className="inline-block mt-0.5 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white text-[#D84C5B] shadow-xs">
                    Due
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Payment History */}
      <div>
        <h2
          className="text-xs font-extrabold uppercase tracking-wider text-[#5F4F83] mb-2.5 px-0.5"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          {t('paymentHistory')}
        </h2>
        <div className="space-y-2.5">
          {paidFees.map((f) => (
            <div
              key={f.id}
              className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#2D1F54]">{f.head} Fee</span>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full text-white ${
                      f.mode === 'UPI' ? 'clay-icon-sky' : 'clay-icon-butter'
                    }`}
                  >
                    {f.mode === 'UPI' ? 'UPI Online' : 'Cash at School'}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-[#7A6D99] mt-1">
                  ₹{f.amount.toLocaleString('en-IN')} · Paid {f.paidDate}
                </div>
              </div>
              <button
                onClick={() => setReceiptModal(f.receiptNo || 'RCPT-2026')}
                className="px-3.5 py-2 rounded-full bg-[#F5F0FE] text-[11px] font-extrabold text-[#5B478F] clay-card active:scale-95 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#7F5CEB]" /> {t('downloadReceipt')}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* UPI Payment Sheet */}
      {paySheetOpen && (
        <div className="fixed inset-0 z-50 bg-[#2D1F54]/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#FAF6F4] w-full max-w-sm rounded-[30px] p-5 border border-white clay-card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-[#2D1F54]">Select Fee Heads (UPI)</h3>
              <button onClick={() => setPaySheetOpen(false)} className="text-xs font-extrabold text-[#6D5D93] px-3 py-1 rounded-full bg-white shadow-xs">
                Close
              </button>
            </div>
            <div className="space-y-2.5">
              {dueFees.map((f) => {
                const checked = selectedIds.includes(f.id);
                return (
                  <button
                    key={f.id}
                    onClick={() =>
                      setSelectedIds((prev) => (checked ? prev.filter((id) => id !== f.id) : [...prev, f.id]))
                    }
                    className={`w-full p-3.5 rounded-[22px] border flex items-center justify-between text-left transition-all ${
                      checked ? 'bg-white border-[#9E80F7] clay-card' : 'bg-[#F1ECFA] border-white/70 clay-inset'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          checked ? 'clay-icon-purple text-white' : 'bg-white border border-[#D4C7EC]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#2D1F54]">{f.head} Fee</div>
                        <div className="text-[10.5px] font-semibold text-[#7A6D99]">{f.termLabel}</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#2D1F54]">₹{f.amount.toLocaleString('en-IN')}</span>
                  </button>
                );
              })}
            </div>
            <div>
              <div className="text-[11px] font-extrabold text-[#5F4F83] mb-2">Choose UPI Intent App</div>
              <div className="grid grid-cols-3 gap-2">
                {(['GPay', 'PhonePe', 'BHIM UPI'] as const).map((app) => (
                  <button
                    key={app}
                    onClick={() => setUpiApp(app)}
                    className={`py-2.5 rounded-full text-xs font-extrabold transition-all ${
                      upiApp === app
                        ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
                        : 'bg-white text-[#33274D] clay-card'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
            </div>
            <button
              disabled={selectedAmount === 0}
              onClick={handleUpiConfirm}
              className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] disabled:opacity-40 text-white font-extrabold text-sm clay-pill-btn"
            >
              Pay ₹{selectedAmount.toLocaleString('en-IN')} via {upiApp}
            </button>
          </div>
        </div>
      )}

      {/* Receipt Preview Modal */}
      {receiptModal && (
        <div className="fixed inset-0 z-50 bg-[#2D1F54]/45 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xs rounded-[30px] p-5 border border-white clay-card space-y-3.5 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white flex items-center justify-center shadow-md">
              <Receipt className="w-6 h-6" />
            </div>
            <div className="font-extrabold text-base text-[#2D1F54]">Official Fee Receipt</div>
            <div className="text-xs text-[#544675] bg-[#F7F3FD] clay-inset rounded-2xl p-3.5 text-left space-y-1">
              <div>Receipt No: <strong className="text-[#2D1F54]">{receiptModal}</strong></div>
              <div>Student: <strong className="text-[#2D1F54]">{child.name}</strong> ({child.className})</div>
              <div>School: <strong className="text-[#2D1F54]">Thulir Montessori, Adyar</strong></div>
              <div>Status: <strong className="text-[#2F7D4E]">Verified & Synced</strong></div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  pushSyncToast(`Downloaded ${receiptModal}.pdf`, 'Device');
                  setReceiptModal(null);
                }}
                className="flex-1 py-2.5 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn"
              >
                Download PDF
              </button>
              <button
                onClick={() => setReceiptModal(null)}
                className="px-4 py-2.5 rounded-full bg-[#F1ECFA] text-xs font-extrabold text-[#5B478F]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 8. Gallery (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentGalleryScreen: React.FC = () => {
  const { language, students, activeChildId, albums, togglePhotoLike, pushSyncToast } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const [onlyMyChild, setOnlyMyChild] = useState(false);
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const visibleAlbums = albums.filter((a) => a.moderationStatus === 'Approved');
  const activeAlbum = visibleAlbums.find((a) => a.id === activeAlbumId);
  const activePhotos = activeAlbum
    ? activeAlbum.photos.filter((p) => !onlyMyChild || p.taggedStudentIds.includes(child.id))
    : [];

  if (activeAlbum) {
    const current = activePhotos[slideIdx] || activePhotos[0];
    return (
      <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
        <div className="rounded-[24px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3 clay-card border border-white/80 flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setActiveAlbumId(null);
              setSlideIdx(0);
            }}
            className="flex items-center gap-2 text-xs font-extrabold text-[#2D1F54] min-w-0"
          >
            <span className="w-9 h-9 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </span>
            <span className="truncate">{activeAlbum.title}</span>
          </button>
          <span className="text-[11px] font-extrabold text-[#5B478F] bg-white/90 px-2.5 py-1 rounded-full shrink-0 shadow-xs">
            {activePhotos.length > 0 ? `${slideIdx + 1} / ${activePhotos.length}` : '0'}
          </span>
        </div>

        {current ? (
          <div className="rounded-[28px] bg-white p-3.5 clay-card border border-white space-y-3">
            <div className="rounded-[22px] overflow-hidden shadow-xs">
              <MontessoriPhotoArt theme={current.theme} isVideo={current.isVideo} className="h-64 w-full" />
            </div>
            <div className="px-1">
              <p className="text-sm font-extrabold text-[#2D1F54]">{current.caption}</p>
              <p className="text-[11px] font-semibold text-[#7A6D99] mt-0.5">
                {activeAlbum.className} · {activeAlbum.date} · {activeAlbum.uploadedBy}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2.5 border-t border-[#F4EFFB]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePhotoLike(activeAlbum.id, current.id)}
                  className={`tap-target px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition-all ${
                    current.likedByParent
                      ? 'clay-icon-peach text-white'
                      : 'bg-[#FAF6F4] text-[#64558A] clay-card'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${current.likedByParent ? 'fill-white' : ''}`} />
                  {current.likes}
                </button>
                <button
                  onClick={() => pushSyncToast('Saved high-res memory to device', 'Gallery')}
                  className="tap-target px-4 py-2 rounded-full bg-[#EEF6FF] text-xs font-extrabold text-[#24598A] clay-card active:scale-95 flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-[#4695E6]" /> Save
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="w-10 h-10 rounded-full bg-[#F5F0FE] disabled:opacity-35 text-[#5B478F] clay-card flex items-center justify-center active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={slideIdx >= activePhotos.length - 1}
                  onClick={() => setSlideIdx((i) => Math.min(activePhotos.length - 1, i + 1))}
                  className="w-10 h-10 rounded-full bg-[#F5F0FE] disabled:opacity-35 text-[#5B478F] clay-card flex items-center justify-center active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] bg-white p-6 text-center text-xs font-semibold text-[#6D5D93] clay-card border border-white">
            No photos tagged specifically for {child.name} in this album. Turn off “Only my child” to view whole class.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-4 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1
            className="text-xl font-extrabold text-[#2D1F54] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('gallery')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] mt-0.5">Classroom moments & memories</p>
        </div>
        <button
          onClick={() => setOnlyMyChild((v) => !v)}
          className={`px-3.5 py-2 rounded-full text-[11px] font-extrabold transition-all active:scale-95 shrink-0 ${
            onlyMyChild
              ? 'bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white clay-pill-btn'
              : 'bg-white text-[#33274D] clay-card'
          }`}
        >
          {onlyMyChild ? `Only ${child.name.split(' ')[0]}` : 'Whole Class'}
        </button>
      </div>

      {/* Album Cards */}
      <div className="grid grid-cols-1 gap-3.5">
        {visibleAlbums.map((alb, idx) => {
          const filtered = alb.photos.filter((p) => !onlyMyChild || p.taggedStudentIds.includes(child.id));
          const pillStyle = idx % 2 === 0 ? 'clay-icon-purple' : 'clay-icon-sky';
          return (
            <button
              key={alb.id}
              onClick={() => {
                setActiveAlbumId(alb.id);
                setSlideIdx(0);
              }}
              className="rounded-[28px] bg-white p-3.5 text-left clay-card clay-card-hover border border-white space-y-3"
            >
              <div className="rounded-[22px] overflow-hidden shadow-xs">
                <MontessoriPhotoArt theme={alb.photos[0]?.theme || 'wood'} isVideo={alb.photos[0]?.isVideo} className="h-36 w-full" />
              </div>
              <div className="flex items-center justify-between px-1 gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#2D1F54] truncate">{alb.title}</div>
                  <div className="text-[11px] font-semibold text-[#7A6D99]">{alb.date} · {alb.className}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10.5px] font-extrabold text-white shrink-0 ${pillStyle}`}>
                  {filtered.length} media
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 9. Notices & Circulars (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentNoticesScreen: React.FC = () => {
  const { language, notices, markNoticeRead, setParentScreen } = useApp();
  const t = useT(language);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = notices.find((n) => n.id === selectedId);

  const categoryStyle = (cat: string) => {
    switch (cat) {
      case 'Holiday':
        return { card: 'bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6]', pill: 'clay-icon-butter' };
      case 'Fee':
        return { card: 'bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC]', pill: 'clay-icon-peach' };
      case 'Event':
        return { card: 'bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC]', pill: 'clay-icon-purple' };
      default:
        return { card: 'bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE]', pill: 'clay-icon-sky' };
    }
  };

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Top Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => (selected ? setSelectedId(null) : setParentScreen('more'))}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('noticesCirculars')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">
            Official school inbox · Synced with WhatsApp
          </p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center shrink-0">
          <Bell className="w-4 h-4" />
        </span>
      </div>

      {selected ? (
        <div className="rounded-[26px] bg-white p-5 clay-card border border-white space-y-3.5">
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold text-white ${categoryStyle(selected.category).pill}`}>
              {selected.category}
            </span>
            <span className="text-[11px] font-bold text-[#7A6D99] bg-[#F5F1FC] px-2.5 py-1 rounded-full">
              {selected.date}
            </span>
          </div>
          <h2
            className="text-lg font-extrabold text-[#2D1F54] leading-snug"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {language === 'ta' ? selected.titleTa : selected.title}
          </h2>
          <p className="text-xs font-medium text-[#544675] leading-relaxed">
            {language === 'ta' ? selected.bodyTa : selected.body}
          </p>
          {selected.attachmentName && (
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F5EFFF] clay-inset text-xs font-bold text-[#33274D]">
              <span className="w-8 h-8 rounded-xl clay-icon-purple text-white flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </span>
              <span className="truncate">{selected.attachmentName}</span>
            </div>
          )}
          {selected.whatsappSent && (
            <div className="text-[11px] font-bold text-[#2F7D4E] bg-[#EBF7EF] px-3 py-2 rounded-2xl flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 shrink-0" /> Also delivered to your registered WhatsApp
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => {
            const st = categoryStyle(n.category);
            return (
              <button
                key={n.id}
                onClick={() => {
                  markNoticeRead(n.id);
                  setSelectedId(n.id);
                }}
                className={`w-full text-left rounded-[24px] ${st.card} p-4 clay-card clay-card-hover active:scale-[0.99] border border-white/90 space-y-2`}
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold text-white ${st.pill}`}>
                    {n.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {!n.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#FF8B8B] to-[#EE5D6C] ring-2 ring-white shadow-xs" />
                    )}
                    <span className="text-[11px] font-bold text-[#6D5D93] bg-white/75 px-2.5 py-0.5 rounded-full">
                      {n.date}
                    </span>
                  </div>
                </div>
                <div className="text-sm font-extrabold text-[#2D1F54] leading-snug">
                  {language === 'ta' ? n.titleTa : n.title}
                </div>
                <p className="text-xs font-medium text-[#5C4D7D] line-clamp-2 leading-relaxed">
                  {language === 'ta' ? n.bodyTa : n.body}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

// 10. Events Calendar & RSVP (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentEventsScreen: React.FC = () => {
  const { language, events, updateEventRsvp, setParentScreen } = useApp();
  const t = useT(language);

  const cardThemes = [
    { bg: 'bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6]', pill: 'clay-icon-butter' },
    { bg: 'bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC]', pill: 'clay-icon-purple' },
    { bg: 'bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC]', pill: 'clay-icon-peach' },
    { bg: 'bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE]', pill: 'clay-icon-sky' },
  ];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setParentScreen('home')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('eventsRsvp')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">
            Confirm attendance in 1 tap — no phone calls
          </p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-butter text-white flex items-center justify-center shrink-0">
          <Calendar className="w-4 h-4" />
        </span>
      </div>

      <div className="space-y-3.5">
        {events.map((ev, idx) => {
          const theme = cardThemes[idx % cardThemes.length];
          return (
            <div
              key={ev.id}
              className={`rounded-[26px] ${theme.bg} p-4 clay-card border border-white/90 space-y-3`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold text-white ${theme.pill}`}>
                    {ev.date} · {ev.time}
                  </span>
                  <h3
                    className="text-[15px] font-extrabold text-[#2D1F54] leading-snug pt-0.5"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
                  >
                    {language === 'ta' ? ev.titleTa : ev.title}
                  </h3>
                  <div className="text-[11px] font-bold text-[#64558A]">📍 {ev.venue}</div>
                </div>
                {ev.parentRsvp && (
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-xs border border-white shrink-0 ${
                      ev.parentRsvp === 'Attending'
                        ? 'bg-white text-[#2F7D4E]'
                        : ev.parentRsvp === 'Maybe'
                        ? 'bg-white text-[#C28412]'
                        : 'bg-white text-[#D94D5C]'
                    }`}
                  >
                    {ev.parentRsvp}
                  </span>
                )}
              </div>

              <p className="text-xs font-medium text-[#544675] leading-relaxed">{ev.description}</p>

              {ev.rsvpEnabled && (
                <div className="space-y-2.5 pt-2.5 border-t border-white/70">
                  <div className="grid grid-cols-3 gap-2">
                    {(['Attending', 'Maybe', 'Not Attending'] as RsvpChoice[]).map((choice) => {
                      const active = ev.parentRsvp === choice;
                      const activeClass =
                        choice === 'Attending'
                          ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white clay-pill-btn border-transparent'
                          : choice === 'Maybe'
                          ? 'clay-icon-butter text-white border-transparent'
                          : 'clay-icon-peach text-white border-transparent';
                      return (
                        <button
                          key={choice}
                          onClick={() => updateEventRsvp(ev.id, choice, ev.parentGuests || 1)}
                          className={`py-2.5 px-2 rounded-full text-[11px] font-extrabold border active:scale-95 transition-all ${
                            active
                              ? activeClass
                              : 'bg-white/95 text-[#33274D] border-white clay-card'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                  {ev.allowGuests && ev.parentRsvp === 'Attending' && (
                    <div className="flex items-center justify-between bg-white/75 clay-inset px-3.5 py-2 rounded-full text-xs">
                      <span className="font-bold text-[#33274D]">Family Guests (+1/+2)</span>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => updateEventRsvp(ev.id, 'Attending', Math.max(1, ev.parentGuests - 1))}
                          className="w-7 h-7 rounded-full bg-white clay-card font-extrabold text-[#5B478F] flex items-center justify-center active:scale-95"
                        >
                          -
                        </button>
                        <span className="font-extrabold text-[#2D1F54] w-4 text-center">{ev.parentGuests}</span>
                        <button
                          onClick={() => updateEventRsvp(ev.id, 'Attending', Math.min(5, ev.parentGuests + 1))}
                          className="w-7 h-7 rounded-full bg-white clay-card font-extrabold text-[#5B478F] flex items-center justify-center active:scale-95"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 11. Parent Conference Records (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentConferencesScreen: React.FC = () => {
  const { language, students, activeChildId, conferences, requestConference, setParentScreen } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const myConfs = conferences.filter((c) => c.studentId === child.id);

  const [showRequest, setShowRequest] = useState(false);
  const [slotDate, setSlotDate] = useState('2026-08-14');
  const [slotTime, setSlotTime] = useState('01:30 PM');
  const [note, setNote] = useState('');

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setParentScreen('more')}
            className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1
              className="text-base font-extrabold text-[#2D1F54] leading-tight truncate"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
            >
              {t('conferences')}
            </h1>
            <p className="text-[11px] font-semibold text-[#5C498B] truncate">Meeting notes & action items</p>
          </div>
        </div>
        <button
          onClick={() => setShowRequest((v) => !v)}
          className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#9E80F7] to-[#7C5CE6] text-white text-xs font-extrabold clay-pill-btn active:scale-95 transition-transform shrink-0"
        >
          + Request
        </button>
      </div>

      {showRequest && (
        <div className="rounded-[26px] bg-white p-4 clay-card border border-white space-y-3">
          <div className="text-xs font-extrabold text-[#2D1F54]">Request a Parent-Teacher Meeting</div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={slotDate}
              onChange={(e) => setSlotDate(e.target.value)}
              className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold text-[#33274D] outline-none"
            />
            <select
              value={slotTime}
              onChange={(e) => setSlotTime(e.target.value)}
              className="px-3 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-bold text-[#33274D] outline-none"
            >
              <option>01:30 PM</option>
              <option>02:00 PM</option>
              <option>03:00 PM</option>
            </select>
          </div>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Topic you'd like to discuss (optional)"
            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-medium text-[#33274D] outline-none"
          />
          <button
            onClick={() => {
              requestConference(child.id, slotDate, slotTime, note);
              setShowRequest(false);
              setNote('');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn active:scale-95 transition-transform"
          >
            Submit Request to Guide
          </button>
        </div>
      )}

      <div className="space-y-3.5">
        {myConfs.map((c) => {
          const cardBg =
            c.status === 'Completed'
              ? 'bg-white'
              : c.status === 'Scheduled'
              ? 'bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE]'
              : 'bg-gradient-to-br from-[#FFF9E6] to-[#FDEEC6]';
          const badgeClass =
            c.status === 'Completed'
              ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white'
              : c.status === 'Scheduled'
              ? 'clay-icon-sky text-white'
              : 'clay-icon-butter text-white';

          return (
            <div key={c.id} className={`rounded-[26px] ${cardBg} p-4 clay-card border border-white/90 space-y-2.5`}>
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-[#2D1F54]">{c.date} · {c.time}</div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold shadow-xs ${badgeClass}`}>
                  {c.status}
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#6D5D93]">With {c.teacherName}</div>
              <p className="text-xs font-medium text-[#33274D] bg-[#F7F3FD]/90 clay-inset rounded-2xl p-3 leading-relaxed">
                {c.notes}
              </p>
              {c.actionItems.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-extrabold text-[#2F7D4E]">Action Items</div>
                  {c.actionItems.map((item, idx) => (
                    <div key={idx} className="text-xs font-medium text-[#33274D] flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3E9D62] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 12. Referral Program (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentReferralScreen: React.FC = () => {
  const { language, referrals, setParentScreen, pushSyncToast } = useApp();
  const t = useT(language);
  const myRefs = referrals.filter((r) => r.referrerName === 'Karthik Subramanian');
  const earned = myRefs.filter((r) => r.status === 'Enrolled').reduce((s, r) => s + r.rewardAmount, 0);

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setParentScreen('more')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('referEarn')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Invite friends to Thulir Montessori</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-peach text-white flex items-center justify-center shrink-0">
          <Gift className="w-4 h-4" />
        </span>
      </div>

      {/* Hero Blush/Butter 3D Clay Reward Card */}
      <div className="rounded-[28px] p-5 bg-gradient-to-br from-[#FFEBF0] via-[#FFF4E8] to-[#FEF6DC] clay-card border border-white text-center space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl clay-icon-peach text-white flex items-center justify-center">
          <Gift className="w-7 h-7" />
        </div>
        <h2
          className="text-lg font-extrabold text-[#2D1F54]"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
        >
          Earn ₹2,500 Term Credit
        </h2>
        <p className="text-xs font-medium text-[#64558A]">
          For every family you refer who enrolls at Thulir Montessori.
        </p>
        <div className="bg-white/95 rounded-full py-2.5 px-4 border-2 border-dashed border-[#C7A9F5] font-mono text-sm font-extrabold text-[#33274D] tracking-wider clay-inset">
          THULIR-KARTHIK26
        </div>
        <button
          onClick={() => pushSyncToast('Opened WhatsApp share sheet with referral link!', 'WhatsApp')}
          className="w-full tap-target py-3.5 rounded-full bg-gradient-to-b from-[#34D873] to-[#1DB954] text-white font-extrabold text-xs flex items-center justify-center gap-2 active:scale-95 transition-transform"
          style={{
            boxShadow: '0 6px 14px -2px rgba(29, 185, 84, 0.38), inset 0 2px 2px rgba(255,255,255,0.4)',
          }}
        >
          <Share2 className="w-4 h-4" /> Share Link on WhatsApp
        </button>
      </div>

      {/* 3 Pastel 3D Clay KPI Tiles (Lavender, Sky, Peach) */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-[22px] bg-gradient-to-b from-[#F5EFFF] to-[#EAE0FC] p-3 clay-card border border-white/90">
          <div className="text-lg font-extrabold text-[#2D1F54]">{myRefs.length}</div>
          <div className="text-[10.5px] text-[#6D5D93] font-bold">Sent</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-b from-[#EFF7FF] to-[#DFEEFE] p-3 clay-card border border-white/90">
          <div className="text-lg font-extrabold text-[#2F7D4E]">{myRefs.filter((r) => r.status === 'Enrolled').length}</div>
          <div className="text-[10.5px] text-[#4C688A] font-bold">Enrolled</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-b from-[#FFF2ED] to-[#FCE4DC] p-3 clay-card border border-white/90">
          <div className="text-lg font-extrabold text-[#D8516B]">₹{earned.toLocaleString('en-IN')}</div>
          <div className="text-[10.5px] text-[#8E5663] font-bold">Earned</div>
        </div>
      </div>

      {/* Referral Tracking List */}
      <div className="space-y-2.5">
        {myRefs.map((r) => (
          <div
            key={r.id}
            className="rounded-[22px] bg-white p-3.5 clay-card border border-white flex items-center justify-between gap-2"
          >
            <div>
              <div className="text-xs font-extrabold text-[#2D1F54]">{r.referredName}</div>
              <div className="text-[11px] font-semibold text-[#7A6D99]">Referred on {r.date}</div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-extrabold shadow-xs ${
                r.status === 'Enrolled'
                  ? 'bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white'
                  : 'clay-icon-butter text-white'
              }`}
            >
              {r.status} {r.rewardPaid ? '· Credited' : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 13. Profile & Settings + More Hub (3D Claymorphic Pastel UI — Content & Workflows Preserved)
export const ParentMoreMenuScreen: React.FC = () => {
  const { language, setParentScreen, notices, students, activeChildId } = useApp();
  const t = useT(language);
  const unread = notices.filter((n) => !n.read).length;
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const childAvatarSrc = child.id === 'stu-2' ? '/avatar-meera.png' : '/avatar-aarav.png';

  const items = [
    {
      id: 'notices',
      label: t('noticesCirculars'),
      desc: 'Official circulars & WhatsApp copies',
      icon: Bell,
      badge: unread ? `${unread} new` : undefined,
      cardBg: 'bg-gradient-to-r from-[#FFF2ED] to-[#FCE4DC]',
      iconClass: 'clay-icon-peach',
      chevronBg: 'bg-white/85 text-[#D95B48]',
    },
    {
      id: 'events',
      label: t('eventsRsvp'),
      desc: 'Upcoming events & family RSVP',
      icon: Calendar,
      cardBg: 'bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6]',
      iconClass: 'clay-icon-butter',
      chevronBg: 'bg-white/85 text-[#C28412]',
    },
    {
      id: 'portfolio',
      label: t('childPortfolio'),
      desc: 'Observations & milestone badges',
      icon: Award,
      cardBg: 'bg-gradient-to-r from-[#F5EFFF] to-[#EAE0FC]',
      iconClass: 'clay-icon-purple',
      chevronBg: 'bg-white/85 text-[#6D4BD8]',
    },
    {
      id: 'conferences',
      label: t('conferences'),
      desc: 'Meeting history & request slot',
      icon: Users,
      cardBg: 'bg-gradient-to-r from-[#EFF7FF] to-[#DFEEFE]',
      iconClass: 'clay-icon-sky',
      chevronBg: 'bg-white/85 text-[#2E7AD1]',
    },
    {
      id: 'referral',
      label: t('referEarn'),
      desc: 'Share code & earn fee credits',
      icon: Gift,
      cardBg: 'bg-gradient-to-r from-[#FFEBF0] to-[#FADCE4]',
      iconClass: 'clay-icon-peach',
      chevronBg: 'bg-white/85 text-[#D8516B]',
    },
    {
      id: 'profile',
      label: t('profileSettings'),
      desc: 'Medical info, language & logout',
      icon: User,
      cardBg: 'bg-white',
      iconClass: 'clay-icon-purple',
      chevronBg: 'bg-[#F3EEFF] text-[#6D4BD8]',
    },
  ];

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Header Banner */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] px-4 py-3.5 clay-card border border-white/80 flex items-center justify-between gap-3">
        <div>
          <h1
            className="text-xl font-extrabold text-[#2D1F54] leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('more')}
          </h1>
          <p className="text-xs font-semibold text-[#5C498B] mt-0.5">Everything else in 1 tap</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/90 p-1 clay-card shrink-0 overflow-hidden flex items-end justify-center border-2 border-white">
          <img src={childAvatarSrc} alt={child.name} className="w-11 h-11 object-contain" />
        </div>
      </div>

      {/* 3D Claymorphic Pastel Menu Cards */}
      <div className="space-y-3">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <button
              key={it.id}
              onClick={() => setParentScreen(it.id)}
              className={`w-full rounded-[24px] ${it.cardBg} p-3.5 flex items-center justify-between gap-2.5 clay-card clay-card-hover active:scale-[0.99] border border-white/90`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`w-11 h-11 rounded-2xl ${it.iconClass} text-white flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div className="text-left min-w-0">
                  <div className="text-sm font-extrabold text-[#33274D] truncate">{it.label}</div>
                  <div className="text-[11px] font-semibold text-[#64558A] truncate">{it.desc}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {it.badge && (
                  <span className="px-2.5 py-1 rounded-full bg-gradient-to-b from-[#FF8B8B] to-[#EE5D6C] text-white text-[10px] font-extrabold shadow-xs border border-white">
                    {it.badge}
                  </span>
                )}
                <span className={`w-8 h-8 rounded-full ${it.chevronBg} flex items-center justify-center shadow-xs`}>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ParentProfileSettingsScreen: React.FC = () => {
  const {
    language,
    setLanguage,
    students,
    activeChildId,
    setParentLoggedIn,
    setParentScreen,
    submitProfileChangeRequest,
    profileChangeRequests,
  } = useApp();
  const t = useT(language);
  const child = students.find((s) => s.id === activeChildId) || students[0];
  const childAvatarSrc = child.id === 'stu-2' ? '/avatar-meera.png' : '/avatar-aarav.png';
  const [editSection, setEditSection] = useState<'Family & Guardian' | 'Medical & Allergies' | null>(null);
  const [editText, setEditText] = useState('');
  const [notifDaily, setNotifDaily] = useState(true);
  const [notifFees, setNotifFees] = useState(true);

  return (
    <div className="min-h-full bg-[#FAF6F4] px-4 pt-4 pb-6 space-y-4">
      {/* Claymorphic Lavender Header */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#C7B3F5] via-[#D8CAFA] to-[#ECE4FD] p-3.5 clay-card border border-white/80 flex items-center gap-3">
        <button
          onClick={() => setParentScreen('more')}
          className="w-10 h-10 rounded-full bg-white/95 clay-card flex items-center justify-center text-[#5B478F] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1
            className="text-lg font-extrabold text-[#2D1F54] leading-tight truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {t('profileSettings')}
          </h1>
          <p className="text-[11px] font-semibold text-[#5C498B] truncate">Digital Student Profile & Preferences</p>
        </div>
        <span className="w-10 h-10 rounded-2xl clay-icon-purple text-white flex items-center justify-center shrink-0">
          <User className="w-4 h-4" />
        </span>
      </div>

      {/* Child Profile — Pastel Lavender 3D Clay Card with 3D Portrait */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#F5EFFF] to-[#EAE0FC] p-4 clay-card border border-white/90 flex items-center gap-3.5">
        <div className="w-16 h-16 rounded-2xl bg-white/95 clay-card p-1 flex items-end justify-center overflow-hidden shrink-0 border-2 border-white">
          <img src={childAvatarSrc} alt={child.name} className="w-14 h-14 object-contain" />
        </div>
        <div className="min-w-0">
          <div
            className="font-extrabold text-base text-[#2D1F54] truncate"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Noto Sans Tamil', sans-serif" }}
          >
            {child.name}
          </div>
          <div className="text-xs font-semibold text-[#64558A] mt-0.5">{child.className} · DOB: {child.dob}</div>
          <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-white text-[10.5px] font-extrabold text-[#2F7D4E] shadow-xs">
            Smart Card: {child.rfidCardId}
          </span>
        </div>
      </div>

      {/* Language Toggle (First-class English / Tamil) */}
      <div className="rounded-[24px] bg-white p-4 clay-card border border-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl clay-icon-sky text-white flex items-center justify-center shrink-0">
            <Globe className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2D1F54]">App Language / மொழி</div>
            <div className="text-[10.5px] font-semibold text-[#7A6D99]">Switches entire app instantly</div>
          </div>
        </div>
        <div className="inline-flex rounded-full bg-[#EFEAFA] p-1 clay-inset shrink-0">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
              language === 'en' ? 'bg-white text-[#33274D] clay-card' : 'text-[#6D5D93]'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
              language === 'ta' ? 'bg-white text-[#33274D] clay-card' : 'text-[#6D5D93]'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Family & Guardian — Pastel Sky 3D Clay Card */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#EFF7FF] to-[#DFEEFE] p-4 clay-card border border-white/90 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="text-xs font-extrabold text-[#243B5E]">Family & Guardian Details</div>
          <button
            onClick={() => {
              setEditSection('Family & Guardian');
              setEditText(child.address);
            }}
            className="px-3 py-1 rounded-full bg-white text-[11px] font-extrabold text-[#6D4BD8] shadow-xs active:scale-95"
          >
            Request Edit
          </button>
        </div>
        <div className="text-xs font-medium text-[#465E82] space-y-1">
          <div>Primary: <strong className="text-[#243B5E]">{child.guardianName}</strong> ({child.guardianRelation})</div>
          <div>Phone: <strong className="text-[#243B5E]">+91 {child.parentPhone}</strong></div>
          <div>Secondary: {child.secondaryContact}</div>
          <div>Address: {child.address}</div>
        </div>
      </div>

      {/* Medical Records & Allergies — Pastel Peach 3D Clay Card */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#FFF2ED] to-[#FCE4DC] p-4 clay-card border border-white/90 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="text-xs font-extrabold text-[#3D2531] flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl clay-icon-peach text-white flex items-center justify-center">
              <ShieldAlert className="w-3.5 h-3.5" />
            </span>
            Medical & Allergies
          </div>
          <button
            onClick={() => {
              setEditSection('Medical & Allergies');
              setEditText(child.allergies);
            }}
            className="px-3 py-1 rounded-full bg-white text-[11px] font-extrabold text-[#D8516B] shadow-xs active:scale-95"
          >
            Request Update
          </button>
        </div>
        <div className="text-xs font-medium text-[#754B55] space-y-1">
          <div>Blood Group: <strong className="text-[#3D2531]">{child.bloodGroup}</strong></div>
          <div>Allergies: <strong className="text-[#C83B4A]">{child.allergies}</strong></div>
          <div>Notes: {child.medicalNotes}</div>
        </div>
      </div>

      {editSection && (
        <div className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-2.5">
          <div className="text-xs font-extrabold text-[#2D1F54]">Request Admin Verification — {editSection}</div>
          <textarea
            rows={2}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full p-3 rounded-2xl bg-[#F5F1FC] clay-inset text-xs font-medium text-[#33274D] outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                submitProfileChangeRequest(child.id, editSection, editText);
                setEditSection(null);
              }}
              className="flex-1 py-2.5 rounded-full bg-gradient-to-b from-[#65C486] to-[#3E9D62] text-white text-xs font-extrabold clay-pill-btn"
            >
              Send for Admin Approval
            </button>
            <button onClick={() => setEditSection(null)} className="px-4 py-2.5 rounded-full bg-[#EFEAFA] text-xs font-extrabold text-[#5B478F]">
              Cancel
            </button>
          </div>
        </div>
      )}

      {profileChangeRequests.length > 0 && (
        <div className="rounded-[20px] p-3.5 bg-gradient-to-r from-[#FFF9E6] to-[#FDEEC6] clay-card border border-white text-[11px] text-[#9E6B0C] font-bold">
          ⏳ {profileChangeRequests.length} pending profile edit request(s) awaiting Admin verification.
        </div>
      )}

      {/* Notification Preferences */}
      <div className="rounded-[24px] bg-white p-4 clay-card border border-white space-y-2.5">
        <div className="text-xs font-extrabold text-[#2D1F54]">Notification Preferences</div>
        <label className="flex items-center justify-between text-xs font-semibold text-[#64558A]">
          <span>Daily Activity & Observation Sync</span>
          <input type="checkbox" checked={notifDaily} onChange={(e) => setNotifDaily(e.target.checked)} className="accent-[#7F5CEB] w-4 h-4" />
        </label>
        <label className="flex items-center justify-between text-xs font-semibold text-[#64558A]">
          <span>WhatsApp Fee & Event Reminders</span>
          <input type="checkbox" checked={notifFees} onChange={(e) => setNotifFees(e.target.checked)} className="accent-[#7F5CEB] w-4 h-4" />
        </label>
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          setParentLoggedIn(false);
          setParentScreen('login');
        }}
        className="w-full tap-target py-3.5 rounded-full clay-icon-peach text-white font-extrabold text-xs flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        <LogOut className="w-4 h-4" /> {t('logout')} (Test OTP Login Screen)
      </button>
    </div>
  );
};
