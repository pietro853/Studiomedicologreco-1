import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Come posso prenotare una visita?",
    a: "Puoi prenotare direttamente da questa pagina cliccando su 'Prenota visita' nella sezione dei servizi. Scegli il giorno e l'orario disponibile, inserisci i tuoi dati e la prenotazione è confermata immediatamente.",
  },
  {
    q: "Come funzionano le prescrizioni online?",
    a: "Le prescrizioni online sono disponibili dal lunedì al venerdì dalle 08:30 alle 12:30. Accedi alla sezione apposita, indica il farmaco richiesto e il numero di telefono. Il medico ti contatterà per comunicarti quando la ricetta è pronta.",
  },
  {
    q: "Posso richiedere una prescrizione urgente?",
    a: "Sì, è possibile segnalare l'urgenza durante la compilazione della richiesta online. Le richieste urgenti vengono gestite con priorità. Per situazioni di emergenza, si raccomanda di contattare direttamente lo studio.",
  },
  {
    q: "Come posso vedere i miei appuntamenti?",
    a: "Accedi alla sezione 'I Tuoi Appuntamenti' dalla Home oppure dal menu. Inserisci il tuo numero di telefono per visualizzare lo storico completo delle tue prenotazioni.",
  },
  {
    q: "Posso cancellare o modificare un appuntamento?",
    a: "Sì, dalla sezione 'Gestisci Appuntamento' puoi visualizzare i tuoi appuntamenti attivi e richiedere la cancellazione. Per modifiche, è necessario cancellare e riprenotare.",
  },
  {
    q: "Qual è la differenza tra 'Stanza 1' e 'Stanza 2'?",
    a: "Quando tutti gli slot della Stanza 1 sono occupati, il sistema apre automaticamente la Stanza 2 per garantire la massima disponibilità.",
  },
  {
    q: "Lo studio è aperto il sabato?",
    a: "No, lo studio è chiuso il sabato e la domenica. Gli orari di apertura sono: lunedì 14:00-17:00, martedì 09:00-11:30, mercoledì 17:00-20:00, giovedì e venerdì 09:00-11:30.",
  },
  {
    q: "Le informazioni nelle Guide Sanitarie sostituiscono il parere medico?",
    a: "No, assolutamente. Le Guide Sanitarie hanno scopo puramente informativo e non sostituiscono in alcun modo la diagnosi, il parere o la terapia del proprio medico. Per qualsiasi dubbio sulla propria salute, è sempre necessario consultare il medico.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(null);

  return (
    <section>
      <h3 className="font-heading text-2xl font-bold text-foreground mb-5">
        Domande Frequenti
      </h3>
      <div className="space-y-2">
        {FAQS.map((faq, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
            <button
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted/40 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-medium text-foreground text-sm sm:text-base leading-snug">
                {faq.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-primary shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/40 pt-3">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}