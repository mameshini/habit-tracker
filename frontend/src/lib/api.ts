import { Habit, HabitCompletion, HabitCreate, HabitUpdate, CompletionCreate } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function getHabits(): Promise<Habit[]> {
  return request<Habit[]>("/api/habits");
}

export async function createHabit(data: HabitCreate): Promise<Habit> {
  return request<Habit>("/api/habits", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateHabit(id: number, data: HabitUpdate): Promise<Habit> {
  return request<Habit>(`/api/habits/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteHabit(id: number): Promise<void> {
  return request<void>(`/api/habits/${id}`, { method: "DELETE" });
}

export async function getCompletions(
  startDate: string,
  endDate: string
): Promise<HabitCompletion[]> {
  return request<HabitCompletion[]>(
    `/api/completions?start_date=${startDate}&end_date=${endDate}`
  );
}

export async function createCompletion(
  data: CompletionCreate
): Promise<HabitCompletion> {
  return request<HabitCompletion>("/api/completions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteCompletion(id: number): Promise<void> {
  return request<void>(`/api/completions/${id}`, { method: "DELETE" });
}
