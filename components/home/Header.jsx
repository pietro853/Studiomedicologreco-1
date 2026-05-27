import React from "react";
import { STUDIO_INFO } from "@/lib/scheduleUtils";
import { MapPin, Mail, Stethoscope, Phone } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <Stethoscope className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-heading text-lg sm:text-xl font-bold text-foreground leading-tight">
              {STUDIO_INFO.name}
            </h1>
            <p className="text-xs text-muted-foreground">{STUDIO_INFO.subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{STUDIO_INFO.address}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
            <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-primary transition-colors">
              {STUDIO_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}