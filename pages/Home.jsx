import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ScheduleTable from "@/components/home/ScheduleTable";
import DoctorCard from "@/components/home/DoctorCard";
import SplashScreen from "@/components/SplashScreen";
import NotificationBanner from "@/components/NotificationBanner";
import FaqSection from "@/components/home/FaqSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import StaffPanel from "@/components/home/StaffPanel";
import { DOCTORS } from "@/lib/scheduleUtils";
import {
  Calendar, Wifi, BookOpen, Info, Phone, Shield, ArrowRight,
  AlertCircle, Globe, Moon, Stethoscope, Heart, Clock, MapPin, Star
} from "lucide-react";

export default function Home() {
  const [splashDone, setSplashDone] = useState(() => {
    try {
      return sessionStorage?.getItem("splashShown") === "true";
    } catch (e) {
      return true;
    }
  });

  const handleSplashDone = () => {
    sessionStorage.setItem("splashShown", "true");
    setSplashDone(true);
  };

  if (!splashDone) {
    return <SplashScreen onDone={handleSplashDone} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-10">

        {/* Notifications */}
        <NotificationBanner />

        {/* ── HERO ── */}
        <section className="relative rounded-3xl overflow-hidden border border-primary/15 shadow-lg">
          {/* gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-background pointer-events-none" />
          {/* decorative blobs */}
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

          <div className="relative px-6 sm:px-12 py-12 sm:py-16 flex flex-col sm:flex-row items-center gap-8">
            <div className="flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-5">
                <Heart className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">Studio di Medicina Generale</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
                La tua salute,<br className="hidden sm:block" /> la nostra priorità
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg mb-6">
                Prenota una visita con la <strong className="text-foreground">Dott.ssa Eva Lo Greco</strong> o richiedi una prescrizione medica — online o in presenza.
              </p>
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                <Link to="/prenota?medico=eva">
                  <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all text-sm">
                    <Calendar className="w-4 h-4" /> Prenota Visita
                  </button>
                </Link>
                <Link to="/prescrizione?tipo=online">
                  <button className="inline-flex items-center gap-2 bg-card border border-border text-foreground font-semibold px-6 py-3 rounded-xl shadow-sm hover:border-primary/40 hover:-translate-y-0.5 transition-all text-sm">
                    <Wifi className="w-4 h-4 text-accent" /> Prescrizione Online
                  </button>
                </Link>
              </div>
            </div>

            {/* Info pills */}
            <div className="flex flex-col gap-3 shrink-0">
              {[
                { icon: MapPin, label: "Viale Europa 1/a, Teano (CE)" },
                { icon: Clock, label: "Lun–Ven, orari variabili" },
                { icon: Star, label: "Medico di famiglia convenzionato" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-border/60 rounded-xl px-4 py-2.5 shadow-sm min-w-[220px]">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-foreground font-medium leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRESCRIZIONI ONLINE BANNER ── */}
        <Link to="/prescrizione?tipo=online" className="block group">
          <div className="flex items-center gap-5 bg-gradient-to-r from-accent/15 via-accent/8 to-primary/5 border-2 border-accent/30 rounded-2xl p-6 sm:p-7 hover:shadow-lg hover:border-accent/60 hover:-translate-y-1 transition-all">
            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Wifi className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-heading text-xl font-bold text-foreground">Richiedi una prescrizione online</p>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">Senza venire in studio — attivo lun–ven 08:30–12:30</p>
            </div>
            <div className="shrink-0 bg-accent/10 rounded-full p-2 group-hover:bg-accent/20 transition-colors">
              <ArrowRight className="w-6 h-6 text-accent group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* ── SERVIZI ── */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-heading text-2xl font-bold text-foreground">I Nostri Servizi</h3>
            <span className="text-sm text-muted-foreground hidden sm:block">Prenota in pochi secondi</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </section>

        {/* ── APPUNTAMENTI + PRESCRIZIONI (doppio banner) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/storico" className="group block">
            <div className="flex items-center gap-4 bg-card border border-border/60 rounded-2xl p-5 hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 transition-all h-full">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">I Tuoi Appuntamenti</p>
                <p className="text-sm text-muted-foreground mt-0.5">Visualizza e gestisci le prenotazioni</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          </Link>
          <Link to="/storico-prescrizioni" className="group block">
            <div className="flex items-center gap-4 bg-card border border-border/60 rounded-2xl p-5 hover:shadow-md hover:border-accent/30 hover:-translate-y-0.5 transition-all h-full">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">Le Tue Prescrizioni</p>
                <p className="text-sm text-muted-foreground mt-0.5">Storico richieste e stato attuale</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          </Link>
        </div>

        {/* ── ORARI + NOTE ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScheduleTable />
          <div className="bg-card rounded-2xl border border-border/60 shadow-sm p-6">
            <h4 className="font-heading text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" /> Note Importanti
            </h4>
            <ul className="space-y-3">
              {[
                { icon: AlertCircle, color: "text-amber-500 bg-amber-50 border-amber-100", text: <>Prescrizioni <strong>in presenza</strong>: slot ogni 10 min, solo in orario di apertura</> },
                { icon: Globe, color: "text-accent bg-accent/10 border-accent/20", text: <>Prescrizioni <strong>online</strong>: lun–ven dalle 08:30 alle 12:30</> },
                { icon: Moon, color: "text-slate-500 bg-slate-50 border-slate-200", text: <>Sabato e domenica lo studio è <strong>chiuso</strong></> },
                { icon: Stethoscope, color: "text-primary bg-primary/10 border-primary/20", text: <>Il numero di visite per giorno varia in base all'<strong>orario di apertura</strong> giornaliero</> },
              ].map(({ icon: NoteIcon, color, text }, i) => (
                <li key={i} className={`flex items-start gap-3 text-sm text-foreground rounded-xl border p-3 ${color}`}>
                  <NoteIcon className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── PERCHÉ SCEGLIERCI ── */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 rounded-3xl p-8 sm:p-10">
          <h3 className="font-heading text-2xl font-bold text-foreground text-center mb-8">
            Perché scegliere il nostro studio
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "Prenotazione istantanea",
                desc: "Prenota il tuo appuntamento in pochi secondi, 24 ore su 24, senza dover telefonare.",
              },
              {
                icon: Wifi,
                title: "Prescrizioni online",
                desc: "Richiedi rinnovi di farmaci o prescrizioni senza venire in studio — comodamente da casa.",
              },
              {
                icon: Heart,
                title: "Cura personalizzata",
                desc: "La Dott.ssa Eva Lo Greco segue ogni paziente con attenzione e continuità nel tempo.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-heading font-bold text-foreground mb-2">{title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── RECENSIONI ── */}
        <ReviewsSection />

        {/* ── FAQ ── */}
        <FaqSection />

        {/* ── LINK UTILI ── */}
        <section>
          <h3 className="font-heading text-xl font-bold text-foreground mb-4">Informazioni utili</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { to: "/guide-sanitarie", icon: BookOpen, label: "Guide Sanitarie", desc: "Articoli sulla salute" },
              { to: "/chi-siamo", icon: Info, label: "Chi Siamo", desc: "Lo studio" },
              { to: "/contatti", icon: Phone, label: "Contatti", desc: "Scrivici" },
              { to: "/privacy-policy", icon: Shield, label: "Privacy Policy", desc: "Dati personali" },
            ].map(({ to, icon: Icon, label, desc }) => (
              <Link to={to} key={to}>
                <div className="flex flex-col items-center gap-2 bg-card border border-border rounded-2xl p-4 hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 transition-all text-center cursor-pointer group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground leading-tight">{label}</span>
                  <span className="text-xs text-muted-foreground">{desc}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>

      <StaffPanel />
      <Footer />
    </div>
  );
}