import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { SCHEDULE, DATE_OVERRIDES } from "@/lib/scheduleUtils";
import { format } from "date-fns";

const DAY_NAMES = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];

// Days with a different location than the main studio
const DAY_LOCATION_NOTES = {
  2: "San Marco", // Tuesday
};

const WEEK_SCHEDULE = [
  { day: "Lunedì", dow: 1 },
  { day: "Martedì", dow: 2 },
  { day: "Mercoledì", dow: 3 },
  { day: "Giovedì", dow: 4 },
  { day: "Venerdì", dow: 5 },
  { day: "Sabato", dow: 6, closed: true },
  { day: "Domenica", dow: 0, closed: true },
];

export default function ScheduleTable() {
  const today = new Date();
  const todayDow = today.getDay();
  const todayStr = format(today, "yyyy-MM-dd");
  const todayOverride = DATE_OVERRIDES[todayStr];

  return (
    <Card className="border-border/60 shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-heading">
          <Clock className="w-5 h-5 text-primary" />
          Orari dello Studio
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {WEEK_SCHEDULE.map((item) => {
            const isToday = item.dow === todayDow;
            const schedule = !item.closed ? SCHEDULE[item.dow] : null;
            // If today has an override, show the overridden hours
            const hours = isToday && todayOverride
              ? `${todayOverride.open} - ${todayOverride.close}`
              : item.closed
              ? null
              : schedule
              ? `${schedule.open} - ${schedule.close}`
              : null;

            return (
              <div
                key={item.day}
                className={`flex justify-between items-center px-3 py-2.5 rounded-lg transition-colors ${
                  isToday
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-muted/50"
                } ${item.closed ? "opacity-50" : ""}`}
              >
                <span className={`font-medium text-sm flex items-center gap-2 ${isToday ? "text-primary" : "text-foreground"}`}>
                  {item.day}
                  {isToday && (
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      Oggi
                    </span>
                  )}
                  {isToday && todayOverride && (
                    <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                      Orario speciale
                    </span>
                  )}
                </span>
                <div className="text-right">
                  <span className={`text-sm ${item.closed ? "text-muted-foreground italic" : "text-foreground font-medium"}`}>
                    {item.closed ? "Chiuso" : hours}
                  </span>
                  {!item.closed && DAY_LOCATION_NOTES[item.dow] && (
                    <p className="text-xs text-muted-foreground mt-0.5">📍 {DAY_LOCATION_NOTES[item.dow]}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}