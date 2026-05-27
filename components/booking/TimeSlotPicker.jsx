import React from "react";
import { generateTimeSlots } from "@/lib/scheduleUtils";
import { format } from "date-fns";
import { Clock } from "lucide-react";

export default function TimeSlotPicker({ date, selectedSlot, onSelectSlot, bookedSlots = [], slotMinutes = 15 }) {
  if (!date) return null;

  const dayOfWeek = date.getDay();
  const dateStr = format(date, "yyyy-MM-dd");
  const slots = generateTimeSlots(dayOfWeek, slotMinutes, dateStr);

  if (slots.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        Nessun orario disponibile per questa data.
      </p>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-muted-foreground">
          Orari disponibili
        </span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map((slot) => {
          const isBooked = bookedSlots.includes(slot);
          const isSelected = selectedSlot === slot;

          return (
            <button
              key={slot}
              onClick={() => !isBooked && onSelectSlot(slot)}
              disabled={isBooked}
              className={`py-3 px-2 rounded-lg text-sm font-medium transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-md"
                  : isBooked
                  ? "bg-muted text-muted-foreground line-through opacity-40 cursor-not-allowed"
                  : "bg-card border border-border hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>
    </div>
  );
}