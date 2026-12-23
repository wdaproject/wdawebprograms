'use client';

import { useMemo, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useLocalState } from '@/lib/utils/useLocalState';

const DEFAULT_ITEMS: TodoItem[] = [];

type Priority = 'low' | 'medium' | 'high';
type FilterMode = 'all' | 'active' | 'completed';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
}

const PRIORITY_STYLES: Record<Priority, { label: string; bg: string; text: string }> = {
  high: { label: 'High', bg: 'var(--negative-soft)', text: 'var(--negative)' },
  medium: { label: 'Medium', bg: 'var(--demo-bg)', text: 'var(--demo-text)' },
  low: { label: 'Low', bg: 'var(--wda-green-soft)', text: 'var(--wda-green-text)' },
};

export default function TodoList() {
  const [storedItems, setItems] = useLocalState('wda-prog-todo-list', DEFAULT_ITEMS);
  const items: TodoItem[] = Array.isArray(storedItems) ? storedItems : DEFAULT_ITEMS;
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<FilterMode>('all');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const newItem: TodoItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setItems((prev: TodoItem[]) => [newItem, ...(Array.isArray(prev) ? prev : [])]);
    setInput('');
  };

  const toggleItem = (id: string) => {
    setItems((prev: TodoItem[]) =>
      (Array.isArray(prev) ? prev : []).map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev: TodoItem[]) => (Array.isArray(prev) ? prev : []).filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setItems((prev: TodoItem[]) => (Array.isArray(prev) ? prev : []).filter((item) => !item.completed));
  };

  const visibleItems = useMemo(() => {
    if (filter === 'active') return items.filter((i) => !i.completed);
    if (filter === 'completed') return items.filter((i) => i.completed);
    return items;
  }, [items, filter]);

  const activeCount = items.filter((i) => !i.completed).length;
  const completedCount = items.length - activeCount;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <form onSubmit={handleAdd} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task description"
          className="wda-input flex-1"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Task priority"
          className="wda-input sm:w-32"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button type="submit" className="wda-btn-primary shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </button>
      </form>

      {/* Filter Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-1.5">
          {(['all', 'active', 'completed'] as FilterMode[]).map((mode) => {
            const active = filter === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold capitalize"
                style={{
                  backgroundColor: active ? 'var(--wda-blue-soft)' : 'transparent',
                  color: active ? 'var(--wda-blue-text)' : 'var(--ink-muted)',
                }}
              >
                {mode}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <span className="tabular-nums">
            <strong>{activeCount}</strong> remaining
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={clearCompleted}
              className="cursor-pointer font-semibold hover:underline"
              style={{ color: 'var(--negative)' }}
            >
              Clear completed ({completedCount})
            </button>
          )}
        </div>
      </div>

      {/* Task List */}
      {visibleItems.length === 0 ? (
        <div
          className="rounded-lg border border-dashed p-10 text-center text-sm"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
        >
          {items.length === 0
            ? 'Your list is empty. Add your first task above — it saves automatically in this browser.'
            : `No ${filter} tasks right now.`}
        </div>
      ) : (
        <ul className="space-y-2">
          {visibleItems.map((item) => {
            const pStyle = PRIORITY_STYLES[item.priority];
            return (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-lg border p-3.5"
                style={{
                  backgroundColor: item.completed ? 'var(--bg-subtle)' : 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-label={item.completed ? `Mark "${item.text}" active` : `Mark "${item.text}" completed`}
                  aria-pressed={item.completed}
                  className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border"
                  style={{
                    backgroundColor: item.completed ? 'var(--wda-green)' : 'var(--surface)',
                    borderColor: item.completed ? 'var(--wda-green)' : 'var(--border-strong)',
                    color: '#ffffff',
                  }}
                >
                  {item.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>

                <span
                  className={`flex-1 break-words text-sm ${item.completed ? 'line-through' : 'font-medium'}`}
                  style={{ color: item.completed ? 'var(--ink-muted)' : 'var(--ink)' }}
                >
                  {item.text}
                </span>

                <span
                  className="shrink-0 rounded px-2 py-0.5 text-[10.5px] font-semibold uppercase"
                  style={{ backgroundColor: pStyle.bg, color: pStyle.text }}
                >
                  {pStyle.label}
                </span>

                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  aria-label={`Delete "${item.text}"`}
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded border hover:bg-[var(--negative-soft)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
