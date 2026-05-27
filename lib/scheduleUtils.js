// Office schedule configuration
// 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
export const SCHEDULE = {
  1: { open: "14:00", close: "17:00", label: "Lunedì 14:00 - 17:00" },    // Monday
  2: { open: "09:00", close: "11:30", label: "Martedì 09:00 - 11:30" },    // Tuesday
  3: { open: "17:00", close: "20:00", label: "Mercoledì 17:00 - 20:00" },  // Wednesday
  4: { open: "09:00", close: "11:30", label: "Giovedì 09:00 - 11:30" },    // Thursday
  5: { open: "09:00", close: "11:30", label: "Venerdì 09:00 - 11:30" },    // Friday
};

export const CLOSED_DAYS = [0, 6]; // Sunday and Saturday

// One-off date overrides: "yyyy-MM-dd" -> { open, close, label }
export const DATE_OVERRIDES = {};

export const DOCTORS = [
  {
    id: "eva",
    name: "Eva Lo Greco",
    role: "Medico di Famiglia",
    type: "visite",
    maxDaily: 10,
    description: "Visite mediche generali",
  },
  {
    id: "prescrizioni",
    name: "Prescrizioni in presenza",
    role: "Sportello Prescrizioni",
    type: "visite",
    maxDaily: 20,
    description: "Prescrizioni e certificati medici in presenza",
  },
];

// Doctors available for online prescriptions
export const ONLINE_PRESCRIPTION_DOCTORS = [
  { id: "eva", name: "Eva Lo Greco" },
];

// Online prescriptions: 08:30–12:30, weekdays only
export const ONLINE_PRESCRIPTION_START = "08:30";
export const ONLINE_PRESCRIPTION_END = "12:30";

export const STUDIO_INFO = {
  name: "Studio Medico Lo Greco",
  subtitle: "Studio di Medicina Generale",
  address: "Viale Europa 1/a, Teano (CE)",
  email: "evalogreco@gmail.com",
  type: "Medico di famiglia",
};

export function isDayOpen(dayOfWeek) {
  return !!SCHEDULE[dayOfWeek];
}

export function getScheduleForDay(dayOfWeek, dateStr = null) {
  if (dateStr && DATE_OVERRIDES[dateStr]) return DATE_OVERRIDES[dateStr];
  return SCHEDULE[dayOfWeek] || null;
}

export function generateTimeSlots(dayOfWeek, slotMinutes = 15, dateStr = null) {
  const schedule = dateStr && DATE_OVERRIDES[dateStr] ? DATE_OVERRIDES[dateStr] : SCHEDULE[dayOfWeek];
  if (!schedule) return [];

  const slots = [];
  const [openH, openM] = schedule.open.split(":").map(Number);
  const [closeH, closeM] = schedule.close.split(":").map(Number);

  let currentMinutes = openH * 60 + openM;
  const endMinutes = closeH * 60 + closeM;

  while (currentMinutes + slotMinutes <= endMinutes) {
    const h = Math.floor(currentMinutes / 60);
    const m = currentMinutes % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    currentMinutes += slotMinutes;
  }

  return slots;
}

export function isWithinOfficeHours() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const schedule = SCHEDULE[dayOfWeek];
  
  if (!schedule) return false;
  
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [openH, openM] = schedule.open.split(":").map(Number);
  const [closeH, closeM] = schedule.close.split(":").map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;
  
  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}

export function isWeekend() {
  const day = new Date().getDay();
  return day === 0 || day === 6;
}

export function isWithinOnlinePrescriptionHours() {
  const now = new Date();
  const dayOfWeek = now.getDay();

  // Only weekdays
  if (dayOfWeek === 0 || dayOfWeek === 6) return false;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [startH, startM] = ONLINE_PRESCRIPTION_START.split(":").map(Number);
  const [endH, endM] = ONLINE_PRESCRIPTION_END.split(":").map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
}

export function getNextOpenDay() {
  const now = new Date();
  for (let i = 1; i <= 7; i++) {
    const next = new Date(now);
    next.setDate(now.getDate() + i);
    if (isDayOpen(next.getDay())) {
      return next;
    }
  }
  return null;
}