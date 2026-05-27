import React from "react";
import { generateTimeSlots } from "@/lib/scheduleUtils";
import { Clock } from "lucide-react";

export default function TwoColumnSlotPicker({
  date,
  selectedSlot,
  selectedStanza,
  onSelectSlot,
  bookedSlotsStanza1 = [],
  bookedSlotsStanza2 = [],
}) {
  if (!date) return null;

  const dayOfWeek = date.getDay();
  const dateStr = date.toISOString().slice(0, 10);
  const slots = generateTimeSlots(dayOfWeek, 15, dateStr);

  if (slots.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        Nessun orario disponibile per questa data.
      </p>
    );
  }

  const renderSlot = (slot, stanza, bookedSlots) => {
    const isBooked = bookedSlots.includes(slot);
    const isSelected = selectedSlot === slot && selectedStanza === stanza;

    return (
      <button
        key={slot}
        onClick={() => !isBooked && onSelectSlot(slot, stanza)}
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
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-muted-foreground">Orari disponibili</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Colonna 1 */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Colonna 1</p>
          <div className="grid grid-cols-2 gap-1.5">
            {slots.map((slot) => renderSlot(slot, "Eva Lo Greco", bookedSlotsStanza1))}
          </div>
        </div>

        {/* Colonna 2 */}
        <div>
          <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wide">Colonna 2</p>
          <div className="grid grid-cols-2 gap-1.5">
            {slots.map((slot) => renderSlot(slot, "Eva Lo Greco (Stanza 2)", bookedSlotsStanza2))}
          </div>
        </div>
      </div>
    </div>
  );
}