import React from "react";
import { STUDIO_INFO } from "@/lib/scheduleUtils";
import { Heart, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="max-w-5xl mx-auto px-4 py-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {STUDIO_INFO.name} — {STUDIO_INFO.address}
        </p>
        <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
          Medico di famiglia <Heart className="w-3 h-3 text-destructive" /> al servizio dei pazienti
        </p>
        <p className="text-xs text-muted-foreground mt-3 flex items-center justify-center gap-1 opacity-60">
          <Code2 className="w-3 h-3" />
          Sviluppato da <span className="font-medium">Pietro Lo Greco JR</span>
        </p>
        <p className="text-xs text-muted-foreground mt-2 opacity-50">
          <a
            href="https://base44.pxf.io/c/7214943/2049275/25619?trafcat=base"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            Crea il tuo sito con Base44
          </a>
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs text-muted-foreground opacity-60">
          <a href="/guide-sanitarie" className="hover:text-primary hover:opacity-100 transition-colors">Guide Sanitarie</a>
          <a href="/chi-siamo" className="hover:text-primary hover:opacity-100 transition-colors">Chi siamo</a>
          <a href="/contatti" className="hover:text-primary hover:opacity-100 transition-colors">Contatti</a>
          <a href="/privacy-policy" className="hover:text-primary hover:opacity-100 transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}