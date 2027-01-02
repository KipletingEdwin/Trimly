

import { formatDay, getNextDays } from "../../lib/dates";

export const DatePicker = ({ selectedDay, onSelect }) => {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {getNextDays(6).map((date) => {
        const day = formatDay(date);

        return (
          <button
            type="button"
            onClick={() => onSelect(day)}
            className={`cursor-pointer rounded-2xl py-3 font-bold ${day === selectedDay ? "bg-brass text-ink" : "bg-surface"}`}
          >
            {day}
          </button>
        );
      })}
    </div>
  );
};
