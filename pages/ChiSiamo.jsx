import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Stethoscope, Heart, Shield } from "lucide-react";

export default function ChiSiamo() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-5">
          <Link to="/" className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2 text-base font-medium">
            <ArrowLeft className="w-5 h-5" />
            Torna alla Home
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Titolo */}
        <div className="flex items-center gap-3 mb-6">
          <Stethoscope className="w-8 h-8 text-primary" />
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Chi Siamo
          </h1>
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10">
          Studio Medico Lo Greco è lo studio di medicina generale della dottoressa <strong className="text-foreground">Eva Lo Greco</strong>, situato a Teano (CE). Offre assistenza medica di base con attenzione, disponibilità e professionalità.
        </p>

        {/* Sezioni */}
        <div className="space-y-10">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
              <Stethoscope className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">La dottoressa Eva Lo Greco</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Medico di medicina generale, la dottoressa Eva Lo Greco si dedica quotidianamente alla salute dei propri pazienti. Il suo obiettivo è offrire un servizio medico di qualità, accessibile e vicino alle esigenze di ogni persona, in particolare delle persone anziane e delle famiglie.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">L'approccio al paziente</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                La medicina di famiglia è il primo punto di riferimento per la salute. La dottoressa ascolta ogni paziente con rispetto e attenzione, dedicando il tempo necessario a ogni visita.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">Il sito web</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Questo sito è stato sviluppato per semplificare la gestione degli appuntamenti e delle prescrizioni mediche. È uno strumento digitale pensato per i nostri pazienti, con particolare attenzione all'accessibilità per le persone anziane.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed mt-2">
                Lo sviluppo e la manutenzione del sito sono curati da <strong className="text-foreground">Pietro Lo Greco</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Footer links */}
        <div className="mt-14 pt-6 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link to="/guide-sanitarie" className="hover:text-primary transition-colors">Guide Sanitarie</Link>
          <Link to="/contatti" className="hover:text-primary transition-colors">Contatti</Link>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}