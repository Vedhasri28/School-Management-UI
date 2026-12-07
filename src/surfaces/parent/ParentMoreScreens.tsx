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

// 7. Fee Status & Payment (UPI only + Cash recorded at school)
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div>
        <h1 className="font-display text-xl font-bold text-[#2C241E]">{t('fees')}</h1>
        <p className="text-xs text-[#6B5E54]">{child.name} · UPI Direct & School Cash Receipts</p>
      </div>

      {/* Total Due Hero */}
      <div className="rounded-3xl p-5 bg-gradient-to-br from-[#2C241E] to-[#4A3B31] text-white shadow-md">
        <div className="text-xs text-[#E4D7C8] font-medium">{t('totalDue')}</div>
        <div className="font-display text-3xl font-bold mt-1">
          {totalDue > 0 ? `₹${totalDue.toLocaleString('en-IN')}` : '₹0'}
        </div>
        <div className="text-[11px] text-[#D7C7B5] mt-1">
          {totalDue > 0 ? `${dueFees.length} pending fee head(s) · Due 15 Aug 2026` : t('allPaid')}
        </div>
        {totalDue > 0 && (
          <button
            onClick={openPaySheet}
            className="mt-4 w-full tap-target py-3 rounded-2xl bg-[#C86446] hover:bg-[#B25236] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.99]"
          >
            <Smartphone className="w-4 h-4" /> {t('payNowUpi')}
          </button>
        )}
      </div>

      {/* Fee Breakup List */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B5E54] mb-2">{t('feeBreakup')}</h2>
        <div className="space-y-2">
          {dueFees.length === 0 ? (
            <div className="montessori-card rounded-2xl p-4 flex items-center gap-2.5 text-xs font-semibold text-[#326141] bg-[#E9F4EC]">
              <CheckCircle2 className="w-4 h-4" /> All term & tuition dues are up to date!
            </div>
          ) : (
            dueFees.map((f) => (
              <div key={f.id} className="montessori-card rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#2C241E]">{f.head} Fee</div>
                  <div className="text-[11px] text-[#6B5E54]">{f.termLabel} · Due {f.dueDate}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-[#C86446]">₹{f.amount.toLocaleString('en-IN')}</div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCECE9] text-[#B34331]">Due</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Payment History */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B5E54] mb-2">{t('paymentHistory')}</h2>
        <div className="space-y-2">
          {paidFees.map((f) => (
            <div key={f.id} className="montessori-card rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#2C241E]">{f.head} Fee</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      f.mode === 'UPI' ? 'bg-[#EBF4F9] text-[#2F6686]' : 'bg-[#FDF5E2] text-[#A46B0E]'
                    }`}
                  >
                    {f.mode === 'UPI' ? 'UPI Online' : 'Cash at School'}
                  </span>
                </div>
                <div className="text-[11px] text-[#6B5E54] mt-0.5">
                  ₹{f.amount.toLocaleString('en-IN')} · Paid {f.paidDate}
                </div>
              </div>
              <button
                onClick={() => setReceiptModal(f.receiptNo || 'RCPT-2026')}
                className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-[11px] font-bold text-[#2C241E] flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5 text-[#C86446]" /> {t('downloadReceipt')}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* UPI Payment Sheet */}
      {paySheetOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#FAF7F2] w-full max-w-sm rounded-3xl p-5 border border-[#EAE1D3] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#2C241E]">Select Fee Heads (UPI)</h3>
              <button onClick={() => setPaySheetOpen(false)} className="text-xs font-bold text-[#6B5E54]">Close</button>
            </div>
            <div className="space-y-2">
              {dueFees.map((f) => {
                const checked = selectedIds.includes(f.id);
                return (
                  <button
                    key={f.id}
                    onClick={() =>
                      setSelectedIds((prev) => (checked ? prev.filter((id) => id !== f.id) : [...prev, f.id]))
                    }
                    className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left ${
                      checked ? 'bg-white border-[#C86446]' : 'bg-[#F4EFE6] border-[#EAE1D3]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center ${
                          checked ? 'bg-[#C86446] text-white' : 'border border-[#9A8D82]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#2C241E]">{f.head} Fee</div>
                        <div className="text-[10px] text-[#6B5E54]">{f.termLabel}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#2C241E]">₹{f.amount.toLocaleString('en-IN')}</span>
                  </button>
                );
              })}
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#6B5E54] mb-1.5">Choose UPI Intent App</div>
              <div className="grid grid-cols-3 gap-2">
                {(['GPay', 'PhonePe', 'BHIM UPI'] as const).map((app) => (
                  <button
                    key={app}
                    onClick={() => setUpiApp(app)}
                    className={`py-2.5 rounded-xl text-xs font-bold border ${
                      upiApp === app ? 'bg-[#2C241E] text-white border-[#2C241E]' : 'bg-white text-[#2C241E] border-[#EAE1D3]'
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
              className="w-full tap-target py-3.5 rounded-2xl bg-[#4A7C59] disabled:opacity-40 text-white font-bold text-sm"
            >
              Pay ₹{selectedAmount.toLocaleString('en-IN')} via {upiApp}
            </button>
          </div>
        </div>
      )}

      {/* Receipt Preview Modal */}
      {receiptModal && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xs rounded-3xl p-5 border border-[#EAE1D3] space-y-3 text-center shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E9F4EC] text-[#4A7C59] flex items-center justify-center">
              <Receipt className="w-6 h-6" />
            </div>
            <div className="font-display font-bold text-base text-[#2C241E]">Official Fee Receipt</div>
            <div className="text-xs text-[#6B5E54] bg-[#FAF7F2] rounded-xl p-3 text-left space-y-1">
              <div>Receipt No: <strong>{receiptModal}</strong></div>
              <div>Student: <strong>{child.name}</strong> ({child.className})</div>
              <div>School: <strong>Thulir Montessori, Adyar</strong></div>
              <div>Status: <strong className="text-[#4A7C59]">Verified & Synced</strong></div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  pushSyncToast(`Downloaded ${receiptModal}.pdf`, 'Device');
                  setReceiptModal(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#C86446] text-white text-xs font-bold"
              >
                Download PDF
              </button>
              <button
                onClick={() => setReceiptModal(null)}
                className="px-4 py-2.5 rounded-xl bg-[#F4EFE6] text-xs font-bold text-[#2C241E]"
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

// 8. Gallery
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
      <div className="px-4 pt-4 pb-6 space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              setActiveAlbumId(null);
              setSlideIdx(0);
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-[#2C241E]"
          >
            <ArrowLeft className="w-4 h-4" /> {activeAlbum.title}
          </button>
          <span className="text-[11px] font-semibold text-[#6B5E54]">
            {activePhotos.length > 0 ? `${slideIdx + 1} / ${activePhotos.length}` : '0'}
          </span>
        </div>

        {current ? (
          <div className="montessori-card rounded-3xl p-3 space-y-3">
            <MontessoriPhotoArt theme={current.theme} isVideo={current.isVideo} className="h-64 w-full" />
            <div className="px-1">
              <p className="text-sm font-bold text-[#2C241E]">{current.caption}</p>
              <p className="text-[11px] text-[#6B5E54] mt-0.5">
                {activeAlbum.className} · {activeAlbum.date} · {activeAlbum.uploadedBy}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F0E8DC]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePhotoLike(activeAlbum.id, current.id)}
                  className={`tap-target px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                    current.likedByParent
                      ? 'bg-[#FCECE9] text-[#C86446] border-[#F2C9BC]'
                      : 'bg-[#FAF7F2] text-[#6B5E54] border-[#EAE1D3]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${current.likedByParent ? 'fill-[#C86446]' : ''}`} />
                  {current.likes}
                </button>
                <button
                  onClick={() => pushSyncToast('Saved high-res memory to device', 'Gallery')}
                  className="tap-target px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-bold text-[#2C241E] flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-[#4A7C59]" /> Save
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="w-10 h-10 rounded-xl bg-[#F4EFE6] disabled:opacity-35 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={slideIdx >= activePhotos.length - 1}
                  onClick={() => setSlideIdx((i) => Math.min(activePhotos.length - 1, i + 1))}
                  className="w-10 h-10 rounded-xl bg-[#F4EFE6] disabled:opacity-35 flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="montessori-card rounded-2xl p-6 text-center text-xs text-[#6B5E54]">
            No photos tagged specifically for {child.name} in this album. Turn off “Only my child” to view whole class.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[#2C241E]">{t('gallery')}</h1>
          <p className="text-xs text-[#6B5E54]">Classroom moments & memories</p>
        </div>
        <button
          onClick={() => setOnlyMyChild((v) => !v)}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold border transition-all ${
            onlyMyChild ? 'bg-[#C86446] text-white border-[#C86446]' : 'bg-white text-[#6B5E54] border-[#EAE1D3]'
          }`}
        >
          {onlyMyChild ? `Only ${child.name.split(' ')[0]}` : 'Whole Class'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {visibleAlbums.map((alb) => {
          const filtered = alb.photos.filter((p) => !onlyMyChild || p.taggedStudentIds.includes(child.id));
          return (
            <button
              key={alb.id}
              onClick={() => {
                setActiveAlbumId(alb.id);
                setSlideIdx(0);
              }}
              className="montessori-card montessori-card-hover rounded-2xl p-3 text-left space-y-2.5"
            >
              <MontessoriPhotoArt theme={alb.photos[0]?.theme || 'wood'} isVideo={alb.photos[0]?.isVideo} className="h-36 w-full" />
              <div className="flex items-center justify-between px-1">
                <div>
                  <div className="text-sm font-bold text-[#2C241E]">{alb.title}</div>
                  <div className="text-[11px] text-[#6B5E54]">{alb.date} · {alb.className}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F4EFE6] text-[11px] font-bold text-[#2C241E]">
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

// 9. Notices & Circulars
export const ParentNoticesScreen: React.FC = () => {
  const { language, notices, markNoticeRead, setParentScreen } = useApp();
  const t = useT(language);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = notices.find((n) => n.id === selectedId);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => (selected ? setSelectedId(null) : setParentScreen('more'))}
          className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('noticesCirculars')}</h1>
          <p className="text-xs text-[#6B5E54]">Official school inbox · Synced with WhatsApp</p>
        </div>
      </div>

      {selected ? (
        <div className="montessori-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FDF1EC] text-[#C86446]">
              {selected.category}
            </span>
            <span className="text-[11px] text-[#9A8D82]">{selected.date}</span>
          </div>
          <h2 className="font-display text-lg font-bold text-[#2C241E]">
            {language === 'ta' ? selected.titleTa : selected.title}
          </h2>
          <p className="text-xs text-[#2C241E] leading-relaxed">
            {language === 'ta' ? selected.bodyTa : selected.body}
          </p>
          {selected.attachmentName && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-xs font-semibold text-[#2C241E]">
              <FileText className="w-4 h-4 text-[#C86446]" /> {selected.attachmentName}
            </div>
          )}
          {selected.whatsappSent && (
            <div className="text-[11px] font-semibold text-[#4A7C59] flex items-center gap-1.5 pt-2 border-t border-[#F0E8DC]">
              <MessageSquare className="w-3.5 h-3.5" /> Also delivered to your registered WhatsApp
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {notices.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                markNoticeRead(n.id);
                setSelectedId(n.id);
              }}
              className="w-full text-left montessori-card montessori-card-hover rounded-2xl p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#F4EFE6] text-[#6B5E54]">
                  {n.category}
                </span>
                <div className="flex items-center gap-1.5">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#C86446]" />}
                  <span className="text-[10px] text-[#9A8D82]">{n.date}</span>
                </div>
              </div>
              <div className="text-sm font-bold text-[#2C241E]">
                {language === 'ta' ? n.titleTa : n.title}
              </div>
              <p className="text-xs text-[#6B5E54] line-clamp-2">
                {language === 'ta' ? n.bodyTa : n.body}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// 10. Events Calendar & RSVP
export const ParentEventsScreen: React.FC = () => {
  const { language, events, updateEventRsvp, setParentScreen } = useApp();
  const t = useT(language);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setParentScreen('home')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('eventsRsvp')}</h1>
          <p className="text-xs text-[#6B5E54]">Confirm attendance in 1 tap — no phone calls</p>
        </div>
      </div>

      <div className="space-y-3">
        {events.map((ev) => (
          <div key={ev.id} className="montessori-card rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#C86446]">{ev.date} · {ev.time}</div>
                <h3 className="font-display text-base font-bold text-[#2C241E] mt-0.5">
                  {language === 'ta' ? ev.titleTa : ev.title}
                </h3>
                <div className="text-[11px] text-[#6B5E54] mt-0.5">📍 {ev.venue}</div>
              </div>
              {ev.parentRsvp && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#E9F4EC] text-[#326141] shrink-0">
                  {ev.parentRsvp}
                </span>
              )}
            </div>
            <p className="text-xs text-[#6B5E54] leading-relaxed">{ev.description}</p>

            {ev.rsvpEnabled && (
              <div className="space-y-2.5 pt-2 border-t border-[#F0E8DC]">
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Attending', 'Maybe', 'Not Attending'] as RsvpChoice[]).map((choice) => (
                    <button
                      key={choice}
                      onClick={() => updateEventRsvp(ev.id, choice, ev.parentGuests || 1)}
                      className={`py-2.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                        ev.parentRsvp === choice
                          ? choice === 'Attending'
                            ? 'bg-[#4A7C59] text-white border-[#4A7C59]'
                            : choice === 'Maybe'
                            ? 'bg-[#D99B26] text-white border-[#D99B26]'
                            : 'bg-[#C94A4A] text-white border-[#C94A4A]'
                          : 'bg-[#FAF7F2] text-[#2C241E] border-[#EAE1D3]'
                      }`}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
                {ev.allowGuests && ev.parentRsvp === 'Attending' && (
                  <div className="flex items-center justify-between bg-[#FAF7F2] px-3 py-2 rounded-xl text-xs">
                    <span className="font-semibold text-[#2C241E]">Family Guests (+1/+2)</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateEventRsvp(ev.id, 'Attending', Math.max(1, ev.parentGuests - 1))}
                        className="w-7 h-7 rounded-lg bg-white border border-[#EAE1D3] font-bold"
                      >
                        -
                      </button>
                      <span className="font-bold w-4 text-center">{ev.parentGuests}</span>
                      <button
                        onClick={() => updateEventRsvp(ev.id, 'Attending', Math.min(5, ev.parentGuests + 1))}
                        className="w-7 h-7 rounded-lg bg-white border border-[#EAE1D3] font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// 11. Parent Conference Records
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
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setParentScreen('more')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('conferences')}</h1>
            <p className="text-xs text-[#6B5E54]">Meeting notes & action items</p>
          </div>
        </div>
        <button
          onClick={() => setShowRequest((v) => !v)}
          className="px-3 py-2 rounded-xl bg-[#C86446] text-white text-xs font-bold"
        >
          + Request
        </button>
      </div>

      {showRequest && (
        <div className="montessori-card rounded-2xl p-4 space-y-3 border-[#C86446]">
          <div className="text-xs font-bold text-[#2C241E]">Request a Parent-Teacher Meeting</div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={slotDate}
              onChange={(e) => setSlotDate(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#EAE1D3] text-xs bg-[#FAF7F2]"
            />
            <select
              value={slotTime}
              onChange={(e) => setSlotTime(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#EAE1D3] text-xs bg-[#FAF7F2]"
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
            className="w-full px-3 py-2 rounded-xl border border-[#EAE1D3] text-xs bg-[#FAF7F2]"
          />
          <button
            onClick={() => {
              requestConference(child.id, slotDate, slotTime, note);
              setShowRequest(false);
              setNote('');
            }}
            className="w-full py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
          >
            Submit Request to Guide
          </button>
        </div>
      )}

      <div className="space-y-3">
        {myConfs.map((c) => (
          <div key={c.id} className="montessori-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-[#2C241E]">{c.date} · {c.time}</div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  c.status === 'Completed'
                    ? 'bg-[#E9F4EC] text-[#326141]'
                    : c.status === 'Scheduled'
                    ? 'bg-[#EBF4F9] text-[#2F6686]'
                    : 'bg-[#FDF5E2] text-[#A46B0E]'
                }`}
              >
                {c.status}
              </span>
            </div>
            <div className="text-[11px] text-[#6B5E54]">With {c.teacherName}</div>
            <p className="text-xs text-[#2C241E] bg-[#FAF7F2] rounded-xl p-3">{c.notes}</p>
            {c.actionItems.length > 0 && (
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-[#4A7C59]">Action Items</div>
                {c.actionItems.map((item, idx) => (
                  <div key={idx} className="text-xs text-[#2C241E] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A7C59] shrink-0" /> {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// 12. Referral Program
export const ParentReferralScreen: React.FC = () => {
  const { language, referrals, setParentScreen, pushSyncToast } = useApp();
  const t = useT(language);
  const myRefs = referrals.filter((r) => r.referrerName === 'Karthik Subramanian');
  const earned = myRefs.filter((r) => r.status === 'Enrolled').reduce((s, r) => s + r.rewardAmount, 0);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setParentScreen('more')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('referEarn')}</h1>
          <p className="text-xs text-[#6B5E54]">Invite friends to Thulir Montessori</p>
        </div>
      </div>

      <div className="rounded-3xl p-5 bg-gradient-to-br from-[#FDF1EC] to-[#FDF5E2] border border-[#F0D69A] text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-white shadow-xs flex items-center justify-center text-[#C86446]">
          <Gift className="w-6 h-6" />
        </div>
        <h2 className="font-display text-lg font-bold text-[#2C241E]">Earn ₹2,500 Term Credit</h2>
        <p className="text-xs text-[#6B5E54]">For every family you refer who enrolls at Thulir Montessori.</p>
        <div className="bg-white rounded-2xl py-2.5 px-4 border border-dashed border-[#C86446] font-mono text-sm font-bold text-[#2C241E] tracking-wider">
          THULIR-KARTHIK26
        </div>
        <button
          onClick={() => pushSyncToast('Opened WhatsApp share sheet with referral link!', 'WhatsApp')}
          className="w-full tap-target py-3 rounded-2xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
        >
          <Share2 className="w-4 h-4" /> Share Link on WhatsApp
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-lg font-bold text-[#2C241E]">{myRefs.length}</div>
          <div className="text-[10px] text-[#6B5E54] font-semibold">Sent</div>
        </div>
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-lg font-bold text-[#4A7C59]">{myRefs.filter((r) => r.status === 'Enrolled').length}</div>
          <div className="text-[10px] text-[#6B5E54] font-semibold">Enrolled</div>
        </div>
        <div className="montessori-card rounded-2xl p-3">
          <div className="font-display text-lg font-bold text-[#C86446]">₹{earned.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-[#6B5E54] font-semibold">Earned</div>
        </div>
      </div>

      <div className="space-y-2">
        {myRefs.map((r) => (
          <div key={r.id} className="montessori-card rounded-2xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#2C241E]">{r.referredName}</div>
              <div className="text-[11px] text-[#6B5E54]">Referred on {r.date}</div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                r.status === 'Enrolled' ? 'bg-[#E9F4EC] text-[#326141]' : 'bg-[#FDF5E2] text-[#A46B0E]'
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

// 13. Profile & Settings + More Hub
export const ParentMoreMenuScreen: React.FC = () => {
  const { language, setParentScreen, notices } = useApp();
  const t = useT(language);
  const unread = notices.filter((n) => !n.read).length;

  const items = [
    { id: 'notices', label: t('noticesCirculars'), desc: 'Official circulars & WhatsApp copies', icon: Bell, badge: unread ? `${unread} new` : undefined },
    { id: 'events', label: t('eventsRsvp'), desc: 'Upcoming events & family RSVP', icon: Calendar },
    { id: 'portfolio', label: t('childPortfolio'), desc: 'Observations & milestone badges', icon: Award },
    { id: 'conferences', label: t('conferences'), desc: 'Meeting history & request slot', icon: Users },
    { id: 'referral', label: t('referEarn'), desc: 'Share code & earn fee credits', icon: Gift },
    { id: 'profile', label: t('profileSettings'), desc: 'Medical info, language & logout', icon: User },
  ];

  return (
    <div className="px-4 pt-4 pb-6 space-y-3">
      <div>
        <h1 className="font-display text-xl font-bold text-[#2C241E]">{t('more')}</h1>
        <p className="text-xs text-[#6B5E54]">Everything else in 1 tap</p>
      </div>
      <div className="space-y-2">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <button
              key={it.id}
              onClick={() => setParentScreen(it.id)}
              className="w-full montessori-card montessori-card-hover rounded-2xl p-3.5 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] text-[#C86446] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <div className="text-sm font-bold text-[#2C241E]">{it.label}</div>
                  <div className="text-[11px] text-[#6B5E54]">{it.desc}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {it.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-[#C86446] text-white text-[10px] font-bold">{it.badge}</span>
                )}
                <ChevronRight className="w-4 h-4 text-[#9A8D82]" />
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
  const [editSection, setEditSection] = useState<'Family & Guardian' | 'Medical & Allergies' | null>(null);
  const [editText, setEditText] = useState('');
  const [notifDaily, setNotifDaily] = useState(true);
  const [notifFees, setNotifFees] = useState(true);

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setParentScreen('more')} className="w-10 h-10 rounded-xl bg-white border border-[#EAE1D3] flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold text-[#2C241E]">{t('profileSettings')}</h1>
          <p className="text-xs text-[#6B5E54]">Digital Student Profile & Preferences</p>
        </div>
      </div>

      {/* Child Profile */}
      <div className="montessori-card rounded-2xl p-4 flex items-center gap-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
          style={{ backgroundColor: child.avatarColor }}
        >
          {child.initials}
        </div>
        <div>
          <div className="font-display font-bold text-base text-[#2C241E]">{child.name}</div>
          <div className="text-xs text-[#6B5E54]">{child.className} · DOB: {child.dob}</div>
          <div className="text-[11px] font-semibold text-[#4A7C59]">Smart Card: {child.rfidCardId}</div>
        </div>
      </div>

      {/* Language Toggle (First-class English / Tamil) */}
      <div className="montessori-card rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Globe className="w-4 h-4 text-[#C86446]" />
          <div>
            <div className="text-xs font-bold text-[#2C241E]">App Language / மொழி</div>
            <div className="text-[10px] text-[#6B5E54]">Switches entire app instantly</div>
          </div>
        </div>
        <div className="inline-flex rounded-xl bg-[#F4EFE6] p-1">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${language === 'en' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${language === 'ta' ? 'bg-white text-[#2C241E] shadow-xs' : 'text-[#6B5E54]'}`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Family & Guardian */}
      <div className="montessori-card rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-[#2C241E]">Family & Guardian Details</div>
          <button
            onClick={() => {
              setEditSection('Family & Guardian');
              setEditText(child.address);
            }}
            className="text-[11px] font-bold text-[#C86446]"
          >
            Request Edit
          </button>
        </div>
        <div className="text-xs text-[#6B5E54] space-y-1">
          <div>Primary: <strong className="text-[#2C241E]">{child.guardianName}</strong> ({child.guardianRelation})</div>
          <div>Phone: <strong className="text-[#2C241E]">+91 {child.parentPhone}</strong></div>
          <div>Secondary: {child.secondaryContact}</div>
          <div>Address: {child.address}</div>
        </div>
      </div>

      {/* Medical Records & Allergies (No Vaccination Records per out-of-scope!) */}
      <div className="montessori-card rounded-2xl p-4 space-y-2 border-[#F2C9BC]">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-[#2C241E] flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-[#C86446]" /> Medical & Allergies
          </div>
          <button
            onClick={() => {
              setEditSection('Medical & Allergies');
              setEditText(child.allergies);
            }}
            className="text-[11px] font-bold text-[#C86446]"
          >
            Request Update
          </button>
        </div>
        <div className="text-xs text-[#6B5E54] space-y-1">
          <div>Blood Group: <strong className="text-[#2C241E]">{child.bloodGroup}</strong></div>
          <div>Allergies: <strong className="text-[#B34331]">{child.allergies}</strong></div>
          <div>Notes: {child.medicalNotes}</div>
        </div>
      </div>

      {editSection && (
        <div className="montessori-card rounded-2xl p-4 space-y-2 border-[#C86446]">
          <div className="text-xs font-bold text-[#2C241E]">Request Admin Verification — {editSection}</div>
          <textarea
            rows={2}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-[#EAE1D3] text-xs bg-[#FAF7F2]"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                submitProfileChangeRequest(child.id, editSection, editText);
                setEditSection(null);
              }}
              className="flex-1 py-2 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
            >
              Send for Admin Approval
            </button>
            <button onClick={() => setEditSection(null)} className="px-3 py-2 rounded-xl bg-[#F4EFE6] text-xs font-bold">
              Cancel
            </button>
          </div>
        </div>
      )}

      {profileChangeRequests.length > 0 && (
        <div className="rounded-2xl p-3 bg-[#FDF5E2] border border-[#F0D69A] text-[11px] text-[#A46B0E] font-semibold">
          ⏳ {profileChangeRequests.length} pending profile edit request(s) awaiting Admin verification.
        </div>
      )}

      {/* Notification Preferences */}
      <div className="montessori-card rounded-2xl p-4 space-y-2.5">
        <div className="text-xs font-bold text-[#2C241E]">Notification Preferences</div>
        <label className="flex items-center justify-between text-xs text-[#6B5E54]">
          <span>Daily Activity & Observation Sync</span>
          <input type="checkbox" checked={notifDaily} onChange={(e) => setNotifDaily(e.target.checked)} className="accent-[#4A7C59] w-4 h-4" />
        </label>
        <label className="flex items-center justify-between text-xs text-[#6B5E54]">
          <span>WhatsApp Fee & Event Reminders</span>
          <input type="checkbox" checked={notifFees} onChange={(e) => setNotifFees(e.target.checked)} className="accent-[#4A7C59] w-4 h-4" />
        </label>
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          setParentLoggedIn(false);
          setParentScreen('login');
        }}
        className="w-full tap-target py-3 rounded-2xl bg-[#FCECE9] text-[#B34331] font-bold text-xs flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" /> {t('logout')} (Test OTP Login Screen)
      </button>
    </div>
  );
};
