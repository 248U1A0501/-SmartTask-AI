import React from 'react';
import { PRIORITY_STYLES, CATEGORY_STYLES } from '../data/initialData';

export function PriorityBadge({ priority, completed = false }) {
  const key = completed ? 'Completed' : priority;
  const style = PRIORITY_STYLES[key] || PRIORITY_STYLES.Medium;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-tight border"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        borderColor: style.border,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: style.dot }}
      />
      {completed ? 'Completed' : priority}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const style = CATEGORY_STYLES[category] || CATEGORY_STYLES.Personal;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        borderColor: style.border,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: style.dot }}
      />
      {category}
    </span>
  );
}
