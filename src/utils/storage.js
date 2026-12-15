import {
  createInitialEvents,
  createInitialTasks,
  INITIAL_SETTINGS,
} from '../data/initialData';

const STORAGE_KEYS = {
  TASKS: 'smarttask_ai_tasks_v1',
  EVENTS: 'smarttask_ai_events_v1',
  SETTINGS: 'smarttask_ai_settings_v1',
  PLANNER: 'smarttask_ai_planner_v1',
};

function safeRead(key, fallbackFactory) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const initial = fallbackFactory();
      window.localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return fallbackFactory();
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in demo mode
  }
}

export function loadTasks() {
  return safeRead(STORAGE_KEYS.TASKS, () => createInitialTasks(new Date()));
}

export function saveTasks(tasks) {
  safeWrite(STORAGE_KEYS.TASKS, tasks);
}

export function loadEvents() {
  return safeRead(STORAGE_KEYS.EVENTS, () => createInitialEvents(new Date()));
}

export function saveEvents(events) {
  safeWrite(STORAGE_KEYS.EVENTS, events);
}

export function loadSettings() {
  return safeRead(STORAGE_KEYS.SETTINGS, () => INITIAL_SETTINGS);
}

export function saveSettings(settings) {
  safeWrite(STORAGE_KEYS.SETTINGS, settings);
}

export function loadSavedPlan() {
  return safeRead(STORAGE_KEYS.PLANNER, () => null);
}

export function savePlan(plan) {
  safeWrite(STORAGE_KEYS.PLANNER, plan);
}

export function resetAllDemoData() {
  const now = new Date();
  const tasks = createInitialTasks(now);
  const events = createInitialEvents(now);
  const settings = INITIAL_SETTINGS;
  safeWrite(STORAGE_KEYS.TASKS, tasks);
  safeWrite(STORAGE_KEYS.EVENTS, events);
  safeWrite(STORAGE_KEYS.SETTINGS, settings);
  safeWrite(STORAGE_KEYS.PLANNER, null);
  return { tasks, events, settings };
}
