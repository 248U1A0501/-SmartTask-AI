import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Calendar as CalendarIcon,
  Pencil,
  Trash2,
  X,
  ShieldCheck,
} from 'lucide-react';
import { CATEGORY_STYLES, formatDateISO } from '../data/initialData';
import {
  formatDuration,
  formatReadableDate,
  formatTimeDisplay,
  minutesToTime,
  timeToMinutes,
} from '../utils/timeUtils';
import { CategoryBadge } from '../components/Badges';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export default function CalendarPage({
  events,
  onOpenNewEvent,
  onOpenEditEvent,
  onProposeDeleteEvent,
}) {
  const [viewMode, setViewMode] = useState('month'); // 'month' | 'week' | 'day'
  const [cursorDate, setCursorDate] = useState(() => new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  const todayISO = formatDateISO(new Date());
  const cursorISO = formatDateISO(cursorDate);

  const navigatePrev = () => {
    const next = new Date(cursorDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() - 1);
    else if (viewMode === 'week') next.setDate(next.getDate() - 7);
    else next.setDate(next.getDate() - 1);
    setCursorDate(next);
  };

  const navigateNext = () => {
    const next = new Date(cursorDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() + 1);
    else if (viewMode === 'week') next.setDate(next.getDate() + 7);
    else next.setDate(next.getDate() + 1);
    setCursorDate(next);
  };

  const navigateToday = () => setCursorDate(new Date());

  const headerTitle = useMemo(() => {
    if (viewMode === 'month') {
      return cursorDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });
    }
    if (viewMode === 'week') {
      const start = new Date(cursorDate);
      start.setDate(start.getDate() - start.getDay());
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      return `${start.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })} – ${end.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })}`;
    }
    return cursorDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [cursorDate, viewMode]);

  // Month grid cells (42 days)
  const monthCells = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    const cells = [];
    for (let i = 0; i < 42; i++) {
      const dt = new Date(gridStart);
      dt.setDate(gridStart.getDate() + i);
      cells.push({
        date: dt,
        iso: formatDateISO(dt),
        inCurrentMonth: dt.getMonth() === month,
      });
    }
    return cells;
  }, [cursorDate]);

  // Week days (7 days starting Sunday)
  const weekDays = useMemo(() => {
    const start = new Date(cursorDate);
    start.setDate(start.getDate() - start.getDay());
    return Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(start);
      dt.setDate(start.getDate() + i);
      return {
        date: dt,
        iso: formatDateISO(dt),
      };
    });
  }, [cursorDate]);

  const eventsByDate = useMemo(() => {
    const map = {};
    for (const evt of events) {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    }
    Object.values(map).forEach((list) =>
      list.sort((a, b) => a.startTime.localeCompare(b.startTime))
    );
    return map;
  }, [events]);

  const dayEvents = eventsByDate[cursorISO] || [];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header + Demo Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9E2F0] text-[#21152E] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Demo Calendar (LocalStorage)
            </span>
            <span className="text-xs text-[#6B5A80]">
              Not connected to Google Calendar &bull; All changes require explicit confirmation
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21152E]">
            Calendar
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onOpenNewEvent(cursorISO)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-[0_8px_20px_rgba(197,243,107,0.28)] transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add Event
        </button>
      </div>

      {/* Controls Bar */}
      <div className="rounded-3xl bg-white border border-[#E9E2F0] p-4 shadow-[0_4px_20px_rgba(33,21,46,0.04)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={navigatePrev}
            className="p-2.5 rounded-xl bg-[#F8F6FA] hover:bg-[#E9E2F0] text-[#21152E] transition-colors cursor-pointer"
            aria-label="Previous period"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={navigateToday}
            className="px-3.5 py-2 rounded-xl bg-[#F8F6FA] hover:bg-[#E9E2F0] text-xs font-bold text-[#21152E] transition-colors cursor-pointer"
          >
            Today
          </button>
          <button
            type="button"
            onClick={navigateNext}
            className="p-2.5 rounded-xl bg-[#F8F6FA] hover:bg-[#E9E2F0] text-[#21152E] transition-colors cursor-pointer"
            aria-label="Next period"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <h2 className="text-base sm:text-lg font-extrabold text-[#21152E] ml-2">
            {headerTitle}
          </h2>
        </div>

        {/* View Switcher */}
        <div className="inline-flex rounded-2xl bg-[#F8F6FA] p-1 border border-[#E9E2F0]">
          {[
            { id: 'month', label: 'Monthly' },
            { id: 'week', label: 'Weekly' },
            { id: 'day', label: 'Daily' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === mode.id
                  ? 'bg-[#21152E] text-white shadow-xs'
                  : 'text-[#6B5A80] hover:text-[#21152E]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* MONTH VIEW */}
      {viewMode === 'month' && (
        <div className="rounded-3xl bg-white border border-[#E9E2F0] overflow-hidden shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
          <div className="grid grid-cols-7 bg-[#F8F6FA] border-b border-[#E9E2F0]">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-bold uppercase tracking-wider text-[#6B5A80]"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {monthCells.map((cell) => {
              const cellEvents = eventsByDate[cell.iso] || [];
              const isToday = cell.iso === todayISO;
              const isSelected = cell.iso === cursorISO;

              return (
                <div
                  key={cell.iso}
                  onClick={() => {
                    setCursorDate(parseISO(cell.iso));
                  }}
                  className={`min-h-[104px] sm:min-h-[120px] p-2 border-b border-r border-[#E9E2F0]/80 transition-colors cursor-pointer ${
                    cell.inCurrentMonth ? 'bg-white' : 'bg-[#F8F6FA]/70'
                  } ${isSelected ? 'ring-2 ring-inset ring-[#21152E]/25' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center ${
                        isToday
                          ? 'bg-[#21152E] text-[#C5F36B]'
                          : cell.inCurrentMonth
                          ? 'text-[#21152E]'
                          : 'text-[#9E8CB4]'
                      }`}
                    >
                      {cell.date.getDate()}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenNewEvent(cell.iso);
                      }}
                      className="opacity-0 hover:opacity-100 focus:opacity-100 p-1 rounded-lg hover:bg-[#E9E2F0] text-[#7D6C91] transition-opacity cursor-pointer"
                      title={`Add event on ${cell.iso}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    {cellEvents.slice(0, 3).map((evt) => {
                      const style =
                        CATEGORY_STYLES[evt.category] || CATEGORY_STYLES.Personal;
                      return (
                        <button
                          key={evt.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEvent(evt);
                          }}
                          className="w-full text-left px-2 py-1 rounded-lg text-[11px] font-semibold truncate border transition-transform hover:scale-[1.01] cursor-pointer"
                          style={{
                            backgroundColor: style.bg,
                            color: style.text,
                            borderColor: style.border,
                          }}
                        >
                          {evt.startTime} {evt.title}
                        </button>
                      );
                    })}
                    {cellEvents.length > 3 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCursorDate(parseISO(cell.iso));
                          setViewMode('day');
                        }}
                        className="text-[10px] font-bold text-[#6B5A80] hover:text-[#21152E] pl-1 cursor-pointer"
                      >
                        +{cellEvents.length - 3} more
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WEEK VIEW */}
      {viewMode === 'week' && (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weekDays.map((day) => {
            const list = eventsByDate[day.iso] || [];
            const isToday = day.iso === todayISO;
            return (
              <div
                key={day.iso}
                className={`rounded-3xl bg-white border p-4 flex flex-col min-h-[280px] ${
                  isToday ? 'border-[#21152E] shadow-md' : 'border-[#E9E2F0]'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#E9E2F0]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7D6C91]">
                      {day.date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <p
                      className={`text-lg font-extrabold mt-0.5 ${
                        isToday ? 'text-[#21152E]' : 'text-[#39254F]'
                      }`}
                    >
                      {day.date.getDate()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenNewEvent(day.iso)}
                    className="p-1.5 rounded-xl bg-[#F8F6FA] hover:bg-[#C5F36B] text-[#21152E] transition-colors cursor-pointer"
                    aria-label={`Add event on ${day.iso}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 space-y-2 flex-1">
                  {list.length === 0 ? (
                    <p className="text-xs text-[#9E8CB4] text-center pt-8">
                      No events
                    </p>
                  ) : (
                    list.map((evt) => {
                      const style =
                        CATEGORY_STYLES[evt.category] || CATEGORY_STYLES.Personal;
                      return (
                        <button
                          key={evt.id}
                          type="button"
                          onClick={() => setSelectedEvent(evt)}
                          className="w-full text-left p-2.5 rounded-2xl border transition-all hover:shadow-xs cursor-pointer"
                          style={{
                            backgroundColor: style.bg,
                            color: style.text,
                            borderColor: style.border,
                          }}
                        >
                          <p className="text-[10px] font-bold opacity-80">
                            {formatTimeDisplay(evt.startTime)} &bull;{' '}
                            {formatDuration(evt.duration)}
                          </p>
                          <p className="text-xs font-bold mt-0.5 leading-snug">
                            {evt.title}
                          </p>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DAY VIEW */}
      {viewMode === 'day' && (
        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E9E2F0]">
            <div>
              <h3 className="text-lg font-bold text-[#21152E]">
                Schedule for {formatReadableDate(cursorISO)}
              </h3>
              <p className="text-xs text-[#7D6C91]">
                {dayEvents.length} {dayEvents.length === 1 ? 'event' : 'events'} scheduled
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenNewEvent(cursorISO)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#C5F36B] text-[#21152E] hover:bg-[#B5E853] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add to This Day
            </button>
          </div>

          {dayEvents.length === 0 ? (
            <div className="py-14 text-center">
              <CalendarIcon className="w-10 h-10 text-[#9E8CB4] mx-auto mb-2" />
              <p className="text-sm font-bold text-[#21152E]">
                Free day — nothing scheduled yet
              </p>
              <p className="text-xs text-[#7D6C91] mt-1">
                Click &ldquo;Add to This Day&rdquo; to propose a new calendar event.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {dayEvents.map((evt) => {
                const style =
                  CATEGORY_STYLES[evt.category] || CATEGORY_STYLES.Personal;
                const endTime = minutesToTime(
                  timeToMinutes(evt.startTime) + (Number(evt.duration) || 30)
                );

                return (
                  <div
                    key={evt.id}
                    onClick={() => setSelectedEvent(evt)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border bg-[#F8F6FA] hover:bg-[#E9E2F0]/45 transition-all cursor-pointer"
                    style={{ borderColor: style.border }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-2 self-stretch rounded-full shrink-0"
                        style={{ backgroundColor: style.dot }}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#21152E] text-[#C5F36B]">
                            {formatTimeDisplay(evt.startTime)} –{' '}
                            {formatTimeDisplay(endTime)}
                          </span>
                          <CategoryBadge category={evt.category} />
                        </div>
                        <h4 className="text-base font-bold text-[#21152E] mt-2">
                          {evt.title}
                        </h4>
                        {evt.notes && (
                          <p className="text-xs text-[#59496B] mt-1">
                            {evt.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-[#59496B] px-3 py-1.5 rounded-xl bg-white border border-[#E9E2F0]">
                        {formatDuration(evt.duration)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#21152E]/50 backdrop-blur-xs">
          <div className="animate-fade-up w-full max-w-md rounded-3xl bg-white border border-[#E9E2F0] shadow-[0_24px_60px_rgba(33,21,46,0.22)] overflow-hidden">
            <div className="px-6 py-5 bg-[#21152E] text-white flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-[#C5F36B]">
                  {selectedEvent.source || 'Demo Calendar'} Event
                </span>
                <h3 className="text-lg font-bold mt-2">{selectedEvent.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="p-1.5 rounded-xl text-[#E9E2F0]/70 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close event details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={selectedEvent.category} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F8F6FA] border border-[#E9E2F0] p-3">
                  <p className="text-[11px] font-semibold text-[#7D6C91] flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5" /> Date
                  </p>
                  <p className="text-xs font-bold text-[#21152E] mt-1">
                    {formatReadableDate(selectedEvent.date)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8F6FA] border border-[#E9E2F0] p-3">
                  <p className="text-[11px] font-semibold text-[#7D6C91] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Time &amp; Duration
                  </p>
                  <p className="text-xs font-bold text-[#21152E] mt-1">
                    {formatTimeDisplay(selectedEvent.startTime)} ({formatDuration(selectedEvent.duration)})
                  </p>
                </div>
              </div>

              {selectedEvent.notes && (
                <div className="rounded-2xl bg-[#F8F6FA] border border-[#E9E2F0] p-3.5">
                  <p className="text-[11px] font-semibold text-[#7D6C91]">Notes</p>
                  <p className="text-xs text-[#21152E] mt-1 leading-relaxed">
                    {selectedEvent.notes}
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-[#E9E2F0] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const evt = selectedEvent;
                    setSelectedEvent(null);
                    onProposeDeleteEvent(evt);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FFF0E9] text-[#9A3A15] hover:bg-[#FFBFA3] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete (Preview)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const evt = selectedEvent;
                    setSelectedEvent(null);
                    onOpenEditEvent(evt);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#C5F36B] text-[#21152E] hover:bg-[#B5E853] transition-colors cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                  Edit Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
