import React, { useEffect, useState } from 'react';
import { X, CalendarPlus } from 'lucide-react';
import { CATEGORIES, formatDateISO } from '../data/initialData';

export default function EventModal({ open, event, defaultDate, onClose, onPropose }) {
  const [form, setForm] = useState({
    title: '',
    date: formatDateISO(new Date()),
    startTime: '10:00',
    duration: 60,
    category: 'Projects',
    notes: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      if (event) {
        setForm({
          title: event.title || '',
          date: event.date || formatDateISO(new Date()),
          startTime: event.startTime || '10:00',
          duration: event.duration || 60,
          category: event.category || 'Projects',
          notes: event.notes || '',
        });
      } else {
        setForm({
          title: '',
          date: defaultDate || formatDateISO(new Date()),
          startTime: '10:00',
          duration: 60,
          category: 'Projects',
          notes: '',
        });
      }
      setError('');
    }
  }, [open, event, defaultDate]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Please enter an event title.');
      return;
    }
    if (!form.date || !form.startTime) {
      setError('Please specify date and start time.');
      return;
    }

    onPropose({
      action: event ? 'update' : 'create',
      sourceLabel: 'Calendar Editor',
      previousEvent: event || null,
      event: {
        ...(event || {}),
        id: event?.id || `evt-${Date.now()}`,
        title: form.title.trim(),
        date: form.date,
        startTime: form.startTime,
        duration: Number(form.duration) || 60,
        category: form.category,
        notes: form.notes.trim(),
        source: event?.source || 'Manual',
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#21152E]/50 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-lg rounded-3xl bg-white border border-[#E9E2F0] shadow-[0_24px_60px_rgba(33,21,46,0.22)] overflow-hidden">
        <div className="px-6 py-5 bg-[#21152E] text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">
              {event ? 'Edit Calendar Event' : 'Draft Calendar Event'}
            </h3>
            <p className="text-xs text-[#E9E2F0]/75 mt-0.5">
              Changes will be previewed for your approval before updating the Demo Calendar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#E9E2F0]/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-[#FFF0E9] border border-[#FFBFA3] px-3.5 py-2.5 text-xs font-medium text-[#7A3316]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
              Event Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., CampusConnect Architecture Review"
              className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Date *
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Start Time *
              </label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Duration
              </label>
              <select
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              >
                <option value={15}>15 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
                <option value={150}>2.5 hours</option>
                <option value={180}>3 hours</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
              Notes
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Optional session goals or agenda..."
              className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors resize-none"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E9E2F0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#21152E] bg-[#F8F6FA] hover:bg-[#E9E2F0] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] transition-all cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              Preview Change
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
