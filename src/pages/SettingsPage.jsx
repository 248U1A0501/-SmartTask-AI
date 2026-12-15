import React, { useState } from 'react';
import {
  Save,
  RotateCcw,
  Download,
  Palette,
  CalendarCheck2,
  Bell,
  Clock,
  User,
  ShieldAlert,
} from 'lucide-react';
import { MIDNIGHT_BLOOM } from '../data/initialData';

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SWATCHES = [
  { name: 'Midnight Plum', hex: MIDNIGHT_BLOOM.midnightPlum, role: 'Sidebar & Headings' },
  { name: 'Electric Lime', hex: MIDNIGHT_BLOOM.electricLime, role: 'Primary Buttons' },
  { name: 'Soft Peach', hex: MIDNIGHT_BLOOM.softPeach, role: 'High Priority & Accents' },
  { name: 'Lavender Mist', hex: MIDNIGHT_BLOOM.lavenderMist, role: 'Low Priority & Surfaces' },
  { name: 'Mint Teal', hex: MIDNIGHT_BLOOM.mintTeal, role: 'Completed & Success' },
  { name: 'Golden Amber', hex: MIDNIGHT_BLOOM.goldenAmber, role: 'Medium Priority & Alerts' },
];

export default function SettingsPage({
  settings,
  tasks,
  events,
  onSaveSettings,
  onRequestResetDemo,
}) {
  const [form, setForm] = useState(settings);

  const toggleDay = (day) => {
    const exists = form.preferredDays.includes(day);
    const updated = exists
      ? form.preferredDays.filter((d) => d !== day)
      : [...form.preferredDays, day];
    setForm({ ...form, preferredDays: updated });
  };

  const toggleNotification = (key) => {
    setForm({
      ...form,
      notifications: {
        ...form.notifications,
        [key]: !form.notifications[key],
      },
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings(form);
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'SmartTask AI',
      settings: form,
      tasks,
      events,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smarttask-ai-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21152E]">
            Settings &amp; Preferences
          </h1>
          <p className="text-sm text-[#6B5A80] mt-1">
            Customize your profile, working hours, notifications, and Midnight Bloom demo workspace
          </p>
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-[0_8px_20px_rgba(197,243,107,0.28)] transition-all cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Profile + Working Hours + Notifications */}
        <div className="lg:col-span-7 space-y-6">
          {/* Profile */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#E9E2F0] text-[#21152E] flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-[#21152E]">User Profile</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  First Name (Greeting)
                </label>
                <input
                  type="text"
                  value={form.profile.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      profile: { ...form.profile, name: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.profile.fullName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      profile: { ...form.profile, fullName: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Role / Headline
                </label>
                <input
                  type="text"
                  value={form.profile.role}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      profile: { ...form.profile, role: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Email (Demo)
                </label>
                <input
                  type="email"
                  value={form.profile.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      profile: { ...form.profile, email: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Bio / Productivity Focus
              </label>
              <textarea
                rows={2}
                value={form.profile.bio}
                onChange={(e) =>
                  setForm({
                    ...form,
                    profile: { ...form.profile, bio: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white resize-none"
              />
            </div>
          </div>

          {/* Working Hours & Preferred Working Days */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FEF7E2] text-[#7D5A04] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#21152E]">
                  Working Hours &amp; Days
                </h2>
                <p className="text-xs text-[#7D6C91]">
                  Used by the AI Planner as your default scheduling window
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Start Time
                </label>
                <input
                  type="time"
                  value={form.workingHours.start}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      workingHours: {
                        ...form.workingHours,
                        start: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  End Time
                </label>
                <input
                  type="time"
                  value={form.workingHours.end}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      workingHours: { ...form.workingHours, end: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Daily Focus Goal (hrs)
                </label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={form.workingHours.dailyFocusHours}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      workingHours: {
                        ...form.workingHours,
                        dailyFocusHours: Number(e.target.value),
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-2">
                Preferred Working Days
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_DAYS.map((day) => {
                  const active = form.preferredDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#21152E] text-[#C5F36B]'
                          : 'bg-[#F8F6FA] text-[#6B5A80] border border-[#E9E2F0] hover:bg-[#E9E2F0]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFF0E9] text-[#7A3316] flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-[#21152E]">
                Notification Preferences
              </h2>
            </div>

            <div className="divide-y divide-[#E9E2F0]">
              {[
                {
                  key: 'taskReminders',
                  title: 'Task Due Reminders',
                  desc: 'Highlight tasks approaching their scheduled due date.',
                },
                {
                  key: 'overdueAlerts',
                  title: 'Overdue Task Alerts',
                  desc: 'Show urgent soft-peach alerts in the top notification tray.',
                },
                {
                  key: 'dailyAiBriefing',
                  title: 'Daily AI Briefing Banner',
                  desc: 'Display morning summary and quick planner prompts on Dashboard.',
                },
                {
                  key: 'calendarConfirmationAlerts',
                  title: 'Calendar Confirmation Gate',
                  desc: 'Always require explicit Approve/Reject preview before calendar changes.',
                },
              ].map((item) => {
                const enabled = Boolean(form.notifications[item.key]);
                return (
                  <div
                    key={item.key}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#21152E]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6B5A80]">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleNotification(item.key)}
                      className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                        enabled ? 'bg-[#66D9C1]' : 'bg-[#E9E2F0]'
                      }`}
                      aria-pressed={enabled}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Theme Info + Calendar Integration Status + Data Safety */}
        <div className="lg:col-span-5 space-y-6">
          {/* Calendar Integration Status (Demo Mode) */}
          <div className="rounded-3xl bg-[#21152E] text-white p-6 shadow-[0_14px_35px_rgba(33,21,46,0.16)] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#C5F36B] text-[#21152E] flex items-center justify-center shrink-0">
                  <CalendarCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold">
                    Calendar Integration Status
                  </h2>
                  <span className="inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#66D9C1]/20 text-[#66D9C1] border border-[#66D9C1]/40">
                    DEMO MODE &bull; LOCALSTORAGE
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#E9E2F0]/85 leading-relaxed">
              SmartTask AI runs a frontend-only prototype calendar stored in your browser&apos;s{' '}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-[#C5F36B]">
                LocalStorage
              </code>
              . It is <strong>not</strong> connected to a live Google Calendar account, and all calendar additions, edits, or deletions pass through the explicit Approve/Reject confirmation preview.
            </p>

            <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#E9E2F0]/75">Stored Tasks</span>
                <span className="font-bold text-[#C5F36B]">{tasks.length} items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E9E2F0]/75">Demo Calendar Events</span>
                <span className="font-bold text-[#66D9C1]">{events.length} events</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E9E2F0]/75">Backend / API Keys</span>
                <span className="font-bold text-[#FFBFA3]">None Required</span>
              </div>
            </div>
          </div>

          {/* Theme Information: Midnight Bloom */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#E9E2F0] text-[#21152E] flex items-center justify-center">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#21152E]">
                  Theme: Midnight Bloom
                </h2>
                <p className="text-xs text-[#7D6C91]">
                  Signature SmartTask AI visual identity
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="rounded-2xl border border-[#E9E2F0] p-3 bg-[#F8F6FA] flex items-center gap-3"
                >
                  <span
                    className="w-9 h-9 rounded-xl shrink-0 border border-black/10 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#21152E] truncate">
                      {swatch.name}
                    </p>
                    <p className="text-[10px] font-mono text-[#6B5A80]">
                      {swatch.hex}
                    </p>
                    <p className="text-[10px] text-[#7D6C91] truncate">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backup & Reset Protection */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFF0E9] text-[#9A3A15] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#21152E]">
                  Data Management
                </h2>
                <p className="text-xs text-[#7D6C91]">
                  Export your local tasks &amp; events or restore original demo data
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleExportBackup}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#21152E] bg-[#E9E2F0] hover:bg-[#dcd2e6] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Export JSON Backup
              </button>

              <button
                type="button"
                onClick={onRequestResetDemo}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#9A3A15] bg-[#FFF0E9] hover:bg-[#FFBFA3] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
