import { base44 } from "@/api/base44Client";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { STUDIO_INFO } from "@/lib/scheduleUtils";

const APP_BASE_URL = window.location.origin;

export function getManageLink(appointmentId) {
  return `${APP_BASE_URL}/gestisci-appuntamento?id=${appointmentId}`;
}

export async function sendConfirmationEmail(appointment) {
  if (!appointment.patient_email) return;

  // Support both ISO string and plain "yyyy-MM-dd" date formats
  const rawDate = appointment.date;
  const dateObj = rawDate.includes("T") ? new Date(rawDate) : new Date(rawDate + "T12:00:00");
  const dateLabel = format(dateObj, "EEEE d MMMM yyyy", { locale: it });
  const manageLink = getManageLink(appointment.id);
  const isTuesday = dateObj.getDay() === 2;

  const body = `
Gentile ${appointment.patient_name},

La sua prenotazione è stata confermata con successo!

━━━━━━━━━━━━━━━━━━━━━━━
📋 DETTAGLI APPUNTAMENTO
━━━━━━━━━━━━━━━━━━━━━━━
👨‍⚕️ Medico: Dott. ${appointment.doctor}
📅 Data: ${dateLabel}
🕐 Orario: ${appointment.time_slot}
📍 Indirizzo: ${isTuesday ? "San Marco (Evangelista)" : STUDIO_INFO.address}

━━━━━━━━━━━━━━━━━━━━━━━
🔗 GESTISCI IL TUO APPUNTAMENTO
━━━━━━━━━━━━━━━━━━━━━━━
Per annullare o spostare la visita, clicca sul seguente link:
${manageLink}

━━━━━━━━━━━━━━━━━━━━━━━
⚠️ IMPORTANTE
━━━━━━━━━━━━━━━━━━━━━━━
Si prega di presentarsi 5 minuti prima dell'orario indicato.
In caso di impossibilità, annullare la prenotazione con almeno 24 ore di anticipo.

Per informazioni: ${STUDIO_INFO.email}

Cordiali saluti,
${STUDIO_INFO.name}
${STUDIO_INFO.address}
  `.trim();

  await base44.integrations.Core.SendEmail({
    to: appointment.patient_email,
    subject: `✅ Conferma appuntamento — ${dateLabel} alle ${appointment.time_slot}`,
    body,
    from_name: STUDIO_INFO.name,
  });
}

export async function sendReminderEmail(appointment) {
  if (!appointment.patient_email) return;

  const rawDate = appointment.date;
  const dateObj = rawDate.includes("T") ? new Date(rawDate) : new Date(rawDate + "T12:00:00");
  const dateLabel = format(dateObj, "EEEE d MMMM yyyy", { locale: it });
  const manageLink = getManageLink(appointment.id);
  const isTuesday = dateObj.getDay() === 2;

  const body = `
Gentile ${appointment.patient_name},

Le ricordiamo che domani ha un appuntamento presso il nostro studio.

━━━━━━━━━━━━━━━━━━━━━━━
📋 DETTAGLI APPUNTAMENTO
━━━━━━━━━━━━━━━━━━━━━━━
👨‍⚕️ Medico: Dott. ${appointment.doctor}
📅 Data: ${dateLabel}
🕐 Orario: ${appointment.time_slot}
📍 Indirizzo: ${isTuesday ? "San Marco (Evangelista)" : STUDIO_INFO.address}

━━━━━━━━━━━━━━━━━━━━━━━
🔗 DEVO SPOSTARE O ANNULLARE?
━━━━━━━━━━━━━━━━━━━━━━━
Clicca qui per gestire il suo appuntamento:
${manageLink}

━━━━━━━━━━━━━━━━━━━━━━━
Si prega di presentarsi 5 minuti prima dell'orario indicato.

Cordiali saluti,
${STUDIO_INFO.name}
${STUDIO_INFO.address}
  `.trim();

  await base44.integrations.Core.SendEmail({
    to: appointment.patient_email,
    subject: `🔔 Promemoria: appuntamento domani alle ${appointment.time_slot}`,
    body,
    from_name: STUDIO_INFO.name,
  });
}