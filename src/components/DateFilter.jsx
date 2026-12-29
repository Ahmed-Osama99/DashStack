import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { useClickOutside } from "../hooks/useClickOutside";
import { dayKey, plural, startOfDay } from "../lib/shop";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// calendar built from scratch, any number of days can be picked
const DateFilter = ({ selected, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const ref = useRef(null);
  useClickOutside(ref, () => setIsOpen(false));

  const today = startOfDay(new Date());
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leadingBlanks = (month.getDay() + 6) % 7; // weeks start on Monday
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const isCurrentMonth =
    year === today.getFullYear() && monthIndex === today.getMonth();

  const moveMonth = (step) => setMonth(new Date(year, monthIndex + step, 1));

  const toggleDay = (key) =>
    onChange(
      selected.includes(key)
        ? selected.filter((d) => d !== key)
        : [...selected, key],
    );

  return (
    <div
      ref={ref}
      className="sm:relative"
      onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
    >
      <button
        className="btn h-10"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <FontAwesomeIcon icon={faCalendarDays} />
        {selected.length ? plural(selected.length, "day") : "Any day"}
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 z-10 mt-2 w-76 rounded border border-line bg-surface p-4 shadow-lg">
          <div className="mb-3 flex items-center justify-between">
            <button
              className="btn w-9 px-0"
              aria-label="Previous month"
              onClick={() => moveMonth(-1)}
            >
              <FontAwesomeIcon icon={faAngleLeft} />
            </button>
            <p className="font-semibold" aria-live="polite">
              {month.toLocaleDateString("en-GB", {
                month: "long",
                year: "numeric",
              })}
            </p>
            <button
              className="btn w-9 px-0"
              aria-label="Next month"
              disabled={isCurrentMonth}
              onClick={() => moveMonth(1)}
            >
              <FontAwesomeIcon icon={faAngleRight} />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-sm">
            {WEEKDAYS.map((day) => (
              <span key={day} className="pb-1 text-xs text-muted">
                {day}
              </span>
            ))}
            {Array.from({ length: dayCount }, (_, i) => {
              const date = new Date(year, monthIndex, i + 1);
              const key = dayKey(date);
              const isSelected = selected.includes(key);
              return (
                <button
                  key={key}
                  style={
                    i === 0 ? { gridColumnStart: leadingBlanks + 1 } : undefined
                  }
                  aria-pressed={isSelected}
                  aria-label={date.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                  })}
                  disabled={date > today}
                  onClick={() => toggleDay(key)}
                  className={`h-9 rounded tabular-nums disabled:opacity-30 ${
                    isSelected
                      ? "bg-brand font-semibold text-white"
                      : "enabled:hover:bg-sunken"
                  } ${date.getTime() === today.getTime() && !isSelected ? "font-bold underline underline-offset-4" : ""}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <button
            className="btn mt-3 w-full"
            disabled={selected.length === 0}
            onClick={() => onChange([])}
          >
            Clear days
          </button>
        </div>
      )}
    </div>
  );
};

export default DateFilter;
