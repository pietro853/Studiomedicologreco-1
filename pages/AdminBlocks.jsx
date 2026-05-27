import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format, parseISO, addDays } from "date-fns";
import { it } from "date-fns/locale";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { DOCTORS } from "@/lib/scheduleUtils";

const ALL_BLOCK_TARGETS = [
  ...DOCTORS.map((d) => ({ id: d.id, name: d.name })),
  { id: "online_prescriptions", name: "Prescrizioni Online" },
  // Note: DOCTORS already includes "Prescrizioni in presenza" via scheduleUtils
];
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, PlusCircle, CalendarOff, ArrowLeft, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

export default function AdminBlocks() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  const { data: blocks = [] } = useQuery({
    queryKey: ["doctor-blocks"],
    queryFn: () => base44.entities.DoctorBlock.list("-date", 100),
  });

  // Only show future blocks (today onwards)
  const today = format(new Date(), "yyyy-MM-dd");
  const upcomingBlocks = blocks.filter((b) => b.date >= today);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.DoctorBlock.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-blocks"] });
      setDoctor("");
      setDate("");
      setReason("");
      toast({ title: "Blocco aggiunto", description: "Il giorno è stato bloccato." });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.DoctorBlock.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-blocks"] });
      toast({ title: "Blocco rimosso" });
    },
  });

  const handleAdd = () => {
    if (!doctor || !date) {
      toast({ title: "Campi obbligatori", description: "Seleziona medico e data.", variant: "destructive" });
      return;
    }
    createMutation.mutate({ doctor, date, reason: reason || "" });
  };

  // Get min date (today)
  const minDate = today;
  // Get max date (3 months ahead)
  const maxDate = format(addDays(new Date(), 90), "yyyy-MM-dd");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Torna alla Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <CalendarOff className="w-7 h-7 text-destructive" />
          <h1 className="font-heading text-2xl font-bold text-foreground">Blocco Disponibilità</h1>
        </div>

        {/* Add new block */}
        <Card className="mb-6 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Aggiungi Giorno di Assenza</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="mb-1.5 block">Medico</Label>
                <Select value={doctor} onValueChange={setDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleziona medico" />
                  </SelectTrigger>
                  <SelectContent>
                   {ALL_BLOCK_TARGETS.map((d) => (
                     <SelectItem key={d.id} value={d.name}>
                       {d.id === "online_prescriptions" ? (
                         <span className="flex items-center gap-2"><Wifi className="w-4 h-4 text-accent" />{d.name}</span>
                       ) : d.name}
                     </SelectItem>
                   ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-1.5 block">Data</Label>
                <Input
                  type="date"
                  value={date}
                  min={minDate}
                  max={maxDate}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label className="mb-1.5 block">Motivo (opzionale)</Label>
              <Input
                placeholder="Es. Ferie, malattia, congresso..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <Button
              className="w-full"
              onClick={handleAdd}
              disabled={createMutation.isPending}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Blocca Giorno
            </Button>
          </CardContent>
        </Card>

        {/* Existing blocks */}
        <Card className="shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Giorni Bloccati ({upcomingBlocks.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingBlocks.length === 0 ? (
              <p className="text-center text-muted-foreground py-6 text-sm">Nessun giorno bloccato.</p>
            ) : (
              <div className="space-y-2">
                {upcomingBlocks.map((block) => (
                  <div key={block.id} className={`flex items-center justify-between p-3 rounded-lg border bg-muted/30 ${block.doctor === "Prescrizioni Online" ? "border-accent/40 bg-accent/5" : "border-border"}`}>
                    <div>
                      <p className="font-medium text-foreground text-sm flex items-center gap-1.5">
                        {block.doctor === "Prescrizioni Online" && <Wifi className="w-3.5 h-3.5 text-accent" />}
                        {block.doctor}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(parseISO(block.date), "EEEE d MMMM yyyy", { locale: it })}
                        {block.reason && <span className="ml-2 text-xs">— {block.reason}</span>}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => deleteMutation.mutate(block.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}