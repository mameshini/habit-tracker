"use client";

import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { createCompletion, deleteCompletion, deleteHabit, updateHabit } from "@/lib/api";
import { Habit, HabitCompletion } from "@/lib/types";

const COLORS = [
  "#6366f1", "#ec4899", "#f59e0b", "#10b981",
  "#3b82f6", "#8b5cf6", "#ef4444", "#14b8a6",
];

interface HabitCardProps {
  habit: Habit;
  dates: string[];
  completions: HabitCompletion[];
  onCompletionChange: (completions: HabitCompletion[]) => void;
  onUpdate: (habit: Habit) => void;
  onDelete: (habitId: number) => void;
}

export function HabitCard({
  habit,
  dates,
  completions,
  onCompletionChange,
  onUpdate,
  onDelete,
}: HabitCardProps) {
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(habit.name);
  const [editColor, setEditColor] = useState(habit.color);
  const [editFrequency, setEditFrequency] = useState(habit.frequency);
  const [saving, setSaving] = useState(false);

  function getCompletion(date: string) {
    return completions.find(
      (c) => c.habit_id === habit.id && c.completed_date === date
    );
  }

  async function toggleDay(date: string) {
    const existing = getCompletion(date);

    if (existing) {
      const updated = completions.filter((c) => c.id !== existing.id);
      onCompletionChange(updated);
      try {
        await deleteCompletion(existing.id);
      } catch {
        onCompletionChange(completions);
      }
    } else {
      const temp: HabitCompletion = {
        id: -Date.now(),
        habit_id: habit.id,
        completed_date: date,
        created_at: new Date().toISOString(),
      };
      onCompletionChange([...completions, temp]);
      try {
        const real = await createCompletion({
          habit_id: habit.id,
          completed_date: date,
        });
        onCompletionChange([
          ...completions.filter((c) => c.id !== temp.id),
          real,
        ]);
      } catch {
        onCompletionChange(completions);
      }
    }
  }

  async function handleSave() {
    const trimmed = editName.trim();
    if (!trimmed) return;

    setSaving(true);
    try {
      const updated = await updateHabit(habit.id, {
        name: trimmed,
        color: editColor,
        frequency: editFrequency,
      });
      onUpdate(updated);
      setEditing(false);
    } catch (err) {
      console.error("Failed to update habit:", err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this habit? This cannot be undone.")) return;
    try {
      await deleteHabit(habit.id);
      onDelete(habit.id);
    } catch (err) {
      console.error("Failed to delete habit:", err);
    }
  }

  function startEditing() {
    setEditName(habit.name);
    setEditColor(habit.color);
    setEditFrequency(habit.frequency);
    setEditing(true);
  }

  if (editing) {
    return (
      <div className="bg-white rounded-lg border border-indigo-200 px-4 py-3 space-y-3">
        <input
          autoFocus
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") setEditing(false);
          }}
          className="w-full px-3 py-1.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setEditColor(c)}
                className={`w-5 h-5 rounded-full transition-transform ${
                  editColor === c ? "scale-125 ring-2 ring-offset-1 ring-gray-400" : "hover:scale-110"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <select
            value={editFrequency}
            onChange={(e) => setEditFrequency(e.target.value)}
            className="text-sm border border-gray-200 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={saving || !editName.trim()}
            className="px-3 py-1 bg-indigo-500 text-white text-sm rounded-md hover:bg-indigo-600 disabled:opacity-50 transition-colors"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            onClick={() => setEditing(false)}
            className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="ml-auto px-3 py-1 text-sm text-red-400 hover:text-red-600 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-lg border border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: habit.color }}
          />
          <span className="text-sm font-medium">{habit.name}</span>
          <span className="text-xs text-gray-400 capitalize">{habit.frequency}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
          <button
            onClick={startEditing}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={handleDelete}
            className="text-gray-400 hover:text-red-500 p-1"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dates.map((date) => {
          const completed = !!getCompletion(date);
          return (
            <button
              key={date}
              onClick={() => toggleDay(date)}
              className={`h-9 rounded-md flex items-center justify-center transition-all ${
                completed
                  ? "text-white scale-95"
                  : "bg-gray-50 hover:bg-gray-100 text-transparent"
              }`}
              style={completed ? { backgroundColor: habit.color } : undefined}
            >
              <Check size={16} strokeWidth={completed ? 3 : 1.5} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
