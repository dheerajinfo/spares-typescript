import { useState } from "react";
import { cn } from "@/utils/cn";
import MonthNav from "./MonthNav";
import DayNav, { type SelectedDate } from "./DayNav";

interface BaseCalendarProps {
  className?: string;
  selectedDates?: SelectedDate[];
}

interface SingleCalendarProps extends BaseCalendarProps {
  multiple?: false;
  rangeSelect?: false;
  onSelect?: (date: SelectedDate) => void;
}

interface MultiCalendarProps extends BaseCalendarProps {
  multiple: true;
  rangeSelect?: false;
  onSelect?: (dates: SelectedDate[]) => void;
}

interface RangeCalendarProps extends BaseCalendarProps {
  multiple?: false;
  rangeSelect: true;
  onSelect?: (dates: SelectedDate[], complete: boolean) => void;
}

export type CalendarProps =
  | SingleCalendarProps
  | MultiCalendarProps
  | RangeCalendarProps;

function Calendar(props: CalendarProps) {
  const initialDate = props.selectedDates?.[0] ?? {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    day: new Date().getDate(),
  };

  const [month, setMonth] = useState(initialDate.month);
  const [year, setYear] = useState(initialDate.year);

  const [internalDates, setInternalDates] = useState<SelectedDate[]>(
    () => props.selectedDates ?? [],
  );

  const selectedDates = props.selectedDates ?? internalDates;

  const updateDates = (dates: SelectedDate[]) => {
    if (props.selectedDates === undefined) {
      setInternalDates(dates);
    }
  };

  const handleDaySelect = (dates: SelectedDate[], complete: boolean) => {
    updateDates(dates);

    if (props.rangeSelect) {
      props.onSelect?.(dates, complete);
      return;
    }

    if (props.multiple) {
      props.onSelect?.(dates);
      return;
    }

    if (dates[0]) {
      props.onSelect?.(dates[0]);
    }
  };

  return (
    <div
      className={cn(
        "max-w-[288px] rounded bg-white shadow-lg",
        props.className,
      )}
    >
      <MonthNav
        month={month}
        year={year}
        onMonthChange={setMonth}
        onYearChange={setYear}
      />

      <DayNav
        month={month}
        year={year}
        multiple={props.multiple === true}
        rangeSelect={props.rangeSelect === true}
        selectedDates={selectedDates}
        onSelect={handleDaySelect}
      />
    </div>
  );
}

export default Calendar;
