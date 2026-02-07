"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHabits, getCompletions } from "@/lib/api";
import { Habit, HabitCompletion } from "@/lib/types";
import { AddHabitForm } from "./AddHabitForm";
import { WeekView } from "./WeekView";
import { HabitCard } from "./HabitCard";

function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getWeekDates(offset: number): string[] {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dayOfWeek + offset * 7);

  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(sunday);
    d.setDate(sunday.getDate() + i);
    dates.push(toLocalDateString(d));
  }
  return dates;
}

function getToday(): string {
  return toLocalDateString(new Date());
}

function formatWeekLabel(dates: string[]): string {
  const start = new Date(dates[0] + "T00:00:00");
  const end = new Date(dates[6] + "T00:00:00");
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  return `${start.toLocaleDateString("en-US", opts)} – ${end.toLocaleDateString("en-US", opts)}`;
}

export function HabitList() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);

  const dates = getWeekDates(weekOffset);
  const today = getToday();
  const isCurrentWeek = weekOffset === 0;

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [habitsData, completionsData] = await Promise.all([
        getHabits(),
        getCompletions(dates[0], dates[6]),
      ]);
      setHabits(habitsData);
      setCompletions(completionsData);
      setError(null);
    } catch {
      setError("Failed to load data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [dates[0], dates[6]]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  function handleAddHabit(habit: Habit) {
    setHabits((prev) => [...prev, habit]);
  }

  function handleUpdateHabit(updated: Habit) {
    setHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
  }

  function handleDeleteHabit(habitId: number) {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setCompletions((prev) => prev.filter((c) => c.habit_id !== habitId));
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setWeekOffset((o) => o - 1)}
          className="p-1.5 rounded-md hover:bg-gray-200 text-gray-600 transition-colors"
          aria-label="Previous week"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            {formatWeekLabel(dates)}
          </span>
          {!isCurrentWeek && (
            <button
              onClick={() => setWeekOffset(0)}
              className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors"
            >
              Today
            </button>
          )}
        </div>
        <button
          onClick={() => setWeekOffset((o) => o + 1)}
          className="p-1.5 rounded-md hover:bg-gray-200 text-gray-600 transition-colors"
          aria-label="Next week"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <WeekView dates={dates} today={today} />

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 p-4 animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-32 mb-3" />
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 7 }).map((_, j) => (
                  <div key={j} className="h-9 bg-gray-50 rounded-md" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : habits.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg mb-1">No habits yet</p>
          <p className="text-sm">Add your first habit to start tracking</p>
        </div>
      ) : (
        habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            dates={dates}
            completions={completions}
            onCompletionChange={setCompletions}
            onUpdate={handleUpdateHabit}
            onDelete={handleDeleteHabit}
          />
        ))
      )}
      <AddHabitForm onAdd={handleAddHabit} />
    </div>
  );
}
