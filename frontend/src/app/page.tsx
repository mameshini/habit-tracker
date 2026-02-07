import { HabitList } from "@/components/HabitList";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Habit Tracker</h1>
        <HabitList />
      </div>
    </main>
  );
}
