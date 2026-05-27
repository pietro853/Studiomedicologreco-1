import React from "react";
import { Button } from "@/components/ui/button";
import { Stethoscope, FileText, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const isPrescriptions = doctor.id === "prescrizioni";

  const displayName = doctor.id === "eva"
    ? "Dott.ssa Eva Lo Greco"
    : doctor.id === "eva2"
    ? "Dott.ssa Eva Lo Greco (Stanza 2)"
    : doctor.name;

  const linkTo = isPrescriptions ? "/prescrizione" : `/prenota?medico=${doctor.id}`;
  const buttonLabel = isPrescriptions ? "Richiedi Appuntamento" : "Prenota Visita";
  const CardIcon = isPrescriptions ? FileText : Stethoscope;
  const accentColor = isPrescriptions ? "text-accent" : "text-primary";
  const accentBg = isPrescriptions ? "bg-accent/10" : "bg-primary/10";
  const accentBar = isPrescriptions ? "bg-accent" : "bg-primary";
  const btnClass = isPrescriptions
    ? "bg-accent hover:bg-accent/90 text-white"
    : "bg-primary hover:bg-primary/90 text-white";

  return (
    <div className="bg-card rounded-2xl border border-border/60 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group">
      <div className={`h-1 ${accentBar}`} />
      <div className="p-5 flex flex-col flex-1 gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${accentBg} group-hover:scale-105 transition-transform`}>
            <CardIcon className={`w-6 h-6 ${accentColor}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading text-base font-bold text-foreground leading-tight">
              {displayName}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">{doctor.role}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{doctor.description}</p>

        {/* Capacity pill */}
        <div className={`inline-flex items-center gap-1.5 text-xs rounded-lg px-3 py-1.5 w-fit ${accentBg}`}>
          <Clock className={`w-3.5 h-3.5 ${accentColor}`} />
          <span className={`font-medium ${accentColor}`}>
            Max {doctor.maxDaily} {isPrescriptions ? "prescrizioni" : "visite"} / giorno
          </span>
        </div>

        {/* CTA */}
        <Link to={linkTo}>
          <Button className={`w-full text-sm font-semibold gap-2 ${btnClass}`} size="default">
            <CardIcon className="w-4 h-4" />
            {buttonLabel}
            <ArrowRight className="w-4 h-4 ml-auto" />
          </Button>
        </Link>
      </div>
    </div>
  );
}