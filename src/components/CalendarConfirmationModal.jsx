import React from 'react';
import {
  CalendarCheck2,
  Clock,
  Calendar as CalendarIcon,
  Check,
  X,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  formatDuration,
  formatReadableDate,
  formatTimeDisplay,
  minutesToTime,
  timeToMinutes,
} from '../utils/timeUtils';
import { CategoryBadge } from './Badges';

export default function CalendarConfirmationModal({
  proposal,
  onApprove,
  onReject,
}) {
  if (!proposal) return null;

  const { action, event, previousEvent, sourceLabel } = proposal;
  // action: 'create' | 'update' | 'delete' | 'batch-create'
  const isBatch = action === 'batch-create' && Array.isArray(proposal.events);

  const actionMeta = {
    create: {
      label: 'Proposed New Calendar Event',
      badge: 'CREATE PREVIEW',
      badgeBg: 'bg-[#E6FAF6] text-[#0F4F42] border-[#66D9C1]',
      approveText: 'Approve & Add to Calendar',
    },
    update: {
      label: 'Proposed Calendar Event Update',
      badge: 'UPDATE PREVIEW',
      badgeBg: 'bg-[#FEF7E2] text-[#5C4305] border-[#F4C95D]',
      approveText: 'Approve & Save Changes',
    },
    delete: {
      label: 'Proposed Calendar Event Removal',
      badge: 'DELETE PREVIEW',
      badgeBg: 'bg-[#FFF0E9] text-[#7A3316] border-[#FFBFA3]',
      approveText: 'Approve & Remove Event',
    },
    'batch-create': {
      label: 'Proposed AI Schedule Calendar Blocks',
      badge: `AI PLAN PREVIEW (${proposal.events?.length || 0} EVENTS)`,
      badgeBg: 'bg-[#F2FBD9] text-[#2F4D07] border-[#C5F36B]',
      approveText: 'Approve & Schedule All',
    },
  }[action] || {
    label: 'Proposed Calendar Change',
    badge: 'PREVIEW',
    badgeBg: 'bg-[#E9E2F0] text-[#21152E] border-[#D3C4E3]',
    approveText: 'Approve Change',
  };

  const renderEventPreviewCard = (evt, idx) => {
    const startMins = timeToMinutes(evt.startTime);
    const endTime = minutesToTime(startMins + (Number(evt.duration) || 30));

    return (
      <div
        key={evt.id || idx}
        className="rounded-2xl bg-[#F8F6FA] border border-[#E9E2F0] p-4 space-y-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7D6C91]">
              Event Title
            </p>
            <h4 className="text-base font-bold text-[#21152E] mt-0.5">
              {evt.title}
            </h4>
          </div>
          <CategoryBadge category={evt.category || 'Personal'} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div className="rounded-xl bg-white border border-[#E9E2F0] px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#7D6C91]">
              <CalendarIcon className="w-3.5 h-3.5 text-[#21152E]" />
              Date
            </span>
            <p className="text-xs font-semibold text-[#21152E] mt-1">
              {formatReadableDate(evt.date)}
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E9E2F0] px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#7D6C91]">
              <Clock className="w-3.5 h-3.5 text-[#21152E]" />
              Time
            </span>
            <p className="text-xs font-semibold text-[#21152E] mt-1">
              {formatTimeDisplay(evt.startTime)} – {formatTimeDisplay(endTime)}
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E9E2F0] px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#7D6C91]">
              <Sparkles className="w-3.5 h-3.5 text-[#21152E]" />
              Duration
            </span>
            <p className="text-xs font-semibold text-[#21152E] mt-1">
              {formatDuration(evt.duration)}
            </p>
          </div>
        </div>

        {evt.notes && (
          <p className="text-xs text-[#59496B] bg-white/80 rounded-xl px-3 py-2 border border-[#E9E2F0]">
            {evt.notes}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#21152E]/55 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-xl rounded-3xl bg-white border border-[#E9E2F0] shadow-[0_28px_70px_rgba(33,21,46,0.28)] overflow-hidden">
        {/* Header */}
        <div className="bg-[#21152E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#C5F36B] text-[#21152E] flex items-center justify-center shrink-0">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${actionMeta.badgeBg}`}
                >
                  {actionMeta.badge}
                </span>
                {sourceLabel && (
                  <span className="text-[11px] text-[#E9E2F0]/80">
                    • {sourceLabel}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold mt-1.5">{actionMeta.label}</h3>
              <p className="text-xs text-[#E9E2F0]/80 mt-0.5">
                Review the event preview below. No calendar change is saved until you approve.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onReject}
            className="p-1.5 rounded-xl text-[#E9E2F0]/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Reject and close preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="flex items-center gap-2.5 rounded-xl bg-[#E9E2F0]/60 border border-[#E9E2F0] px-3.5 py-2.5 text-xs text-[#39254F]">
            <ShieldCheck className="w-4 h-4 text-[#21152E] shrink-0" />
            <span>
              <strong>Demo Calendar Confirmation Gate:</strong> Simulated local calendar
              stored in LocalStorage (not connected to Google Calendar).
            </span>
          </div>

          {action === 'update' && previousEvent && (
            <div className="text-xs text-[#6B5A80] bg-[#FEF7E2]/60 border border-[#F4C95D]/60 rounded-xl px-3.5 py-2.5">
              Replacing previous slot:{' '}
              <strong className="text-[#21152E]">{previousEvent.title}</strong> on{' '}
              {formatReadableDate(previousEvent.date)} at{' '}
              {formatTimeDisplay(previousEvent.startTime)} ({formatDuration(previousEvent.duration)})
            </div>
          )}

          {isBatch ? (
            <div className="space-y-3">
              {proposal.events.map((evt, idx) => renderEventPreviewCard(evt, idx))}
            </div>
          ) : (
            renderEventPreviewCard(event, 0)
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F8F6FA] border-t border-[#E9E2F0] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={onReject}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#5E220B] bg-[#FFF0E9] border border-[#FFBFA3] hover:bg-[#FFBFA3]/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            Reject
          </button>
          <button
            type="button"
            onClick={onApprove}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-sm transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            {actionMeta.approveText}
          </button>
        </div>
      </div>
    </div>
  );
}
