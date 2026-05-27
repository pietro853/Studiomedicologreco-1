import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { X, Megaphone, Pin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { it } from "date-fns/locale";

const SESSION_KEY = "announcementModalShown";

export default function AnnouncementModal() {
  const [open, setOpen] = useState(false);

  const { data: announcements = [] } = useQuery({
    queryKey: ["announcements"],
    queryFn: () => base44.entities.Announcement.filter({ is_active: true }, "-created_date"),
  });

  useEffect(() => {
    if (announcements.length === 0) return;
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);
    if (alreadyShown) return;

    const splashDone = sessionStorage.getItem("splashDone");
    if (splashDone) {
      setOpen(true);
    } else {
      const handler = () => setOpen(true);
      window.addEventListener("splashDone", handler);
      return () => window.removeEventListener("splashDone", handler);
    }
  }, [announcements]);

  const handleClose = () => {
    sessionStorage.setItem(SESSION_KEY, "true");
    setOpen(false);
  };

  if (!open || announcements.length === 0) return null;

  const pinned = announcements.filter((a) => a.is_pinned);
  const others = announcements.filter((a) => !a.is_pinned);
  const sorted = [...pinned, ...others];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md border border-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-primary/10 border-b border-primary/20">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-primary" />
            <span className="font-heading font-bold text-foreground">Comunicazioni dello Studio</span>
          </div>
          <button
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground transition-colors rounded-full p-1 hover:bg-muted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Announcements list */}
        <div className="max-h-80 overflow-y-auto divide-y divide-border">
          {sorted.map((ann) => (
            <div
              key={ann.id}
              className={`px-5 py-4 ${ann.is_pinned ? "bg-primary/5" : ""}`}
            >
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                {ann.is_pinned && (
                  <Badge className="bg-primary/10 text-primary border-primary/20 gap-1 text-xs">
                    <Pin className="w-3 h-3" /> In evidenza
                  </Badge>
                )}
                <p className="font-semibold text-foreground text-sm">{ann.title}</p>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{ann.content}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {format(new Date(ann.created_date), "d MMMM yyyy", { locale: it })}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-3">
          <Link
            to="/bacheca"
            onClick={handleClose}
            className="text-sm text-primary hover:underline font-medium"
          >
            Vedi bacheca completa →
          </Link>
          <Button size="sm" onClick={handleClose}>Chiudi</Button>
        </div>
      </div>
    </div>
  );
}