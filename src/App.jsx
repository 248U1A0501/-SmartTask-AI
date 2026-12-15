import React, { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import ToastContainer from './components/ToastContainer';
import ConfirmModal from './components/ConfirmModal';
import TaskModal from './components/TaskModal';
import EventModal from './components/EventModal';
import CalendarConfirmationModal from './components/CalendarConfirmationModal';

import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import AIPlannerPage from './pages/AIPlannerPage';
import CalendarPage from './pages/CalendarPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';

import {
  loadEvents,
  loadSavedPlan,
  loadSettings,
  loadTasks,
  resetAllDemoData,
  saveEvents,
  savePlan,
  saveSettings,
  saveTasks,
} from './utils/storage';
import { formatDateISO } from './data/initialData';
import { isTaskOverdue } from './utils/timeUtils';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [tasks, setTasks] = useState(() => loadTasks());
  const [events, setEvents] = useState(() => loadEvents());
  const [settings, setSettings] = useState(() => loadSettings());
  const [savedPlan, setSavedPlan] = useState(() => loadSavedPlan());

  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);
  const [notificationsRead, setNotificationsRead] = useState(false);

  // Task Modals
  const [taskModalState, setTaskModalState] = useState({
    open: false,
    task: null,
  });
  const [deleteTaskTarget, setDeleteTaskTarget] = useState(null);

  // Calendar Modals (Draft -> Confirmation Preview -> Apply)
  const [eventModalState, setEventModalState] = useState({
    open: false,
    event: null,
    defaultDate: formatDateISO(new Date()),
  });
  const [calendarProposal, setCalendarProposal] = useState(null);

  // Reset Data Modal
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Persist changes to LocalStorage
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    savePlan(savedPlan);
  }, [savedPlan]);

  const addToast = useCallback((type, title, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Task Handlers
  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t))
      );
      addToast('success', 'Task Updated', `"${taskData.title}" has been saved.`);
    } else {
      const newTask = {
        ...taskData,
        id: `task-${Date.now()}`,
        createdAt: formatDateISO(new Date()),
      };
      setTasks((prev) => [newTask, ...prev]);
      addToast('success', 'Task Added', `"${newTask.title}" added to your list.`);
    }
    setTaskModalState({ open: false, task: null });
  };

  const handleToggleTaskComplete = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextCompleted = !t.completed;
        addToast(
          nextCompleted ? 'success' : 'info',
          nextCompleted ? 'Task Completed' : 'Task Reopened',
          nextCompleted
            ? `Marked "${t.title}" as completed.`
            : `"${t.title}" moved back to active tasks.`
        );
        return {
          ...t,
          completed: nextCompleted,
          status: nextCompleted ? 'Completed' : 'Pending',
          completedAt: nextCompleted ? formatDateISO(new Date()) : undefined,
        };
      })
    );
  };

  const handleConfirmDeleteTask = () => {
    if (!deleteTaskTarget) return;
    const title = deleteTaskTarget.title;
    setTasks((prev) => prev.filter((t) => t.id !== deleteTaskTarget.id));
    setDeleteTaskTarget(null);
    addToast('warning', 'Task Deleted', `"${title}" was removed.`);
  };

  // Calendar Proposal Workflow (Never modify events directly without approval!)
  const handleProposeCalendarChange = (proposal) => {
    setEventModalState((prev) => ({ ...prev, open: false }));
    setCalendarProposal(proposal);
  };

  const handleApproveCalendarProposal = () => {
    if (!calendarProposal) return;

    const { action, event, events: batchEvents } = calendarProposal;
    if (action === 'create' && event) {
      setEvents((prev) => [...prev, event]);
      addToast(
        'success',
        'Calendar Event Approved',
        `"${event.title}" added to your Demo Calendar.`
      );
    } else if (action === 'update' && event) {
      setEvents((prev) => prev.map((e) => (e.id === event.id ? event : e)));
      addToast(
        'success',
        'Calendar Event Updated',
        `Changes to "${event.title}" are now saved.`
      );
    } else if (action === 'delete' && event) {
      setEvents((prev) => prev.filter((e) => e.id !== event.id));
      addToast(
        'warning',
        'Calendar Event Removed',
        `"${event.title}" removed from Demo Calendar.`
      );
    } else if (action === 'batch-create' && Array.isArray(batchEvents)) {
      setEvents((prev) => [...prev, ...batchEvents]);
      addToast(
        'success',
        'AI Schedule Approved',
        `${batchEvents.length} time blocks added to your Demo Calendar.`
      );
    }

    setCalendarProposal(null);
  };

  const handleRejectCalendarProposal = () => {
    setCalendarProposal(null);
    addToast(
      'info',
      'Change Rejected',
      'Calendar proposal dismissed. No changes were made to your calendar.'
    );
  };

  // Settings Handlers
  const handleSaveSettings = (updatedSettings) => {
    setSettings(updatedSettings);
    addToast(
      'success',
      'Settings Saved',
      'Your profile, working hours, and preferences are updated.'
    );
  };

  const handleConfirmResetDemo = () => {
    const fresh = resetAllDemoData();
    setTasks(fresh.tasks);
    setEvents(fresh.events);
    setSettings(fresh.settings);
    setSavedPlan(null);
    setResetConfirmOpen(false);
    addToast(
      'info',
      'Demo Data Restored',
      'Sample tasks, events, and default settings have been reset.'
    );
  };

  const todayISO = formatDateISO(new Date());
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const alertCount =
    tasks.filter((t) => isTaskOverdue(t, todayISO) || (!t.completed && t.dueDate === todayISO))
      .length + events.filter((e) => e.date === todayISO).length;

  return (
    <div className="min-h-screen flex bg-[#F8F6FA] text-[#21152E]">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        profile={settings.profile}
        pendingCount={pendingCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar
          profile={settings.profile}
          tasks={tasks}
          events={events}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={setActivePage}
          unreadNotificationsCount={notificationsRead ? 0 : alertCount}
          onMarkNotificationsRead={() => setNotificationsRead(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              profile={settings.profile}
              tasks={tasks}
              events={events}
              onQuickAddTask={() => setTaskModalState({ open: true, task: null })}
              onToggleTaskComplete={handleToggleTaskComplete}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'tasks' && (
            <TasksPage
              tasks={tasks}
              globalSearch={searchQuery}
              onAddTask={() => setTaskModalState({ open: true, task: null })}
              onEditTask={(task) => setTaskModalState({ open: true, task })}
              onDeleteTask={(task) => setDeleteTaskTarget(task)}
              onToggleComplete={handleToggleTaskComplete}
            />
          )}

          {activePage === 'planner' && (
            <AIPlannerPage
              tasks={tasks}
              events={events}
              settings={settings}
              savedPlan={savedPlan}
              onSavePlan={setSavedPlan}
              onProposeCalendarEvents={handleProposeCalendarChange}
            />
          )}

          {activePage === 'calendar' && (
            <CalendarPage
              events={events}
              onOpenNewEvent={(dateISO) =>
                setEventModalState({
                  open: true,
                  event: null,
                  defaultDate: dateISO || todayISO,
                })
              }
              onOpenEditEvent={(evt) =>
                setEventModalState({
                  open: true,
                  event: evt,
                  defaultDate: evt.date,
                })
              }
              onProposeDeleteEvent={(evt) =>
                setCalendarProposal({
                  action: 'delete',
                  sourceLabel: 'Calendar Event Details',
                  event: evt,
                })
              }
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsPage tasks={tasks} events={events} />
          )}

          {activePage === 'settings' && (
            <SettingsPage
              settings={settings}
              tasks={tasks}
              events={events}
              onSaveSettings={handleSaveSettings}
              onRequestResetDemo={() => setResetConfirmOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <TaskModal
        open={taskModalState.open}
        task={taskModalState.task}
        onClose={() => setTaskModalState({ open: false, task: null })}
        onSave={handleSaveTask}
      />

      <EventModal
        open={eventModalState.open}
        event={eventModalState.event}
        defaultDate={eventModalState.defaultDate}
        onClose={() =>
          setEventModalState({ open: false, event: null, defaultDate: todayISO })
        }
        onPropose={handleProposeCalendarChange}
      />

      <CalendarConfirmationModal
        proposal={calendarProposal}
        onApprove={handleApproveCalendarProposal}
        onReject={handleRejectCalendarProposal}
      />

      <ConfirmModal
        open={Boolean(deleteTaskTarget)}
        title="Delete Task?"
        message={
          deleteTaskTarget
            ? `Are you sure you want to permanently delete "${deleteTaskTarget.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Task"
        variant="danger"
        onConfirm={handleConfirmDeleteTask}
        onCancel={() => setDeleteTaskTarget(null)}
      />

      <ConfirmModal
        open={resetConfirmOpen}
        title="Reset Demo Data?"
        message="This will restore the default SmartTask AI sample tasks, demo calendar events, and Midnight Bloom settings in LocalStorage. Any custom tasks or events you created will be replaced."
        confirmLabel="Restore Defaults"
        variant="danger"
        onConfirm={handleConfirmResetDemo}
        onCancel={() => setResetConfirmOpen(false)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
