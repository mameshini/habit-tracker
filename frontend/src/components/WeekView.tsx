"use client";

interface WeekViewProps {
  dates: string[];
  today: string;
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function WeekView({ dates, today }: WeekViewProps) {
  return (
    <div className="grid grid-cols-7 gap-1 mb-1">
      {dates.map((date) => {
        const d = new Date(date + "T00:00:00");
        const dayName = DAY_NAMES[d.getDay()];
        const dayNum = d.getDate();
        const isToday = date === today;

        return (
          <div
            key={date}
            className={`flex flex-col items-center py-1 text-xs rounded-md ${
              isToday ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-gray-500"
            }`}
          >
            <span>{dayName}</span>
            <span className="text-sm">{dayNum}</span>
          </div>
        );
      })}
    </div>
  );
}
