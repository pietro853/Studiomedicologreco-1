import { base44 } from "@/api/base44Client";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { STUDIO_INFO } from "@/lib/scheduleUtils";

const APP_BASE_URL = window.location.origin;

export function getManageLink(appointmentId) {
  return `${APP_BASE_URL}/gestisci-appuntamento?id=${appointmentId}`;
}

export async function sendSMS(phone, message) {
  // SMS not configured - stub function
  console.log("SMS function called but not configured");
  return false;
}

export async function sendWhatsApp(phone, message) {
  // WhatsApp not configured - stub function
  console.log("WhatsApp function called but not configured");
  return false;
}

export async function sendConfirmationSMS(appointment) {
  if (!appointment.patient_phone) return;

  const rawDate = appointment.date;
  const dateObj = rawDate.includes("T") ? new Date(rawDate) : new Date(rawDate + "T12:00:00");
  const dateLabel = format(dateObj, "d MMM yyyy", { locale: it });
  const manageLink = getManageLink(appointment.id);

  const message = `✅ Prenotazione confermata!\n\nDott. ${appointment.doctor}\n${dateLabel} alle ${appointment.time_slot}\n${STUDIO_INFO.address}\n\nGestisci: ${manageLink}`;

  await sendSMS(appointment.patient_phone, message);
  await sendWhatsApp(appointment.patient_phone, message);
}

export async function sendReminderSMS(appointment) {
  if (!appointment.patient_phone) return;

  const rawDate = appointment.date;
  const dateObj = rawDate.includes("T") ? new Date(rawDate) : new Date(rawDate + "T12:00:00");
  const dateLabel = format(dateObj, "d MMM yyyy", { locale: it });
  const manageLink = getManageLink(appointment.id);

  const message = `🔔 Promemoria: domani alle ${appointment.time_slot} con Dott. ${appointment.doctor}\n\nGestisci: ${manageLink}`;

  await sendSMS(appointment.patient_phone, message);
  await sendWhatsApp(appointment.patient_phone, message);
}