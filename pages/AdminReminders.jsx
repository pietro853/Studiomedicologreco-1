import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format, addDays, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import { Link } from "react-router-dom";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { sendReminderEmail, getManageLink } from "@/lib/emailUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Bell, Send, CheckCircle2, Loader2, Mail, User, Calendar, Clock, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";

export default function AdminReminders() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [sendingId, setSendingId] = useState(null);
  const [sendingAll, setSendingAll] = useState(false);

  // Tomorrow's date
  const tomorrow = addDays(new Date(), 1);
  const tomorrowStr = format(tomorrow, "yyyy-MM-dd");
  const tomorrowLabel = format(tomorrow, "EEEE d MMMM yyyy", { locale: it });

  const { data: tomorrowAppointments = [], isLoading } = useQuery({
    queryKey: ["appointments-tomorrow", tomorrowStr],
    queryFn: () => base44.entities.Appointment.filter({ date: tomorrowStr, status: "confermato" }),
  });

  const withEmail = tomorrowAppointments.filter((a) => a.patient_email);
  const withoutEmail = tomorrowAppointments.filter((a) => !a.patient_email);
  const notYetSent = withEmail.filter((a) => !a.reminder_sent);
  const alreadySent = withEmail.filter((a) => a.reminder_sent);

  const markSentMutation = useMutation({
    mutationFn: (id) => base44.entities.Appointment.update(id, { reminder_sent: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["appointments-tomorrow"] }),
  });

  const handleSendOne = async (appointment) => {
    setSendingId(appointment.id);
    await sendReminderEmail(appointment);
    await markSentMutation.mutateAsync(appointment.id);
    setSendingId(null);
    toast({
      title: "Promemoria inviato",
      description: `Email inviata a ${appointment.patient_name}`,
    });
  };

  const handleSendAll = async () => {
    setSendingAll(true);
    for (const apt of notYetSent) {
      await sendReminderEmail(apt);
      await markSentMutation.mutateAsync(apt.id);
    }
    setSendingAll(false);
    toast({
      title: "Tutti i promemoria inviati!",
      description: `${notYetSent.length} email inviate con successo.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Torna alla Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Bell className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">Promemoria Appuntamenti</h2>
            <p className="text-sm text-muted-foreground">
              Appuntamenti di domani — <strong>{tomorrowLabel}</strong>
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="text-center p-4 shadow-sm">
            <p className="text-3xl font-bold text-foreground">{tomorrowAppointments.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Appuntamenti totali</p>
          </Card>
          <Card className="text-center p-4 shadow-sm border-primary/20 bg-primary/5">
            <p className="text-3xl font-bold text-primary">{notYetSent.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Da inviare</p>
          </Card>
          <Card className="text-center p-4 shadow-sm border-accent/20 bg-accent/5">
            <p className="text-3xl font-bold text-accent">{alreadySent.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Già inviati</p>
          </Card>
        </div>

        {/* Send All Button */}
        {notYetSent.length > 0 && (
          <div className="mb-6">
            <Button
              className="w-full py-6 text-base"
              size="lg"
              onClick={handleSendAll}
              disabled={sendingAll}
            >
              {sendingAll ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <Send className="w-5 h-5 mr-2" />
              )}
              {sendingAll ? "Invio in corso..." : `Invia Tutti i Promemoria (${notYetSent.length})`}
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="text-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          </div>
        )}

        {!isLoading && tomorrowAppointments.length === 0 && (
          <Alert className="border-primary/20 bg-primary/5">
            <AlertCircle className="h-5 w-5 text-primary" />
            <AlertDescription>Nessun appuntamento programmato per domani.</AlertDescription>
          </Alert>
        )}

        {/* Appointments without email */}
        {withoutEmail.length > 0 && (
          <Alert className="mb-5 border-amber-300 bg-amber-50">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>{withoutEmail.length}</strong> pazienti non hanno fornito un'email e non riceveranno il promemoria:{" "}
              {withoutEmail.map((a) => a.patient_name).join(", ")}
            </AlertDescription>
          </Alert>
        )}

        {/* Appointment list */}
        {!isLoading && tomorrowAppointments.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground">
              Lista pazienti
            </h3>
            {tomorrowAppointments.map((apt) => (
              <Card key={apt.id} className={`shadow-sm transition-all ${apt.reminder_sent ? "opacity-70" : ""}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground">{apt.patient_name}</span>
                        {apt.reminder_sent && (
                          <Badge className="bg-accent/20 text-accent border-0 text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Inviato
                          </Badge>
                        )}
                        {!apt.patient_email && (
                          <Badge variant="outline" className="text-xs text-muted-foreground">
                            Nessuna email
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5" /> Dott. {apt.doctor}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {apt.time_slot}
                        </span>
                        {apt.patient_email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" /> {apt.patient_email}
                          </span>
                        )}
                      </div>
                    </div>
                    {apt.patient_email && !apt.reminder_sent && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="shrink-0"
                        disabled={sendingId === apt.id || sendingAll}
                        onClick={() => handleSendOne(apt)}
                      >
                        {sendingId === apt.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        <span className="ml-1.5 hidden sm:inline">Invia</span>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}