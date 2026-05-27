import React from "react";
import { Button } from "@/components/ui/button";
import { isDayOpen } from "@/lib/scheduleUtils";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { it } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DatePicker({ selectedDate, onSelectDate, blockedDates = [] }) {
  const [weekOffset, setWeekOffset] = React.useState(0);
  const today = startOfDay(new Date());

  // Generate 7 days starting from current week offset
  const days = Array.from({ length: 7 }, (_, i) => {
    return addDays(today, weekOffset * 7 + i);
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setWeekOffset(Math.max(0, weekOffset - 1))}
          disabled={weekOffset === 0}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm font-medium text-muted-foreground">
          Seleziona una data
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setWeekOffset(Math.min(3, weekOffset + 1))}
          disabled={weekOffset >= 3}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day) => {
          const dayOfWeek = day.getDay();
          const isOpen = isDayOpen(dayOfWeek);
          const isPast = isBefore(day, today);
          const isSelected = selectedDate && format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
          const isToday = format(day, "yyyy-MM-dd") === format(today, "yyyy-MM-dd");
          const isBlocked = blockedDates.includes(format(day, "yyyy-MM-dd"));
          const disabled = !isOpen || isPast || isBlocked;

          return (
            <button
              key={day.toISOString()}
              onClick={() => !disabled && onSelectDate(day)}
              disabled={disabled}
              className={`flex flex-col items-center py-2 px-1 rounded-lg text-center transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-md"
                  : isBlocked
                  ? "opacity-40 cursor-not-allowed bg-destructive/10 text-destructive line-through"
                  : disabled
                  ? "opacity-30 cursor-not-allowed"
                  : "hover:bg-primary/10 cursor-pointer border border-transparent hover:border-primary/20"
              } ${isToday && !isSelected && !isBlocked ? "border border-primary/40" : ""}`}
            >
              <span className="text-xs uppercase">
                {format(day, "EEE", { locale: it })}
              </span>
              <span className="text-lg font-bold mt-0.5">
                {format(day, "d")}
              </span>
              <span className="text-xs">
                {format(day, "MMM", { locale: it })}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}