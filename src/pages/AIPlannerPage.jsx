import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Clock,
  Calendar as CalendarIcon,
  RefreshCw,
  CheckSquare,
  Square,
  CalendarPlus,
  AlertCircle,
  Zap,
  Loader2,
} from 'lucide-react';
import { formatDateISO } from '../data/initialData';
import { generateSmartSchedule } from '../utils/plannerEngine';
import {
  formatDuration,
  formatReadableDate,
  formatTimeDisplay,
} from '../utils/timeUtils';
import { CategoryBadge, PriorityBadge } from '../components/Badges';

export default function AIPlannerPage({
  tasks,
  events,
  settings,
  savedPlan,
  onSavePlan,
  onProposeCalendarEvents,
}) {
  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const [availableHours, setAvailableHours] = useState(
    settings?.workingHours?.dailyFocusHours || 5
  );
  const [planningDate, setPlanningDate] = useState(formatDateISO(new Date()));
  const [selectedTaskIds, setSelectedTaskIds] = useState(() =>
    activeTasks.map((t) => t.id)
  );
  const [variationSeed, setVariationSeed] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState(savedPlan);

  // Keep selectedTaskIds synced if tasks are added/completed
  useEffect(() => {
    const activeIds = new Set(activeTasks.map((t) => t.id));
    setSelectedTaskIds((prev) => {
      const filtered = prev.filter((id) => activeIds.has(id));
      return filtered.length > 0 ? filtered : Array.from(activeIds);
    });
  }, [tasks.length]);

  const toggleTaskSelection = (id) => {
    setSelectedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllActive = () => {
    setSelectedTaskIds(activeTasks.map((t) => t.id));
  };

  const clearSelection = () => {
    setSelectedTaskIds([]);
  };

  const runPlanner = (seedOverride = variationSeed) => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generateSmartSchedule({
        tasks,
        selectedTaskIds,
        availableHours,
        planningDate,
        startHour: settings?.workingHours?.start || '09:00',
        existingEvents: events,
        variationSeed: seedOverride,
      });
      setPlan(result);
      onSavePlan(result);
      setIsGenerating(false);
    }, 420);
  };

  const handleGenerate = () => {
    setVariationSeed(0);
    runPlanner(0);
  };

  const handleRegenerate = () => {
    const nextSeed = variationSeed + 1;
    setVariationSeed(nextSeed);
    runPlanner(nextSeed);
  };

  const handleSendToCalendar = () => {
    if (!plan || !plan.scheduled.length) return;
    const proposedEvents = plan.scheduled.map((block, idx) => ({
      id: `evt-ai-${Date.now()}-${idx}`,
      title: block.title,
      date: plan.planningDate,
      startTime: block.startTime,
      duration: block.duration,
      category: block.category,
      notes: `AI Planned (${block.priority} priority) — ${block.rationale}`,
      source: 'AI Planner',
    }));

    onProposeCalendarEvents({
      action: 'batch-create',
      sourceLabel: 'AI Smart Planner',
      events: proposedEvents,
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#21152E] text-[#C5F36B] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Rule-Based Smart Scheduling Engine
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21152E]">
            AI Daily Planner
          </h1>
          <p className="text-sm text-[#6B5A80] mt-1">
            Automatically prioritizes High-priority tasks, avoids overlaps with existing events, and respects your available hours.
          </p>
        </div>

        {plan && plan.scheduled.length > 0 && (
          <button
            type="button"
            onClick={handleSendToCalendar}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-[0_8px_20px_rgba(197,243,107,0.28)] transition-all cursor-pointer shrink-0"
          >
            <CalendarPlus className="w-4 h-4" />
            Preview in Calendar
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Configuration Panel */}
        <div className="xl:col-span-5 space-y-5">
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-5">
            <h2 className="text-lg font-bold text-[#21152E]">
              1. Configure Focus Window
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Planning Date
                </label>
                <div className="relative">
                  <CalendarIcon className="w-4 h-4 text-[#7D6C91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={planningDate}
                    onChange={(e) => setPlanningDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                  Available Hours ({availableHours}h)
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#7D6C91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="number"
                    min={1}
                    max={14}
                    step={0.5}
                    value={availableHours}
                    onChange={(e) => setAvailableHours(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <input
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={availableHours}
                onChange={(e) => setAvailableHours(Number(e.target.value))}
                className="w-full accent-[#21152E] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-medium text-[#7D6C91] mt-1">
                <span>1 hr</span>
                <span>6 hrs</span>
                <span>12 hrs</span>
              </div>
            </div>

            {/* Rules Summary */}
            <div className="rounded-2xl bg-[#E9E2F0]/55 border border-[#E9E2F0] p-3.5 text-xs text-[#39254F] space-y-1">
              <p className="font-bold text-[#21152E] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                Scheduling Rules Active
              </p>
              <p>• High priority tasks scheduled first, then Medium, then Low</p>
              <p>• Respects {availableHours}h budget &amp; avoids existing calendar overlaps</p>
              <p>• Completed tasks are automatically excluded</p>
            </div>
          </div>

          {/* Task Selection */}
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#21152E]">
                  2. Choose Tasks ({selectedTaskIds.length})
                </h2>
                <p className="text-xs text-[#7D6C91]">
                  Select pending tasks to include in your AI schedule
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={selectAllActive}
                  className="px-2.5 py-1 rounded-lg bg-[#F8F6FA] hover:bg-[#E9E2F0] text-[#21152E] cursor-pointer"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="px-2.5 py-1 rounded-lg bg-[#F8F6FA] hover:bg-[#E9E2F0] text-[#7D6C91] cursor-pointer"
                >
                  None
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {activeTasks.length === 0 ? (
                <p className="text-xs text-[#7D6C91] py-6 text-center">
                  All tasks are completed! Add new tasks on the My Tasks page to schedule them.
                </p>
              ) : (
                activeTasks.map((task) => {
                  const selected = selectedTaskIds.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTaskSelection(task.id)}
                      className={`w-full text-left flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#F8F6FA] border-[#21152E] shadow-xs'
                          : 'bg-white border-[#E9E2F0] hover:bg-[#F8F6FA]/60'
                      }`}
                    >
                      {selected ? (
                        <CheckSquare className="w-5 h-5 text-[#21152E] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-[#9585A8] shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#21152E] truncate">
                          {task.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <PriorityBadge priority={task.priority} />
                          <span className="text-[11px] font-semibold text-[#59496B]">
                            {formatDuration(task.estimatedDuration)}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}

              {completedTasks.length > 0 && (
                <div className="pt-2 border-t border-[#E9E2F0]">
                  <p className="text-[11px] font-semibold text-[#7D6C91] mb-1.5">
                    Excluded Completed Tasks ({completedTasks.length})
                  </p>
                  {completedTasks.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#E6FAF6]/50 text-xs text-[#135D4F] mb-1"
                    >
                      <span className="line-through truncate">{t.title}</span>
                      <span className="font-bold shrink-0 ml-2">Done</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={selectedTaskIds.length === 0 || isGenerating}
                onClick={handleGenerate}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {isGenerating ? 'Optimizing Plan...' : 'Generate Daily Plan'}
              </button>

              {plan && (
                <button
                  type="button"
                  disabled={selectedTaskIds.length === 0 || isGenerating}
                  onClick={handleRegenerate}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold text-white bg-[#21152E] hover:bg-[#332245] disabled:opacity-50 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  Regenerate
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Timeline Output */}
        <div className="xl:col-span-7">
          <div className="rounded-3xl bg-white border border-[#E9E2F0] p-6 shadow-[0_4px_20px_rgba(33,21,46,0.04)] min-h-[540px] flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E9E2F0]">
              <div>
                <h2 className="text-lg font-bold text-[#21152E]">
                  Suggested Smart Timeline
                </h2>
                <p className="text-xs text-[#7D6C91]">
                  {plan
                    ? `Plan for ${formatReadableDate(plan.planningDate)} • ${formatDuration(
                        plan.totalScheduledMinutes
                      )} scheduled (${plan.utilizationPercent}% of ${plan.availableHours}h budget)`
                    : 'Choose your available hours and tasks, then click Generate Daily Plan.'}
                </p>
              </div>

              {plan && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E6FAF6] text-[#0F4F42] border border-[#66D9C1]">
                  {plan.scheduled.length} Blocks Scheduled
                </span>
              )}
            </div>

            {isGenerating ? (
              <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-3xl bg-[#21152E] text-[#C5F36B] flex items-center justify-center animate-pulse-soft mb-4">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#21152E]">
                  Building your conflict-free schedule...
                </h3>
                <p className="text-sm text-[#7D6C91] mt-1 max-w-sm">
                  Sorting by priority, fitting durations into {availableHours}h, and avoiding overlaps.
                </p>
              </div>
            ) : !plan ? (
              <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-3xl bg-[#E9E2F0] text-[#21152E] flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#21152E]">
                  Ready to Plan Smarter
                </h3>
                <p className="text-sm text-[#6B5A80] mt-1 max-w-md">
                  Click &ldquo;Generate Daily Plan&rdquo; on the left to build a prioritized, non-overlapping schedule tailored to your focus capacity.
                </p>
                <button
                  type="button"
                  disabled={selectedTaskIds.length === 0}
                  onClick={handleGenerate}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold bg-[#C5F36B] text-[#21152E] hover:bg-[#B5E853] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Suggested Plan
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-5 flex-1">
                {plan.scheduled.length === 0 ? (
                  <div className="rounded-2xl bg-[#FFF0E9] border border-[#FFBFA3] p-6 text-center">
                    <AlertCircle className="w-8 h-8 text-[#9A3A15] mx-auto mb-2" />
                    <p className="text-sm font-bold text-[#5E220B]">
                      No tasks fit within {plan.availableHours}h
                    </p>
                    <p className="text-xs text-[#7A3316] mt-1">
                      Increase your available hours or select shorter tasks.
                    </p>
                  </div>
                ) : (
                  <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E9E2F0]">
                    {plan.scheduled.map((block, index) => (
                      <div
                        key={block.id}
                        style={{ animationDelay: `${index * 60}ms` }}
                        className="animate-fade-up relative rounded-2xl bg-[#F8F6FA] border border-[#E9E2F0] p-4 hover:border-[#21152E]/35 transition-all"
                      >
                        {/* Timeline dot */}
                        <span
                          className="absolute -left-[21px] top-5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs"
                          style={{
                            backgroundColor:
                              block.priority === 'High'
                                ? '#FFBFA3'
                                : block.priority === 'Medium'
                                ? '#F4C95D'
                                : '#21152E',
                          }}
                        />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-extrabold text-[#21152E]">
                            <span className="px-2.5 py-1 rounded-lg bg-[#21152E] text-[#C5F36B]">
                              {formatTimeDisplay(block.startTime)} –{' '}
                              {formatTimeDisplay(block.endTime)}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E9E2F0] text-[#59496B]">
                              {formatDuration(block.duration)}
                            </span>
                          </div>
                          <PriorityBadge priority={block.priority} />
                        </div>

                        <h4 className="text-base font-bold text-[#21152E] mt-2.5">
                          {block.title}
                        </h4>
                        {block.description && (
                          <p className="text-xs text-[#59496B] mt-1">
                            {block.description}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#E9E2F0]/80">
                          <CategoryBadge category={block.category} />
                          <span className="text-[11px] font-medium text-[#6B5A80]">
                            AI Note: {block.rationale}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {plan.skipped.length > 0 && (
                  <div className="rounded-2xl bg-[#FEF7E2] border border-[#F4C95D] p-4">
                    <p className="text-xs font-bold text-[#5C4305] mb-2">
                      Deferred Tasks ({plan.skipped.length}) — Beyond Available Budget
                    </p>
                    <div className="space-y-1.5">
                      {plan.skipped.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between text-xs text-[#7D5A04]"
                        >
                          <span className="font-semibold">{item.title}</span>
                          <span>
                            {formatDuration(item.estimatedDuration)} • {item.reason}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
