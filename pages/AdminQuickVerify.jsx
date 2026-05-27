import React, { useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format, addDays, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import { Link } from "react-router-dom";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, Loader2, User, AlertCircle, X, Printer } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";

const SECTIONS = [
  { key: "stanza1", label: "Stanza 1 — Eva Lo Greco", doctorValue: "Eva Lo Greco", color: "border-primary/40 bg-primary/5" },
  { key: "stanza2", label: "Stanza 2 — Eva Lo Greco", doctorValue: "Eva Lo Greco (Stanza 2)", color: "border-accent/40 bg-accent/5" },
  { key: "prescrizioni", label: "Prescrizioni in presenza", doctorValue: "Prescrizioni in presenza", color: "border-chart-4/40 bg-chart-4/5" },
];

export default function AdminQuickVerify() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);
  const printRef = useRef(null);

  const { data: appointments = [], isLoading } = useQuery({
    queryKey: ["appointments-verify", selectedDate],
    queryFn: () => base44.entities.Appointment.filter({ date: selectedDate, status: "confermato" }),
  });

  const confirmMutation = useMutation({
    mutationFn: (id) => base44.entities.Appointment.update(id, { status: "confermato" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments-verify"] });
      toast({ title: "✓ Prenotazione confermata" });
    },
    onError: (err) => toast({ title: "Errore", description: err.message, variant: "destructive" }),
  });

  const cancelMutation = useMutation({
    mutationFn: (id) => base44.entities.Appointment.update(id, { status: "cancellato" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments-verify"] });
      toast({ title: "✓ Prenotazione cancellata" });
    },
    onError: (err) => toast({ title: "Errore", description: err.message, variant: "destructive" }),
  });

  const dates = [];
  for (let i = 0; i < 7; i++) dates.push(addDays(new Date(), i));

  const handlePrint = () => {
    const printContent = printRef.current;
    const win = window.open("", "_blank");
    win.document.write(`
      <html>
        <head>
          <title>Prenotazioni — ${format(parseISO(selectedDate), "EEEE d MMMM yyyy", { locale: it })}</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: Arial, sans-serif; font-size: 11px; color: #111; padding: 16px; }
            h1 { font-size: 16px; margin-bottom: 4px; }
            .subtitle { font-size: 11px; color: #555; margin-bottom: 16px; }
            .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
            .section { border: 1px solid #ccc; border-radius: 6px; padding: 10px; }
            .section-title { font-size: 12px; font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 6px; margin-bottom: 8px; }
            .apt-row { border: 1px solid #e5e5e5; border-radius: 4px; padding: 6px 8px; margin-bottom: 6px; }
            .apt-name { font-weight: bold; font-size: 12px; }
            .apt-detail { color: #555; font-size: 10px; margin-top: 2px; }
            .empty { color: #999; font-style: italic; font-size: 10px; }
            .count { font-size: 10px; color: #777; margin-bottom: 6px; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  const formattedDate = format(parseISO(selectedDate), "EEEE d MMMM yyyy", { locale: it });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" /> Torna alla Home
        </Link>

        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-2xl font-bold">Verifica Prenotazioni</h2>
          <Button variant="outline" size="sm" onClick={handlePrint} className="gap-2">
            <Printer className="w-4 h-4" /> Stampa giornata
          </Button>
        </div>

        {/* Date selector */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {dates.map((date) => {
            const dateStr = format(date, "yyyy-MM-dd");
            return (
              <Button
                key={dateStr}
                variant={selectedDate === dateStr ? "default" : "outline"}
                className="shrink-0 text-xs"
                onClick={() => setSelectedDate(dateStr)}
              >
                {format(date, "EEE d", { locale: it })}
              </Button>
            );
          })}
        </div>

        {isLoading && <Loader2 className="w-8 h-8 animate-spin mx-auto mt-8" />}

        {!isLoading && appointments.length === 0 && (
          <Alert className="border-primary/20 bg-primary/5">
            <AlertCircle className="h-5 w-5 text-primary" />
            <AlertDescription>Nessuna prenotazione per {formattedDate}</AlertDescription>
          </Alert>
        )}

        {!isLoading && (
          <>
            {/* Screen view: stacked */}
            <div className="space-y-4">
              {SECTIONS.map((section) => {
                const sectionApts = appointments
                  .filter((a) => a.doctor === section.doctorValue)
                  .sort((a, b) => a.time_slot.localeCompare(b.time_slot));

                return (
                  <div key={section.key} className={`rounded-xl border p-4 ${section.color}`}>
                    <h3 className="font-semibold text-sm mb-3 flex items-center justify-between">
                      {section.label}
                      <Badge variant="secondary" className="text-xs">{sectionApts.length}</Badge>
                    </h3>

                    {sectionApts.length === 0 ? (
                      <p className="text-xs text-muted-foreground italic">Nessuna prenotazione</p>
                    ) : (
                      <div className="space-y-2">
                        {sectionApts.map((apt) => (
                          <Card key={apt.id} className="shadow-none border border-border/60 bg-card">
                            <CardContent className="p-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <p className="font-semibold text-sm text-foreground truncate">{apt.patient_name}</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">{apt.time_slot} · {apt.patient_phone}</p>
                                  {apt.reason && <p className="text-xs text-muted-foreground italic mt-0.5 truncate">{apt.reason}</p>}
                                </div>
                                <div className="flex gap-1 shrink-0">
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-7 w-7 text-primary hover:text-primary hover:bg-primary/10"
                                    disabled={confirmingId === apt.id || cancellingId === apt.id}
                                    onClick={() => {
                                      setConfirmingId(apt.id);
                                      confirmMutation.mutate(apt.id);
                                      setTimeout(() => setConfirmingId(null), 1000);
                                    }}
                                  >
                                    {confirmingId === apt.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    disabled={confirmingId === apt.id || cancellingId === apt.id}
                                    onClick={() => {
                                      setCancellingId(apt.id);
                                      cancelMutation.mutate(apt.id);
                                      setTimeout(() => setCancellingId(null), 1000);
                                    }}
                                  >
                                    {cancellingId === apt.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <X className="w-3.5 h-3.5" />}
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Hidden print content */}
            <div ref={printRef} style={{ display: "none" }}>
              <h1>Prenotazioni — {formattedDate}</h1>
              <p className="subtitle">Studio Medico Lo Greco — stampato il {format(new Date(), "d/M/yyyy HH:mm")}</p>
              <div className="grid">
                {SECTIONS.map((section) => {
                  const sectionApts = appointments
                    .filter((a) => a.doctor === section.doctorValue)
                    .sort((a, b) => a.time_slot.localeCompare(b.time_slot));
                  return (
                    <div key={section.key} className="section">
                      <div className="section-title">{section.label}</div>
                      <div className="count">{sectionApts.length} prenotazioni</div>
                      {sectionApts.length === 0 ? (
                        <p className="empty">Nessuna prenotazione</p>
                      ) : (
                        sectionApts.map((apt) => (
                          <div key={apt.id} className="apt-row">
                            <div className="apt-name">{apt.time_slot} — {apt.patient_name}</div>
                            <div className="apt-detail">{apt.patient_phone}{apt.reason ? ` · ${apt.reason}` : ""}</div>
                          </div>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}