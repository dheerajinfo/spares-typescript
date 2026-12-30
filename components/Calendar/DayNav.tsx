import { useState } from "react";
import { cn } from "@/utils/cn";

export interface SelectedDate {
  year: number;
  month: number;
  day: number;
}

interface DayNavProps {
  className?: string;
  year: number;
  month: number;
  multiple?: boolean;
  rangeSelect?: boolean;
  selectedDates: SelectedDate[];
  onSelect: (dates: SelectedDate[], complete: boolean) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDateKey(date: SelectedDate): string {
  return `${date.year}-${date.month}-${date.day}`;
}

function getInclusiveDates(
  start: SelectedDate,
  end: SelectedDate,
): SelectedDate[] {
  const startTime = Date.UTC(start.year, start.month, start.day);
  const endTime = Date.UTC(end.year, end.month, end.day);

  const first = Math.min(startTime, endTime);
  const last = Math.max(startTime, endTime);

  const dates: SelectedDate[] = [];

  for (let time = first; time <= last; time += 86_400_000) {
    const date = new Date(time);

    dates.push({
      year: date.getUTCFullYear(),
      month: date.getUTCMonth(),
      day: date.getUTCDate(),
    });
  }

  return dates;
}

function DayNav({
  className = "",
  year,
  month,
  multiple = false,
  rangeSelect = false,
  selectedDates,
  onSelect,
}: DayNavProps) {
  const [rangeStart, setRangeStart] = useState<SelectedDate | null>(null);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const selectedKeys = new Set(selectedDates.map(getDateKey));

  const handleDayClick = (day: number) => {
    const clickedDate: SelectedDate = {
      year,
      month,
      day,
    };

    if (rangeSelect) {
      if (!rangeStart) {
        setRangeStart(clickedDate);
        onSelect([clickedDate], false);
        return;
      }

      const dates = getInclusiveDates(rangeStart, clickedDate);

      setRangeStart(null);
      onSelect(dates, true);
      return;
    }

    if (multiple) {
      const key = getDateKey(clickedDate);

      const updatedDates = selectedKeys.has(key)
        ? selectedDates.filter((date) => getDateKey(date) !== key)
        : [...selectedDates, clickedDate];

      onSelect(updatedDates, true);
      return;
    }

    onSelect([clickedDate], true);
  };

  return (
    <div className={cn("w-full rounded-b text-xs", className)}>
      {/* Weekdays */}
      <div className="grid grid-cols-7 p-4 text-center font-medium border-b border-neutral-100">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday}>{weekday}</div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 p-4 gap-1">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />;
          }

          const date: SelectedDate = {
            year,
            month,
            day,
          };

          const isSelected = selectedKeys.has(getDateKey(date));

          return (
            <button
              key={day}
              type="button"
              onClick={() => handleDayClick(day)}
              aria-pressed={isSelected}
              aria-label={`${year}-${month + 1}-${day}`}
              className={cn(
                "w-8 h-8 rounded-tiny text-center transition-all duration-200 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0",
                isSelected
                  ? "bg-neutral-100 text-black font-semibold"
                  : "hover:bg-neutral-000",
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DayNav;
