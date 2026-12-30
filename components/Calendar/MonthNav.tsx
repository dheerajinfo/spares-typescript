import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ScrollArea } from "@/components/ScrollArea";

import LeftCaretIcon from "@/icons/LeftCaretIcon";
import RightCaretIcon from "@/icons/RightCaretIcon";
import UpCaretIcon from "@/icons/UpCaretIcon";
import DownCaretIcon from "@/icons/DownCaretIcon";

interface MonthNavProps {
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  month: number;
  year: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function MonthNav({
  className = "",
  leftIcon,
  rightIcon,
  month,
  year,
  onMonthChange,
  onYearChange,
}: MonthNavProps) {
  const [openMonth, setOpenMonth] = useState(false);
  const [openYear, setOpenYear] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const selectedMonthRef = useRef<HTMLButtonElement>(null);
  const selectedYearRef = useRef<HTMLButtonElement>(null);

  const years = Array.from({ length: 201 }, (_, index) => 1900 + index);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMonth(false);
        setOpenYear(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (openMonth && selectedMonthRef.current) {
      selectedMonthRef.current.scrollIntoView({
        block: "center",
        behavior: "instant",
      });
    }
  }, [openMonth, month]);

  useEffect(() => {
    if (openYear && selectedYearRef.current) {
      selectedYearRef.current.scrollIntoView({
        block: "center",
        behavior: "instant",
      });
    }
  }, [openYear, year]);

  const handlePrevious = () => {
    if (month === 0) {
      onMonthChange(11);
      onYearChange(year - 1);
    } else {
      onMonthChange(month - 1);
    }
  };

  const handleNext = () => {
    if (month === 11) {
      onMonthChange(0);
      onYearChange(year + 1);
    } else {
      onMonthChange(month + 1);
    }
  };

  const toggleMonth = () => {
    setOpenMonth((prev) => !prev);
    setOpenYear(false);
  };

  const toggleYear = () => {
    setOpenYear((prev) => !prev);
    setOpenMonth(false);
  };

  const dropdownIcon = (isOpen: boolean) =>
    isOpen ? <UpCaretIcon size="12px" /> : <DownCaretIcon size="12px" />;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full h-12 px-3 flex items-center justify-between gap-4",
        className,
      )}
    >
      {/* Previous month */}
      <button
        type="button"
        aria-label="Previous month"
        className="w-8 h-8 shrink-0 flex items-center justify-center focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0"
        onClick={handlePrevious}
      >
        {leftIcon ?? <LeftCaretIcon size="16px" />}
      </button>

      <div className="flex items-center gap-3">
        {/* Month dropdown */}
        <div className="relative">
          <button
            type="button"
            aria-expanded={openMonth}
            aria-haspopup="listbox"
            onClick={toggleMonth}
            className="h-8 flex items-center gap-2 cursor-pointer border border-neutral-200 p-2 rounded-md focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0"
          >
            <span className="text-xs">{MONTHS[month]}</span>
            {dropdownIcon(openMonth)}
          </button>

          {openMonth && (
            <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-20 bg-neutral-000 border border-neutral-200 rounded-md shadow-md">
              <ScrollArea
                orientation="vertical"
                scrollbar="hover"
                buttons="hide"
                className="h-40"
                viewportClassName="px-2"
              >
                <div
                  role="listbox"
                  aria-label="Select month"
                  className="flex flex-col"
                >
                  {MONTHS.map((monthName, index) => (
                    <button
                      key={monthName}
                      ref={month === index ? selectedMonthRef : null}
                      type="button"
                      role="option"
                      aria-selected={month === index}
                      onClick={() => {
                        onMonthChange(index);
                        setOpenMonth(false);
                      }}
                      className={cn(
                        "shrink-0 text-xs py-2 px-2 rounded hover:bg-neutral-100 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0",
                        month === index && "bg-neutral-100 font-semibold",
                      )}
                    >
                      {monthName}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>

        {/* Year dropdown */}
        <div className="relative">
          <button
            type="button"
            aria-expanded={openYear}
            aria-haspopup="listbox"
            onClick={toggleYear}
            className="h-8 flex items-center gap-2 cursor-pointer border border-neutral-200 p-2 rounded-md focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0"
          >
            <span className="text-xs">{year}</span>
            {dropdownIcon(openYear)}
          </button>

          {openYear && (
            <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-24 bg-neutral-000 border border-neutral-200 rounded-md shadow-md">
              <ScrollArea
                orientation="vertical"
                scrollbar="hover"
                buttons="hide"
                className="h-40"
                viewportClassName="px-1"
              >
                <div
                  role="listbox"
                  aria-label="Select year"
                  className="flex flex-col"
                >
                  {years.map((yearValue) => (
                    <button
                      key={yearValue}
                      ref={yearValue === year ? selectedYearRef : null}
                      type="button"
                      role="option"
                      aria-selected={year === yearValue}
                      onClick={() => {
                        onYearChange(yearValue);
                        setOpenYear(false);
                      }}
                      className={cn(
                        "shrink-0 text-xs py-2 rounded hover:bg-neutral-100 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0",
                        year === yearValue && "bg-neutral-100 font-semibold",
                      )}
                    >
                      {yearValue}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>
      </div>

      {/* Next month */}
      <button
        type="button"
        aria-label="Next month"
        className="w-8 h-8 shrink-0 flex items-center justify-center focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0"
        onClick={handleNext}
      >
        {rightIcon ?? <RightCaretIcon size="16px" />}
      </button>
    </div>
  );
}

export default MonthNav;
