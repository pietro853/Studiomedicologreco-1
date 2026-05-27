import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import { Link } from "react-router-dom";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, FileText, Loader2, User, Phone, Calendar, CheckCircle2, AlertCircle, Stamp } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";

const DOCTORS = ["Eva Lo Greco", "Stanza 2 (visite)", "Stanza 3 (prescrizioni)"];

const STATUS_LABELS = {
  in_attesa: { label: "In attesa", color: "bg-amber-100 text-amber-800 border-amber-200" },
  in_carico: { label: "In carico", color: "bg-blue-100 text-blue-800 border-blue-200" },
  completata: { label: "Completata", color: "bg-green-100 text-green-800 border-green-200" },
  rifiutata: { label: "Rifiutata", color: "bg-red-100 text-red-800 border-red-200" },
};

// Colore timbro per medico
const DOCTOR_STAMP = {
  "Eva Lo Greco":             { bg: "bg-purple-100", text: "text-purple-800", border: "border-purple-300", dot: "bg-purple-500" },
  "Stanza 2 (visite)":        { bg: "bg-blue-100",   text: "text-blue-800",   border: "border-blue-300",   dot: "bg-blue-500"   },
  "Stanza 3 (prescrizioni)":  { bg: "bg-teal-100",   text: "text-teal-800",   border: "border-teal-300",   dot: "bg-teal-500"   },
};

function PrescriptionCard({ rx, onUpdate }) {
  const [updating, setUpdating] = useState(false);
  const [showStampMenu, setShowStampMenu] = useState(false);
  const statusInfo = STATUS_LABELS[rx.status] || STATUS_LABELS.in_attesa;
  const stamp = rx.taken_by ? DOCTOR_STAMP[rx.taken_by] : null;

  const handleStamp = async (doctor) => {
    setUpdating(true);
    setShowStampMenu(false);
    const newStatus = rx.status === "in_attesa" ? "in_carico" : rx.status;
    await onUpdate(rx.id, { taken_by: doctor, status: newStatus });
    setUpdating(false);
  };

  const handleComplete = async () => {
    setUpdating(true);
    await onUpdate(rx.id, { status: "completata" });
    setUpdating(false);
  };

  // Extract photo URLs from notes
  const photoUrls = [];
  if (rx.notes) {
    const match = rx.notes.match(/Foto allegate: (.+)$/m);
    if (match) {
      photoUrls.push(...match[1].split(/\s*\|\s*|\s*,\s*/).map(u => u.trim()).filter(Boolean));
    }
  }
  const notesText = rx.notes ? rx.notes.replace(/\nFoto allegate: .+$/m, "").trim() : "";

  return (
    <Card className={`shadow-sm border-l-4 transition-all ${stamp ? `border-l-[${stamp.dot.replace("bg-","").replace("-500","")}]` : "border-l-amber-300"}`}
      style={{ borderLeftColor: stamp ? undefined : "#fcd34d" }}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex-1 min-w-0 space-y-2">
            {/* Patient & status */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-foreground text-base">{rx.patient_name}</span>
              <Badge className={`text-xs border ${statusInfo.color}`}>{statusInfo.label}</Badge>
              {rx.is_urgent && (
                <Badge className="text-xs bg-red-100 text-red-800 border border-red-300">🔴 Urgente</Badge>
              )}
            </div>

            {/* Timbro medico */}
            {stamp && (
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${stamp.bg} ${stamp.text} ${stamp.border}`}>
                <Stamp className="w-3.5 h-3.5" />
                {rx.taken_by}
              </div>
            )}

            {/* Details */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {rx.patient_phone}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {rx.date ? format(parseISO(rx.date), "d MMM yyyy", { locale: it }) : ""}</span>
              {rx.requested_doctor && (
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> Richiesto: {rx.requested_doctor}</span>
              )}
            </div>

            {/* Medication */}
            <div className="bg-muted/40 rounded-lg px-3 py-2 text-sm">
              <span className="font-medium text-foreground">Farmaco: </span>
              <span className="text-foreground">{rx.medication}</span>
            </div>

            {/* Notes */}
            {notesText && (
              <p className="text-sm text-muted-foreground">{notesText}</p>
            )}

            {/* Photos */}
            {photoUrls.length > 0 && (
              <div className="flex gap-2 flex-wrap mt-1">
                {photoUrls.map((url, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                    <img src={url} alt={`Foto ${i + 1}`} className="w-16 h-16 object-cover rounded-lg border border-border hover:opacity-80 transition-opacity" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 shrink-0">
            {/* Timbro button — disponibile finché non è completata */}
            {rx.status !== "completata" && rx.status !== "rifiutata" && (
              <div className="relative">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={updating}
                  onClick={() => setShowStampMenu((v) => !v)}
                  className="w-44 justify-start gap-2"
                >
                  {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Stamp className="w-4 h-4" />}
                  {rx.taken_by ? rx.taken_by.split(" ")[0] : "Timbra…"}
                </Button>
                {showStampMenu && (
                  <div className="absolute right-0 top-10 z-20 bg-card border border-border rounded-xl shadow-lg py-1 w-52">
                    {DOCTORS.map((d) => {
                      const s = DOCTOR_STAMP[d];
                      return (
                        <button
                          key={d}
                          onClick={() => handleStamp(d)}
                          className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors ${rx.taken_by === d ? "font-bold" : ""}`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`}></span>
                          {d}
                          {rx.taken_by === d && <span className="ml-auto text-xs text-muted-foreground">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Completa */}
            {rx.status === "in_carico" && (
              <Button size="sm" onClick={handleComplete} disabled={updating} className="bg-accent hover:bg-accent/90 w-44">
                {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                Segna completata
              </Button>
            )}
            {rx.status === "completata" && (
              <CheckCircle2 className="w-5 h-5 text-accent" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminPrescriptions() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("in_attesa");

  const { data: prescriptions = [], isLoading } = useQuery({
    queryKey: ["prescriptions-online"],
    queryFn: () => base44.entities.PrescriptionRequest.filter({ prescription_type: "online" }),
    refetchInterval: 30000,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PrescriptionRequest.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["prescriptions-online"] });
      toast({ title: "Aggiornato con successo" });
    },
  });

  const handleUpdate = (id, data) => updateMutation.mutateAsync({ id, data });

  const filtered = filter === "tutte" ? prescriptions : prescriptions.filter(p => p.status === filter);
  const inAttesa = prescriptions.filter(p => p.status === "in_attesa").length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/admin/promemoria" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Area medico
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
            <FileText className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">Prescrizioni Online</h2>
            <p className="text-sm text-muted-foreground">Gestione richieste online dei pazienti</p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { key: "tutte", label: "Tutte", count: prescriptions.length, color: "text-foreground" },
            { key: "in_attesa", label: "In attesa", count: prescriptions.filter(p=>p.status==="in_attesa").length, color: "text-amber-600" },
            { key: "in_carico", label: "In carico", count: prescriptions.filter(p=>p.status==="in_carico").length, color: "text-blue-600" },
            { key: "completata", label: "Completate", count: prescriptions.filter(p=>p.status==="completata").length, color: "text-accent" },
          ].map(({ key, label, count, color }) => (
            <Card key={key} className={`text-center p-3 shadow-sm cursor-pointer transition-all ${filter === key ? "ring-2 ring-primary" : "hover:shadow-md"}`} onClick={() => setFilter(key)}>
              <p className={`text-2xl font-bold ${color}`}>{count}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </Card>
          ))}
        </div>

        {inAttesa > 0 && (
          <Alert className="mb-5 border-amber-300 bg-amber-50">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <AlertDescription className="text-amber-800 font-medium">
              {inAttesa} richiesta{inAttesa > 1 ? "e" : ""} in attesa di essere presa in carico.
            </AlertDescription>
          </Alert>
        )}

        {isLoading && (
          <div className="text-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" /></div>
        )}

        {!isLoading && filtered.length === 0 && (
          <Alert className="border-primary/20 bg-primary/5">
            <AlertCircle className="h-5 w-5 text-primary" />
            <AlertDescription>Nessuna richiesta trovata per questo filtro.</AlertDescription>
          </Alert>
        )}

        <div className="space-y-3">
          {filtered.map((rx) => (
            <PrescriptionCard key={rx.id} rx={rx} onUpdate={handleUpdate} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}