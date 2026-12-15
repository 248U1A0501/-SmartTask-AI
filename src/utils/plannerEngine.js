import { minutesToTime, timeToMinutes } from './timeUtils.js';

const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/**
 * Rule-based SmartTask AI scheduler:
 * - Never schedules completed tasks
 * - Schedules high-priority tasks first (tie-breaker: earliest due date, optional regenerate variation)
 * - Respects available hours budget and task durations
 * - Avoids overlapping tasks (both within the plan and optionally against existing calendar events on that date)
 */
export function generateSmartSchedule({
  tasks,
  selectedTaskIds,
  availableHours,
  planningDate,
  startHour = '09:00',
  existingEvents = [],
  variationSeed = 0,
}) {
  const maxMinutes = Math.max(15, Math.round((Number(availableHours) || 0) * 60));

  // Filter out completed tasks and keep only chosen tasks
  const candidateTasks = tasks.filter(
    (t) => !t.completed && selectedTaskIds.includes(t.id)
  );

  // Sort by Priority (High -> Medium -> Low), then earliest due date, then duration/seed
  const sorted = [...candidateTasks].sort((a, b) => {
    const pDiff = (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
    if (pDiff !== 0) return pDiff;

    if (variationSeed > 0) {
      // On regenerate, rotate tie-breaks within the same priority tier so user gets a fresh arrangement
      const hashA = (a.title.length + variationSeed * 7) % 11;
      const hashB = (b.title.length + variationSeed * 13) % 11;
      if (hashA !== hashB && a.dueDate === b.dueDate) {
        return hashA - hashB;
      }
    }

    if (a.dueDate !== b.dueDate) {
      return (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31');
    }

    return (a.estimatedDuration || 60) - (b.estimatedDuration || 60);
  });

  // Collect busy intervals from existing calendar events on planningDate to avoid overlaps
  const busyIntervals = existingEvents
    .filter((evt) => evt.date === planningDate)
    .map((evt) => {
      const start = timeToMinutes(evt.startTime);
      const end = start + (Number(evt.duration) || 30);
      return { start, end, title: evt.title };
    })
    .sort((a, b) => a.start - b.start);

  let cursorMinute = timeToMinutes(startHour);
  if (variationSeed > 0) {
    // Allow subtle break buffer adjustment on regenerate (0, 10, or 15 min breaks)
    cursorMinute += (variationSeed % 2) * 15;
  }

  const breakMinutes = variationSeed % 3 === 2 ? 15 : 10;
  let usedTaskMinutes = 0;

  const scheduled = [];
  const skipped = [];

  const findNextAvailableSlot = (startMin, durationMin) => {
    let candidateStart = startMin;
    let moved = true;
    while (moved) {
      moved = false;
      const candidateEnd = candidateStart + durationMin;
      for (const busy of busyIntervals) {
        if (candidateStart < busy.end && candidateEnd > busy.start) {
          candidateStart = busy.end + 5;
          moved = true;
          break;
        }
      }
    }
    return candidateStart;
  };

  for (const task of sorted) {
    const duration = Math.max(15, Number(task.estimatedDuration) || 45);
    if (usedTaskMinutes + duration > maxMinutes) {
      skipped.push({
        ...task,
        reason: `Exceeds remaining ${Math.max(0, maxMinutes - usedTaskMinutes)}m of your ${availableHours}h budget`,
      });
      continue;
    }

    const slotStart = findNextAvailableSlot(cursorMinute, duration);
    const slotEnd = slotStart + duration;

    if (slotEnd > 22 * 60 + 30) {
      skipped.push({
        ...task,
        reason: 'Would extend past evening cutoff (10:30 PM)',
      });
      continue;
    }

    scheduled.push({
      id: `plan-${task.id}-${variationSeed}`,
      taskId: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
      duration,
      startTime: minutesToTime(slotStart),
      endTime: minutesToTime(slotEnd),
      startMinutes: slotStart,
      endMinutes: slotEnd,
      rationale:
        task.priority === 'High'
          ? 'Prioritized early in peak focus window'
          : task.priority === 'Medium'
          ? 'Balanced mid-session deep work block'
          : 'Scheduled in remaining available focus capacity',
    });

    busyIntervals.push({ start: slotStart, end: slotEnd, title: task.title });
    busyIntervals.sort((a, b) => a.start - b.start);

    usedTaskMinutes += duration;
    cursorMinute = slotEnd + breakMinutes;
  }

  return {
    planningDate,
    availableHours: Number(availableHours) || 0,
    totalScheduledMinutes: usedTaskMinutes,
    utilizationPercent: Math.min(100, Math.round((usedTaskMinutes / maxMinutes) * 100)),
    scheduled,
    skipped,
    generatedAt: new Date().toISOString(),
  };
}
