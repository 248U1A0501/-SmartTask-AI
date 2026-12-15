import React from 'react';
import {
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ListTodo,
  Sparkles,
  Calendar as CalendarIcon,
  ArrowRight,
  Check,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  CATEGORY_STYLES,
  WEEKLY_PRODUCTIVITY_BASELINE,
  formatDateISO,
} from '../data/initialData';
import {
  formatDuration,
  formatShortDate,
  formatTimeDisplay,
  isTaskOverdue,
} from '../utils/timeUtils';
import { CategoryBadge, PriorityBadge } from '../components/Badges';

export default function DashboardPage({
  profile,
  tasks,
  events,
  onQuickAddTask,
  onToggleTaskComplete,
  onNavigate,
}) {
  const todayISO = formatDateISO(new Date());

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const overdueTasks = tasks.filter((t) => isTaskOverdue(t, todayISO)).length;

  const completionPct =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const todayEvents = [...events]
    .filter((e) => e.date === todayISO)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const upcomingDeadlines = [...tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'))
    .slice(0, 5);

  // Merge today's live completed count into weekly productivity chart
  const todayWeekday = new Date().toLocaleDateString('en-US', { weekday: 'short' });
  const chartData = WEEKLY_PRODUCTIVITY_BASELINE.map((row) =>
    row.day === todayWeekday
      ? {
          ...row,
          completed: Math.max(row.completed, completedTasks),
          planned: Math.max(row.planned, pendingTasks + completedTasks),
        }
      : row
  );

  const statCards = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      sub: `${completionPct}% overall completion`,
      icon: ListTodo,
      cardBg: 'bg-white',
      iconBg: 'bg-[#E9E2F0] text-[#21152E]',
      accentBar: 'bg-[#21152E]',
      onClick: () => onNavigate('tasks'),
    },
    {
      label: 'Completed Tasks',
      value: completedTasks,
      sub: 'Great momentum today',
      icon: CheckCircle2,
      cardBg: 'bg-white',
      iconBg: 'bg-[#E6FAF6] text-[#0F4F42]',
      accentBar: 'bg-[#66D9C1]',
      onClick: () => onNavigate('tasks'),
    },
    {
      label: 'Pending Tasks',
      value: pendingTasks,
      sub: 'Ready for AI scheduling',
      icon: Clock,
      cardBg: 'bg-white',
      iconBg: 'bg-[#FEF7E2] text-[#7D5A04]',
      accentBar: 'bg-[#F4C95D]',
      onClick: () => onNavigate('tasks'),
    },
    {
      label: 'Overdue Tasks',
      value: overdueTasks,
      sub: overdueTasks > 0 ? 'Needs immediate focus' : 'All deadlines on track',
      icon: AlertTriangle,
      cardBg: overdueTasks > 0 ? 'bg-[#FFF7F4]' : 'bg-white',
      iconBg: 'bg-[#FFF0E9] text-[#7A3316]',
      accentBar: 'bg-[#FFBFA3]',
      onClick: () => onNavigate('tasks'),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-[#21152E] text-white p-6 sm:p-8 shadow-[0_18px_45px_rgba(33,21,46,0.14)] relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#C5F36B]/12 blur-2xl pointer-events-none" />
        <div className="absolute right-20 -bottom-16 w-44 h-44 rounded-full bg-[#FFBFA3]/15 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#C5F36B] text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              SmartTask AI Daily Brief
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good morning, {profile.name || 'Sathvika'}!
            </h1>
            <p className="text-sm sm:text-base text-[#E9E2F0]/85 mt-1.5">
              Let&apos;s make today productive. You have{' '}
              <span className="font-semibold text-[#C5F36B]">
                {pendingTasks} pending {pendingTasks === 1 ? 'task' : 'tasks'}
              </span>{' '}
              and{' '}
              <span className="font-semibold text-[#FFBFA3]">
                {todayEvents.length} scheduled {todayEvents.length === 1 ? 'block' : 'blocks'}
              </span>{' '}
              today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/15 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C5F36B]" />
              Open AI Planner
            </button>

            <button
              type="button"
              onClick={onQuickAddTask}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-[0_8px_24px_rgba(197,243,107,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Quick Add Task
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              style={{ animationDelay: `${idx * 60}ms` }}
              className={`animate-fade-up text-left rounded-3xl ${card.cardBg} border border-[#E9E2F0] p-5 shadow-[0_4px_20px_rgba(33,21,46,0.04)] hover:shadow-[0_12px_30px_rgba(33,21,46,0.09)] hover:-translate-y-0.5 transition-all cursor-pointer relative overflow-hidden`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 ${card.accentBar}`} />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7D6C91]">
                    {card.label}
                  </p>
                  <p className="text-3xl font-extrabold text-[#21152E] mt-2">
                    {card.value}
                  </p>
                  <p className="text-xs text-[#6B5A80] mt-1">{card.sub}</p>
                </div>
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${card.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Middle Row: Today's Schedule + Weekly Productivity Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#21152E]">
                Today&apos;s Schedule
              </h2>
              <p className="text-xs text-[#7D6C91]">
                Demo Calendar blocks for {formatShortDate(todayISO)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calendar')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#21152E] px-3 py-1.5 rounded-xl bg-[#E9E2F0]/70 hover:bg-[#E9E2F0] transition-colors cursor-pointer"
            >
              Calendar
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {todayEvents.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-2xl bg-[#F8F6FA] border border-dashed border-[#D3C4E3]">
              <CalendarIcon className="w-8 h-8 text-[#7D6C91] mb-2" />
              <p className="text-sm font-semibold text-[#21152E]">
                No events scheduled today
              </p>
              <p className="text-xs text-[#7D6C91] mt-1 max-w-xs">
                Use the AI Planner to generate a conflict-free schedule or add an event on the Calendar page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[#C5F36B] text-[#21152E] hover:bg-[#B5E853] cursor-pointer"
              >
                Plan My Day
              </button>
            </div>
          ) : (
            <div className="space-y-3 flex-1">
              {todayEvents.map((evt) => {
                const catStyle =
                  CATEGORY_STYLES[evt.category] || CATEGORY_STYLES.Personal;
                return (
                  <div
                    key={evt.id}
                    onClick={() => onNavigate('calendar')}
                    className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F6FA] hover:bg-[#E9E2F0]/55 border border-[#E9E2F0] transition-all cursor-pointer"
                  >
                    <div
                      className="w-1.5 self-stretch rounded-full shrink-0"
                      style={{ backgroundColor: catStyle.dot }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#21152E]">
                          {formatTimeDisplay(evt.startTime)}
                        </span>
                        <span className="text-[11px] font-semibold text-[#7D6C91] bg-white px-2 py-0.5 rounded-full border border-[#E9E2F0]">
                          {formatDuration(evt.duration)}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#21152E] mt-1 truncate">
                        {evt.title}
                      </p>
                      <div className="mt-1.5">
                        <CategoryBadge category={evt.category} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Weekly Productivity Chart */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#21152E]">
                Weekly Productivity
              </h2>
              <p className="text-xs text-[#7D6C91]">
                Planned vs. completed tasks across the week
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-[#21152E]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#21152E]" />
                Completed
              </span>
              <span className="flex items-center gap-1.5 text-[#7D6C91]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C5F36B]" />
                Planned
              </span>
            </div>
          </div>

          <div className="h-64 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9E2F0"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B5A80', fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B5A80', fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: '#F8F6FA' }}
                  contentStyle={{
                    backgroundColor: '#21152E',
                    border: 'none',
                    borderRadius: '14px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="planned"
                  name="Planned Tasks"
                  fill="#C5F36B"
                  radius={[8, 8, 0, 0]}
                  barSize={18}
                />
                <Bar
                  dataKey="completed"
                  name="Completed Tasks"
                  fill="#21152E"
                  radius={[8, 8, 0, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Upcoming Deadlines */}
      <section className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#21152E]">
              Upcoming Deadlines
            </h2>
            <p className="text-xs text-[#7D6C91]">
              Prioritized active tasks — check off completed items directly
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tasks')}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#21152E] px-3 py-1.5 rounded-xl bg-[#E9E2F0]/70 hover:bg-[#E9E2F0] transition-colors cursor-pointer"
          >
            All Tasks
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {upcomingDeadlines.length === 0 ? (
          <div className="rounded-2xl bg-[#E6FAF6] border border-[#66D9C1] p-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#0F4F42] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#0F4F42]">
              All tasks completed!
            </p>
            <p className="text-xs text-[#135D4F] mt-1">
              Click Quick Add Task above whenever you&apos;re ready to plan your next milestone.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E9E2F0]">
            {upcomingDeadlines.map((task) => {
              const overdue = isTaskOverdue(task, todayISO);
              return (
                <div
                  key={task.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8F6FA]/70 px-2 rounded-2xl transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleTaskComplete(task.id)}
                      className="mt-0.5 w-5 h-5 rounded-lg border-2 border-[#21152E]/35 hover:border-[#21152E] hover:bg-[#C5F36B]/40 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      aria-label={`Mark "${task.title}" completed`}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 text-[#21152E]" />}
                    </button>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#21152E] truncate">
                        {task.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <CategoryBadge category={task.category} />
                        <span className="text-xs text-[#7D6C91]">
                          Est. {formatDuration(task.estimatedDuration)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pl-8 sm:pl-0 shrink-0">
                    <PriorityBadge priority={task.priority} completed={task.completed} />
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        overdue
                          ? 'bg-[#FFF0E9] text-[#9A3A15] border border-[#FFBFA3]'
                          : task.dueDate === todayISO
                          ? 'bg-[#FEF7E2] text-[#7D5A04] border border-[#F4C95D]'
                          : 'bg-[#F8F6FA] text-[#59496B] border border-[#E9E2F0]'
                      }`}
                    >
                      {overdue
                        ? `Overdue (${formatShortDate(task.dueDate)})`
                        : task.dueDate === todayISO
                        ? 'Due Today'
                        : `Due ${formatShortDate(task.dueDate)}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
