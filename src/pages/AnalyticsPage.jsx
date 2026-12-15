import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { CheckCircle2, TrendingUp, Target, Flame } from 'lucide-react';
import {
  CATEGORIES,
  MIDNIGHT_BLOOM,
  WEEKLY_PRODUCTIVITY_BASELINE,
} from '../data/initialData';

const CATEGORY_COLORS = {
  Projects: MIDNIGHT_BLOOM.midnightPlum,
  'Coding & Practice': MIDNIGHT_BLOOM.mintTeal,
  'Study & Notes': MIDNIGHT_BLOOM.goldenAmber,
  Career: MIDNIGHT_BLOOM.softPeach,
  Personal: MIDNIGHT_BLOOM.electricLime,
};

export default function AnalyticsPage({ tasks, events }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completionPct =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalFocusMinutes = tasks.reduce(
    (sum, t) => sum + (Number(t.estimatedDuration) || 0),
    0
  );
  const completedFocusMinutes = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + (Number(t.estimatedDuration) || 0), 0);

  const todayWeekday = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
  });

  const weeklyCompletedData = useMemo(
    () =>
      WEEKLY_PRODUCTIVITY_BASELINE.map((row) =>
        row.day === todayWeekday
          ? {
              ...row,
              completed: Math.max(row.completed, completedTasks),
              focusHours: Number(
                Math.max(row.focusHours, completedFocusMinutes / 60 + 2.5).toFixed(1)
              ),
            }
          : row
      ),
    [todayWeekday, completedTasks, completedFocusMinutes]
  );

  const completionDonutData = [
    { name: 'Completed', value: completedTasks, color: MIDNIGHT_BLOOM.mintTeal },
    {
      name: 'Remaining',
      value: Math.max(0, totalTasks - completedTasks),
      color: MIDNIGHT_BLOOM.lavenderMist,
    },
  ];

  const priorityDistribution = useMemo(() => {
    const active = tasks.filter((t) => !t.completed);
    return [
      {
        name: 'High',
        count: active.filter((t) => t.priority === 'High').length,
        color: MIDNIGHT_BLOOM.softPeach,
      },
      {
        name: 'Medium',
        count: active.filter((t) => t.priority === 'Medium').length,
        color: MIDNIGHT_BLOOM.goldenAmber,
      },
      {
        name: 'Low',
        count: active.filter((t) => t.priority === 'Low').length,
        color: MIDNIGHT_BLOOM.lavenderMist,
      },
      {
        name: 'Completed',
        count: completedTasks,
        color: MIDNIGHT_BLOOM.mintTeal,
      },
    ];
  }, [tasks, completedTasks]);

  const categoryDistribution = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        name: cat,
        shortName: cat.split(' ')[0],
        tasks: tasks.filter((t) => t.category === cat).length,
        events: events.filter((e) => e.category === cat).length,
        color: CATEGORY_COLORS[cat] || MIDNIGHT_BLOOM.midnightPlum,
      })),
    [tasks, events]
  );

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21152E]">
          Productivity Analytics
        </h1>
        <p className="text-sm text-[#6B5A80] mt-1">
          Real-time insights from your tasks and Demo Calendar sessions
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7D6C91]">
              Completion Rate
            </span>
            <CheckCircle2 className="w-5 h-5 text-[#66D9C1]" />
          </div>
          <p className="text-3xl font-extrabold text-[#21152E] mt-2">
            {completionPct}%
          </p>
          <p className="text-xs text-[#6B5A80] mt-1">
            {completedTasks} of {totalTasks} tasks finished
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7D6C91]">
              Planned Workload
            </span>
            <Target className="w-5 h-5 text-[#21152E]" />
          </div>
          <p className="text-3xl font-extrabold text-[#21152E] mt-2">
            {(totalFocusMinutes / 60).toFixed(1)}h
          </p>
          <p className="text-xs text-[#6B5A80] mt-1">
            {(completedFocusMinutes / 60).toFixed(1)}h already completed
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7D6C91]">
              Calendar Blocks
            </span>
            <TrendingUp className="w-5 h-5 text-[#F4C95D]" />
          </div>
          <p className="text-3xl font-extrabold text-[#21152E] mt-2">
            {events.length}
          </p>
          <p className="text-xs text-[#6B5A80] mt-1">
            Scheduled across categories
          </p>
        </div>

        <div className="rounded-3xl bg-[#21152E] text-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E9E2F0]/75">
              Focus Streak
            </span>
            <Flame className="w-5 h-5 text-[#C5F36B]" />
          </div>
          <p className="text-3xl font-extrabold text-[#C5F36B] mt-2">6 Days</p>
          <p className="text-xs text-[#E9E2F0]/80 mt-1">
            Consistent daily task momentum
          </p>
        </div>
      </div>

      {/* Charts Row 1: Weekly Completed Tasks + Completion Percentage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
          <h2 className="text-lg font-bold text-[#21152E]">
            Weekly Completed Tasks
          </h2>
          <p className="text-xs text-[#7D6C91] mb-4">
            Tasks finished each day compared to planned capacity
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyCompletedData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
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
                  name="Planned"
                  fill="#E9E2F0"
                  radius={[8, 8, 0, 0]}
                  barSize={18}
                />
                <Bar
                  dataKey="completed"
                  name="Completed"
                  fill="#66D9C1"
                  radius={[8, 8, 0, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] flex flex-col">
          <h2 className="text-lg font-bold text-[#21152E]">
            Task Completion Percentage
          </h2>
          <p className="text-xs text-[#7D6C91]">
            Live ratio of completed vs. remaining tasks
          </p>

          <div className="relative h-56 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionDonutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {completionDonutData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21152E',
                    border: 'none',
                    borderRadius: '14px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-extrabold text-[#21152E]">
                {completionPct}%
              </span>
              <span className="text-xs font-semibold text-[#7D6C91]">
                Completed
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs font-semibold pt-2">
            <span className="flex items-center gap-2 text-[#21152E]">
              <span className="w-3 h-3 rounded-full bg-[#66D9C1]" />
              Completed ({completedTasks})
            </span>
            <span className="flex items-center gap-2 text-[#6B5A80]">
              <span className="w-3 h-3 rounded-full bg-[#E9E2F0]" />
              Remaining ({totalTasks - completedTasks})
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row 2: Priority Distribution + Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
          <h2 className="text-lg font-bold text-[#21152E]">
            Priority Distribution
          </h2>
          <p className="text-xs text-[#7D6C91] mb-4">
            Active priorities and completed tasks in Midnight Bloom tones
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={priorityDistribution}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9E2F0"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#21152E', fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B5A80', fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21152E',
                    border: 'none',
                    borderRadius: '14px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Tasks" radius={[10, 10, 0, 0]} barSize={42}>
                  {priorityDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
          <h2 className="text-lg font-bold text-[#21152E]">
            Category Distribution
          </h2>
          <p className="text-xs text-[#7D6C91] mb-4">
            Tasks vs. calendar blocks across focus areas
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryDistribution}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9E2F0"
                />
                <XAxis
                  dataKey="shortName"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#21152E', fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B5A80', fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21152E',
                    border: 'none',
                    borderRadius: '14px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="tasks"
                  name="Tasks"
                  fill="#21152E"
                  radius={[8, 8, 0, 0]}
                  barSize={20}
                />
                <Bar
                  dataKey="events"
                  name="Calendar Events"
                  fill="#C5F36B"
                  radius={[8, 8, 0, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Productivity Trends Area Chart */}
      <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#21152E]">
              Productivity &amp; Deep Focus Trends
            </h2>
            <p className="text-xs text-[#7D6C91]">
              Daily deep-work focus hours across the week
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F2FBD9] text-[#2F4D07] border border-[#C5F36B]">
            Peak Day: Thu (6.0h)
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={weeklyCompletedData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="midnightBloomGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#66D9C1" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#E9E2F0" stopOpacity={0.05} />
                </linearGradient>
              </defs>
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
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#21152E',
                  border: 'none',
                  borderRadius: '14px',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="focusHours"
                name="Focus Hours"
                stroke="#21152E"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#midnightBloomGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
