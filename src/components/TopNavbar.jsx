import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Bell,
  Menu,
  Calendar as CalendarIcon,
  CheckCircle2,
  AlertCircle,
  Clock,
  X,
} from 'lucide-react';
import { formatReadableDate, formatTimeDisplay, isTaskOverdue } from '../utils/timeUtils';
import { formatDateISO } from '../data/initialData';

export default function TopNavbar({
  profile,
  tasks,
  events,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onNavigate,
  onMarkNotificationsRead,
  unreadNotificationsCount,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  const todayISO = formatDateISO(new Date());
  const formattedToday = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const overdueTasks = tasks.filter((t) => isTaskOverdue(t, todayISO));
  const dueTodayTasks = tasks.filter((t) => !t.completed && t.dueDate === todayISO);
  const todayEvents = events.filter((e) => e.date === todayISO);

  const q = searchQuery.trim().toLowerCase();
  const matchedTasks = q
    ? tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          (t.description || '').toLowerCase().includes(q)
      )
    : [];
  const matchedEvents = q
    ? events.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <header className="sticky top-0 z-30 bg-[#F8F6FA]/90 backdrop-blur-md border-b border-[#E9E2F0] px-4 sm:px-6 lg:px-8 py-3.5">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Welcome Message */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2.5 rounded-xl bg-white border border-[#E9E2F0] text-[#21152E] hover:bg-[#E9E2F0]/50 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:block min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7D6C91]">
              Welcome back, {profile.name}
            </p>
            <p className="text-sm font-bold text-[#21152E] truncate">
              Your SmartTask AI Command Center
            </p>
          </div>
        </div>

        {/* Center/Right: Search + Date + Notifications + Avatar */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-1 sm:flex-initial justify-end">
          {/* Search bar */}
          <div ref={searchRef} className="relative flex-1 sm:w-64 md:w-80">
            <Search className="w-4 h-4 text-[#7D6C91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search tasks, events, categories..."
              className="w-full rounded-2xl bg-white border border-[#E9E2F0] pl-10 pr-8 py-2 text-sm text-[#21152E] placeholder-[#9585A8] focus:outline-none focus:border-[#21152E] shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#7D6C91] hover:text-[#21152E] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Quick Search Dropdown */}
            {searchOpen && q.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-[#E9E2F0] shadow-[0_18px_45px_rgba(33,21,46,0.16)] p-3 max-h-80 overflow-y-auto z-50">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7D6C91] px-2 mb-1.5">
                  Search Results ({matchedTasks.length + matchedEvents.length})
                </p>

                {matchedTasks.length === 0 && matchedEvents.length === 0 ? (
                  <p className="text-xs text-[#7D6C91] px-2 py-4 text-center">
                    No matching tasks or calendar events found.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {matchedTasks.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          onNavigate('tasks');
                          setSearchOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F8F6FA] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#21152E] truncate">
                            {t.title}
                          </p>
                          <p className="text-[11px] text-[#7D6C91]">
                            Task • {t.category} • {t.priority}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E9E2F0] text-[#21152E]">
                          View
                        </span>
                      </button>
                    ))}

                    {matchedEvents.map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => {
                          onNavigate('calendar');
                          setSearchOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F8F6FA] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#21152E] truncate">
                            {ev.title}
                          </p>
                          <p className="text-[11px] text-[#7D6C91]">
                            Event • {formatReadableDate(ev.date)} at {formatTimeDisplay(ev.startTime)}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#C5F36B] text-[#21152E]">
                          Calendar
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Current Date */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-[#E9E2F0] text-xs font-semibold text-[#21152E]">
            <CalendarIcon className="w-4 h-4 text-[#7D6C91]" />
            <span>{formattedToday}</span>
          </div>

          {/* Notification Bell */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                if (!notifOpen) onMarkNotificationsRead();
              }}
              className="relative p-2.5 rounded-2xl bg-white border border-[#E9E2F0] text-[#21152E] hover:bg-[#E9E2F0]/40 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FFBFA3] border-2 border-white text-[10px] font-extrabold text-[#21152E] flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-[#E9E2F0] shadow-[0_18px_45px_rgba(33,21,46,0.18)] p-4 z-50 animate-fade-up">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E9E2F0]">
                  <h4 className="text-sm font-bold text-[#21152E]">
                    Productivity Alerts
                  </h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E9E2F0] text-[#21152E]">
                    Live
                  </span>
                </div>

                <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto">
                  {overdueTasks.map((t) => (
                    <button
                      key={`ov-${t.id}`}
                      type="button"
                      onClick={() => {
                        onNavigate('tasks');
                        setNotifOpen(false);
                      }}
                      className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FFF0E9] hover:bg-[#FFBFA3]/40 transition-colors cursor-pointer"
                    >
                      <AlertCircle className="w-4 h-4 text-[#9A3A15] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-[#5E220B]">
                          Overdue: {t.title}
                        </p>
                        <p className="text-[11px] text-[#7A3316]">
                          Due {formatReadableDate(t.dueDate)}
                        </p>
                      </div>
                    </button>
                  ))}

                  {dueTodayTasks.map((t) => (
                    <button
                      key={`dt-${t.id}`}
                      type="button"
                      onClick={() => {
                        onNavigate('tasks');
                        setNotifOpen(false);
                      }}
                      className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FEF7E2] hover:bg-[#F4C95D]/35 transition-colors cursor-pointer"
                    >
                      <Clock className="w-4 h-4 text-[#7D5A04] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-[#5C4305]">
                          Due Today: {t.title}
                        </p>
                        <p className="text-[11px] text-[#7D5A04]">
                          {t.priority} priority • {t.estimatedDuration}m
                        </p>
                      </div>
                    </button>
                  ))}

                  {todayEvents.map((ev) => (
                    <button
                      key={`ev-${ev.id}`}
                      type="button"
                      onClick={() => {
                        onNavigate('calendar');
                        setNotifOpen(false);
                      }}
                      className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl bg-[#E6FAF6] hover:bg-[#66D9C1]/30 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0F4F42] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-[#0F4F42]">
                          Today at {formatTimeDisplay(ev.startTime)}
                        </p>
                        <p className="text-[11px] text-[#135D4F]">{ev.title}</p>
                      </div>
                    </button>
                  ))}

                  {overdueTasks.length === 0 &&
                    dueTodayTasks.length === 0 &&
                    todayEvents.length === 0 && (
                      <p className="text-xs text-[#7D6C91] py-4 text-center">
                        You're all caught up! No urgent alerts right now.
                      </p>
                    )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar */}
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="w-10 h-10 rounded-2xl bg-[#21152E] text-[#C5F36B] font-extrabold text-xs flex items-center justify-center border-2 border-[#E9E2F0] hover:scale-105 transition-transform cursor-pointer shrink-0"
            title={`${profile.fullName} — View Settings`}
          >
            {profile.avatarInitials || 'SB'}
          </button>
        </div>
      </div>
    </header>
  );
}
