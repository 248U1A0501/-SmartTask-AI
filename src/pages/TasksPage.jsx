import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Check,
  Pencil,
  Trash2,
  Clock,
  Calendar as CalendarIcon,
  ArrowUpDown,
  Filter,
  CheckCircle2,
  Inbox,
} from 'lucide-react';
import { CATEGORIES, PRIORITIES, formatDateISO } from '../data/initialData';
import {
  formatDuration,
  formatReadableDate,
  isTaskOverdue,
} from '../utils/timeUtils';
import { CategoryBadge, PriorityBadge } from '../components/Badges';

const PRIORITY_RANK = { High: 1, Medium: 2, Low: 3 };

export default function TasksPage({
  tasks,
  globalSearch,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDateAsc');

  const todayISO = formatDateISO(new Date());
  const effectiveSearch = (localSearch || globalSearch || '').trim().toLowerCase();

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (effectiveSearch) {
          const matchTitle = task.title.toLowerCase().includes(effectiveSearch);
          const matchDesc = (task.description || '')
            .toLowerCase()
            .includes(effectiveSearch);
          const matchCat = task.category.toLowerCase().includes(effectiveSearch);
          if (!matchTitle && !matchDesc && !matchCat) return false;
        }
        if (priorityFilter !== 'All' && task.priority !== priorityFilter) {
          return false;
        }
        if (categoryFilter !== 'All' && task.category !== categoryFilter) {
          return false;
        }
        if (statusFilter === 'Completed' && !task.completed) return false;
        if (statusFilter === 'Pending' && task.completed) return false;
        if (statusFilter === 'Overdue' && !isTaskOverdue(task, todayISO))
          return false;
        return true;
      })
      .sort((a, b) => {
        // Always keep completed tasks below active unless sorting explicitly
        if (sortBy === 'dueDateAsc') {
          return (a.dueDate || '9999-12-31').localeCompare(
            b.dueDate || '9999-12-31'
          );
        }
        if (sortBy === 'dueDateDesc') {
          return (b.dueDate || '0000-01-01').localeCompare(
            a.dueDate || '0000-01-01'
          );
        }
        if (sortBy === 'priority') {
          return (PRIORITY_RANK[a.priority] || 9) - (PRIORITY_RANK[b.priority] || 9);
        }
        return 0;
      });
  }, [
    tasks,
    effectiveSearch,
    priorityFilter,
    categoryFilter,
    statusFilter,
    sortBy,
    todayISO,
  ]);

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const clearFilters = () => {
    setLocalSearch('');
    setPriorityFilter('All');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21152E]">
            My Tasks
          </h1>
          <p className="text-sm text-[#6B5A80] mt-1">
            {activeCount} active &bull; {completedCount} completed &bull; Color-coded by Midnight Bloom priority
          </p>
        </div>

        <button
          type="button"
          onClick={onAddTask}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] shadow-[0_8px_20px_rgba(197,243,107,0.28)] transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add New Task
        </button>
      </div>

      {/* Priority Legend & Quick Status Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[#E9E2F0] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Pending', 'Overdue', 'Completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                statusFilter === tab
                  ? 'bg-[#21152E] text-white'
                  : 'bg-[#F8F6FA] text-[#59496B] hover:bg-[#E9E2F0]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#59496B]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBFA3]" /> High
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F4C95D]" /> Medium
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E9E2F0] border border-[#C6B6D8]" />{' '}
            Low
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#66D9C1]" /> Completed
          </span>
        </div>
      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="rounded-3xl bg-white border border-[#E9E2F0] p-4 shadow-[0_4px_20px_rgba(33,21,46,0.03)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#7D6C91] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter tasks by keyword..."
            className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
          />
        </div>

        <div className="relative flex items-center">
          <Filter className="w-4 h-4 text-[#7D6C91] absolute left-3.5 pointer-events-none" />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
            className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex items-center">
          <Filter className="w-4 h-4 text-[#7D6C91] absolute left-3.5 pointer-events-none" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex items-center">
          <ArrowUpDown className="w-4 h-4 text-[#7D6C91] absolute left-3.5 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort tasks"
            className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] pl-10 pr-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
          >
            <option value="dueDateAsc">Sort: Due Date (Earliest)</option>
            <option value="dueDateDesc">Sort: Due Date (Latest)</option>
            <option value="priority">Sort: Highest Priority</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-[#D3C4E3] p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#E9E2F0] text-[#21152E] flex items-center justify-center mx-auto mb-3">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#21152E]">No tasks match your filters</h3>
          <p className="text-sm text-[#6B5A80] mt-1 max-w-md mx-auto">
            Try clearing your search or filters, or create a brand new task to stay on track.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#21152E] bg-[#F8F6FA] hover:bg-[#E9E2F0] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={onAddTask}
              className="px-4 py-2.5 rounded-xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] transition-colors cursor-pointer"
            >
              + Add Task
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {filteredTasks.map((task) => {
            const overdue = isTaskOverdue(task, todayISO);
            const leftBarColor = task.completed
              ? '#66D9C1'
              : task.priority === 'High'
              ? '#FFBFA3'
              : task.priority === 'Medium'
              ? '#F4C95D'
              : '#E9E2F0';

            return (
              <div
                key={task.id}
                className={`group rounded-3xl bg-white border border-[#E9E2F0] p-5 shadow-[0_4px_16px_rgba(33,21,46,0.03)] hover:shadow-[0_10px_28px_rgba(33,21,46,0.08)] transition-all relative overflow-hidden ${
                  task.completed ? 'opacity-85 bg-[#FAFDFC]' : ''
                }`}
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-2"
                  style={{ backgroundColor: leftBarColor }}
                />

                <div className="pl-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(task.id)}
                      className={`mt-0.5 w-6 h-6 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                        task.completed
                          ? 'bg-[#66D9C1] border-[#4BC7AE] text-[#0F4F42]'
                          : 'border-[#21152E]/30 hover:border-[#21152E] hover:bg-[#C5F36B]/30'
                      }`}
                      aria-label={
                        task.completed
                          ? `Mark "${task.title}" pending`
                          : `Mark "${task.title}" completed`
                      }
                    >
                      {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-base font-bold ${
                            task.completed
                              ? 'line-through text-[#6B5A80]'
                              : 'text-[#21152E]'
                          }`}
                        >
                          {task.title}
                        </h3>
                        {overdue && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF0E9] text-[#9A3A15] border border-[#FFBFA3]">
                            Overdue
                          </span>
                        )}
                      </div>

                      {task.description && (
                        <p className="text-sm text-[#59496B] mt-1 leading-relaxed">
                          {task.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5 mt-3">
                        <PriorityBadge
                          priority={task.priority}
                          completed={task.completed}
                        />
                        <CategoryBadge category={task.category} />

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#59496B] bg-[#F8F6FA] px-2.5 py-1 rounded-full border border-[#E9E2F0]">
                          <CalendarIcon className="w-3.5 h-3.5 text-[#7D6C91]" />
                          {formatReadableDate(task.dueDate)}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#59496B] bg-[#F8F6FA] px-2.5 py-1 rounded-full border border-[#E9E2F0]">
                          <Clock className="w-3.5 h-3.5 text-[#7D6C91]" />
                          {formatDuration(task.estimatedDuration)}
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#39254F] bg-[#E9E2F0]/55 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {task.completed ? 'Completed' : task.status || 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pl-9 md:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(task.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        task.completed
                          ? 'bg-[#E9E2F0] text-[#21152E] hover:bg-[#dcd2e6]'
                          : 'bg-[#E6FAF6] text-[#0F4F42] hover:bg-[#66D9C1]/40'
                      }`}
                    >
                      {task.completed ? 'Reopen' : 'Complete'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditTask(task)}
                      className="p-2 rounded-xl bg-[#F8F6FA] text-[#21152E] hover:bg-[#E9E2F0] transition-colors cursor-pointer"
                      aria-label={`Edit "${task.title}"`}
                      title="Edit task"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteTask(task)}
                      className="p-2 rounded-xl bg-[#FFF0E9] text-[#9A3A15] hover:bg-[#FFBFA3] transition-colors cursor-pointer"
                      aria-label={`Delete "${task.title}"`}
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
