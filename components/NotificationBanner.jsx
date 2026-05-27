import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { format, addDays } from "date-fns";
import { it } from "date-fns/locale";
import { AlertCircle, X, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NotificationBanner() {
  const [notifications, setNotifications] = useState([]);
  const [dismissed, setDismissed] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const user = await base44.auth.me();
        if (!user?.email) {
          setLoading(false);
          return;
        }

        // Get appointments for next 7 days
        const today = format(new Date(), "yyyy-MM-dd");
        const weekFromNow = format(addDays(new Date(), 7), "yyyy-MM-dd");

        const appointments = await base44.entities.Appointment.filter({
          created_by: user.email,
          status: "confermato"
        });

        // Filter appointments in range and group by type
        const relevant = appointments.filter(apt => {
          const aptDate = apt.date.split("T")[0];
          return aptDate >= today && aptDate <= weekFromNow;
        });

        setNotifications(relevant);
      } catch (error) {
        console.error("Error loading notifications:", error);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, []);

  if (loading || notifications.length === 0 || notifications.every(n => dismissed.has(n.id))) {
    return null;
  }

  const active = notifications.filter(n => !dismissed.has(n.id));

  return (
    <div className="space-y-2 mb-6">
      {active.map((notification) => {
        const aptDate = new Date(notification.date + "T12:00:00");
        const dateLabel = format(aptDate, "EEEE d MMMM", { locale: it });
        const isToday = format(aptDate, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
        const isTomorrow = format(aptDate, "yyyy-MM-dd") === format(addDays(new Date(), 1), "yyyy-MM-dd");

        let urgency = "bg-secondary/50 border-secondary/40";
        let title = dateLabel;

        if (isToday) {
          urgency = "bg-destructive/10 border-destructive/30";
          title = `Oggi alle ${notification.time_slot}`;
        } else if (isTomorrow) {
          urgency = "bg-accent/10 border-accent/30";
          title = `Domani alle ${notification.time_slot}`;
        }

        return (
          <div key={notification.id} className={`${urgency} border rounded-lg p-4 flex items-start justify-between`}>
            <div className="flex gap-3 flex-1">
              <Bell className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Appuntamento {title}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  con {notification.doctor.toLowerCase().includes("eva") ? "Dott.ssa" : "Dott."} {notification.doctor}
                </p>
              </div>
            </div>
            <button
              onClick={() => setDismissed(new Set([...dismissed, notification.id]))}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}