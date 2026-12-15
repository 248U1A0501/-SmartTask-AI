import React, { useEffect, useState } from 'react';
import { X, Plus, Save } from 'lucide-react';
import { CATEGORIES, PRIORITIES, formatDateISO } from '../data/initialData';

const DEFAULT_FORM = {
  title: '',
  description: '',
  category: 'Projects',
  priority: 'Medium',
  dueDate: formatDateISO(new Date()),
  estimatedDuration: 60,
  status: 'Pending',
};

export default function TaskModal({ open, task, onClose, onSave }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      if (task) {
        setForm({
          title: task.title || '',
          description: task.description || '',
          category: task.category || 'Projects',
          priority: task.priority || 'Medium',
          dueDate: task.dueDate || formatDateISO(new Date()),
          estimatedDuration: task.estimatedDuration || 60,
          status: task.completed ? 'Completed' : task.status || 'Pending',
        });
      } else {
        setForm({
          ...DEFAULT_FORM,
          dueDate: formatDateISO(new Date()),
        });
      }
      setError('');
    }
  }, [open, task]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Please enter a task title.');
      return;
    }
    if (!form.dueDate) {
      setError('Please select a due date.');
      return;
    }
    const durationNum = Math.max(15, Number(form.estimatedDuration) || 30);
    const completed = form.status === 'Completed';

    onSave({
      ...(task || {}),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate,
      estimatedDuration: durationNum,
      status: form.status,
      completed,
      completedAt: completed
        ? task?.completedAt || formatDateISO(new Date())
        : undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#21152E]/50 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-lg rounded-3xl bg-white border border-[#E9E2F0] shadow-[0_24px_60px_rgba(33,21,46,0.22)] overflow-hidden">
        <div className="px-6 py-5 bg-[#21152E] text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">
              {task ? 'Edit Task' : 'Create New Task'}
            </h3>
            <p className="text-xs text-[#E9E2F0]/75 mt-0.5">
              {task
                ? 'Update task details, priority, or estimated focus duration.'
                : 'Add a task to your SmartTask AI workspace.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#E9E2F0]/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-[#FFF0E9] border border-[#FFBFA3] px-3.5 py-2.5 text-xs font-medium text-[#7A3316]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
              Task Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Complete React workshop project"
              className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Add key milestones, links, or notes..."
              className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3.5 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Due Date *
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Duration (mins)
              </label>
              <select
                value={form.estimatedDuration}
                onChange={(e) =>
                  setForm({ ...form, estimatedDuration: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              >
                <option value={15}>15 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
                <option value={150}>2.5 hours</option>
                <option value={180}>3 hours</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21152E] mb-1.5">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-xl border border-[#E9E2F0] bg-[#F8F6FA] px-3 py-2.5 text-sm text-[#21152E] focus:outline-none focus:border-[#21152E] focus:bg-white transition-colors"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E9E2F0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#21152E] bg-[#F8F6FA] hover:bg-[#E9E2F0] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#21152E] bg-[#C5F36B] hover:bg-[#B5E853] transition-all cursor-pointer"
            >
              {task ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {task ? 'Save Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
