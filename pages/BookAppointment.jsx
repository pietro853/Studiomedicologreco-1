import React, { useState, useMemo, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Link } from "react-router-dom";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import DatePicker from "@/components/booking/DatePicker";
import TimeSlotPicker from "@/components/booking/TimeSlotPicker";
import TwoColumnSlotPicker from "@/components/booking/TwoColumnSlotPicker";
import PatientForm from "@/components/booking/PatientForm";
import { DOCTORS, generateTimeSlots } from "@/lib/scheduleUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, User, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function BookAppointment() {
  const urlParams = new URLSearchParams(window.location.search);
  const medicoId = urlParams.get("medico");
  const doctor = DOCTORS.find((d) => d.id === medicoId && d.type === "visite");

  // For Eva, user picks a stanza (or it's auto-derived when Stanza 1 is full)
  const [stanzaScelta, setStanzaScelta] = useState(null); // "Eva Lo Greco" | "Eva Lo Greco (Stanza 2)"



  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [patientData, setPatientData] = useState({});
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const dateStr = selectedDate ? format(selectedDate, "yyyy-MM-dd") : null;

  // Derive effective doctor name early (needed by queries below)
  const effectiveDoctorName = medicoId === "eva" ? (stanzaScelta || "Eva Lo Greco") : doctor?.name;

  // Fetch appointments for Stanza 1 (Eva Lo Greco)
  const { data: appsStanza1 = [] } = useQuery({
    queryKey: ["appointments", "Eva Lo Greco", dateStr],
    queryFn: () => base44.entities.Appointment.filter({ doctor: "Eva Lo Greco", date: dateStr }),
    enabled: medicoId === "eva" && !!dateStr,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  // Fetch appointments for Stanza 2 (Eva Lo Greco (Stanza 2))
  const { data: appsStanza2 = [] } = useQuery({
    queryKey: ["appointments", "Eva Lo Greco (Stanza 2)", dateStr],
    queryFn: () => base44.entities.Appointment.filter({ doctor: "Eva Lo Greco (Stanza 2)", date: dateStr }),
    enabled: medicoId === "eva" && !!dateStr,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  // For non-Eva doctors
  const { data: allDayAppointments = [] } = useQuery({
    queryKey: ["appointments", effectiveDoctorName, dateStr],
    queryFn: () => base44.entities.Appointment.filter({ doctor: effectiveDoctorName, date: dateStr }),
    enabled: medicoId !== "eva" && !!dateStr && !!effectiveDoctorName,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const bookedSlotsStanza1 = useMemo(
    () => appsStanza1.filter((a) => a.status !== "cancellato").map((a) => a.time_slot),
    [appsStanza1]
  );
  const bookedSlotsStanza2 = useMemo(
    () => appsStanza2.filter((a) => a.status !== "cancellato").map((a) => a.time_slot),
    [appsStanza2]
  );

  const stanza1Count = useMemo(
    () => appsStanza1.filter((a) => a.status !== "cancellato").length,
    [appsStanza1]
  );
  const stanza1TotalSlots = useMemo(() => {
    if (!selectedDate) return 0;
    return generateTimeSlots(selectedDate.getDay(), 15, dateStr).length;
  }, [selectedDate, dateStr]);
  const stanza2Unlocked = stanza1TotalSlots > 0 && stanza1Count >= stanza1TotalSlots;

  // Override effectiveDoctorName now that we know if stanza2 is unlocked
  const resolvedDoctorName = medicoId === "eva"
    ? (stanza2Unlocked ? "Eva Lo Greco (Stanza 2)" : (stanzaScelta || "Eva Lo Greco"))
    : doctor?.name;



  const dayAppointments = useMemo(
    () => allDayAppointments.filter((a) => a.status !== "cancellato"),
    [allDayAppointments]
  );
  const bookedSlots = useMemo(
    () => dayAppointments.map((a) => a.time_slot),
    [dayAppointments]
  );

  // Load ALL blocks (all doctors) and filter client-side
  const { data: allBlocks = [] } = useQuery({
    queryKey: ["doctor-blocks-all"],
    queryFn: () => base44.entities.DoctorBlock.list("-date", 200),
    enabled: !!doctor,
    staleTime: 0,
    refetchOnMount: "always",
  });
  const blockedDates = allBlocks
    .filter((b) => b.doctor === resolvedDoctorName)
    .map((b) => b.date);
  const isDoctorBlocked = dateStr ? blockedDates.includes(dateStr) : false;

  const isMaxReached = dayAppointments.length >= generateTimeSlots(selectedDate?.getDay(), doctor?.id === "prescrizioni" ? 10 : 15, dateStr).length;

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Appointment.create(data),
    onSuccess: async (created) => {
       queryClient.invalidateQueries({ queryKey: ["appointments"] });

       toast({
         title: "✅ Prenotazione Confermata!",
         description: "La tua prenotazione è stata registrata.",
       });

       setTimeout(() => {
         setSuccess(true);
       }, 800);
     },
    onError: (err) => {
       toast({
         title: "❌ Errore nella Prenotazione",
         description: err.message || "Non è stato possibile creare la prenotazione. Riprova o chiama lo studio.",
         variant: "destructive",
       });
     },
  });

  const handleConfirm = () => {
    if (!patientData.patient_name || !patientData.patient_phone) {
       toast({
         title: "Dati mancanti",
         description: "Inserisci nome e numero di telefono.",
         variant: "destructive",
       });
       return;
     }

     if (!selectedDate || !selectedSlot || !doctor) {
       toast({
         title: "Errore nella Prenotazione",
         description: "Seleziona medico, giorno e orario prima di confermare.",
         variant: "destructive",
       });
       return;
     }

    createMutation.mutate({
      patient_name: patientData.patient_name,
      patient_phone: patientData.patient_phone,
      doctor: resolvedDoctorName,
      date: dateStr,
      time_slot: selectedSlot,
      status: "confermato",
      reminder_sent: false,
    });
  };

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="text-lg text-muted-foreground">Medico non trovato.</p>
          <Link to="/">
            <Button className="mt-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Torna alla Home
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-xl mx-auto px-4 py-12">
          <Card className="text-center p-8 shadow-lg border-accent/30">
            <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Prenotazione Confermata!
            </h2>
            <p className="text-muted-foreground mt-2 text-lg">
              Appuntamento con <strong>{doctor.name.toLowerCase().includes("eva") ? "Dott.ssa " : ""}{doctor.name}</strong>
            </p>
            <p className="text-lg font-semibold text-foreground mt-1">
              {format(selectedDate, "EEEE d MMMM yyyy", { locale: it })} alle {selectedSlot}
            </p>
            <p className="text-muted-foreground mt-1 mb-4">
             Paziente: {patientData.patient_name}
            </p>

            <Link to="/">
              <Button className="w-full text-base py-5" size="lg">
                <ArrowLeft className="w-4 h-4 mr-2" /> Torna alla Home
              </Button>
            </Link>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Torna alla Home
        </Link>

        {/* Doctor Info */}
        <Card className="mb-6 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground">
                  Prenota — {doctor.name.toLowerCase().includes("eva") ? "Dott.ssa " : ""}{doctor.name}
                </h2>
                <p className="text-sm text-muted-foreground">{doctor.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Date */}
        {(
          <Card className="mb-6 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Scegli il Giorno
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DatePicker selectedDate={selectedDate} onSelectDate={(d) => { setSelectedDate(d); setSelectedSlot(null); setStanzaScelta(null); }} blockedDates={blockedDates} />
              {/* Stanza selector for Eva */}
              {medicoId === "eva" && selectedDate && (
                <div className="mt-4">
                  {stanza2Unlocked && (
                    <Alert className="mb-3 border-amber-300 bg-amber-50">
                      <AlertCircle className="h-4 w-4 text-amber-600" />
                      <AlertDescription className="text-sm text-amber-800">
                        Il numero massimo di appuntamenti per la Dott.ssa Lo Greco è stato raggiunto. I prossimi appuntamenti verranno gestiti nella Stanza 2.
                      </AlertDescription>
                    </Alert>
                  )}
                  {!stanza2Unlocked ? (
                    <Button
                      variant="default"
                      className="w-full"
                      onClick={() => { setStanzaScelta("Eva Lo Greco"); setSelectedSlot(null); }}
                    >
                      Stanza 1
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      className="w-full"
                      onClick={() => { setStanzaScelta("Eva Lo Greco (Stanza 2)"); setSelectedSlot(null); }}
                    >
                      Stanza 2
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 2: Time */}
        {selectedDate && (medicoId !== "eva" || stanzaScelta) && (
          <Card className="mb-6 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Scegli l'Orario
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isDoctorBlocked ? (
                <p className="text-destructive font-medium text-center py-4">
                  Il medico non è disponibile in questa data. Prova un'altra data.
                </p>
              ) : isMaxReached ? (
                <p className="text-destructive font-medium text-center py-4">
                  Spiacenti, il numero massimo di visite per questa giornata è stato raggiunto.
                  Prova un'altra data.
                </p>
              ) : medicoId === "eva" ? (
                <TimeSlotPicker
                  date={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectSlot={setSelectedSlot}
                  bookedSlots={stanzaScelta === "Eva Lo Greco" ? bookedSlotsStanza1 : bookedSlotsStanza2}
                  slotMinutes={15}
                />
              ) : (
                <TimeSlotPicker
                  date={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectSlot={setSelectedSlot}
                  bookedSlots={bookedSlots}
                  slotMinutes={doctor.id === "prescrizioni" ? 10 : 15}
                />
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 3: Patient Data */}
         {selectedSlot && (
           <>
             {createMutation.isError && (
               <Alert className="mb-6 border-destructive/30 bg-destructive/5">
                 <AlertCircle className="h-5 w-5 text-destructive" />
                 <AlertDescription className="text-sm text-destructive">
                   <strong>Errore nella Prenotazione:</strong> {createMutation.error?.message || "Non è stato possibile completare la prenotazione. Riprova."}
                 </AlertDescription>
               </Alert>
             )}
             <Card className="mb-6 shadow-md">
               <CardHeader className="pb-2">
                 <CardTitle className="text-lg flex items-center gap-2">
                   <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                   I Tuoi Dati
                 </CardTitle>
               </CardHeader>
               <CardContent>
                 <PatientForm data={patientData} onChange={setPatientData} />
                 <Button
                   className="w-full mt-6 text-base py-6"
                   size="lg"
                   onClick={handleConfirm}
                   disabled={createMutation.isPending}
                 >
                   {createMutation.isPending ? (
                     <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                   ) : (
                     <CheckCircle2 className="w-5 h-5 mr-2" />
                   )}
                   Conferma Prenotazione
                 </Button>
               </CardContent>
             </Card>
           </>
         )}
      </main>
      <Footer />
    </div>
  );
}