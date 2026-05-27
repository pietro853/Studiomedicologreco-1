import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle2, Bell, Wifi, CalendarOff, Megaphone, Lock, LogOut,
  Calendar, Pill, Users, TrendingUp, Clock, AlertTriangle, RefreshCw
} from "lucide-react";
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns";

const STAFF_PASSWORD = "190910";
const SESSION_KEY = "staff_panel_auth";

export default function StaffPanel() {
  const [inputPassword, setInputPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(() => {
    try { return sessionStorage.getItem(SESSION_KEY) === "true"; } catch { return false; }
  });

  function handleLogin() {
    if (inputPassword === STAFF_PASSWORD) {
      try { sessionStorage.setItem(SESSION_KEY, "true"); } catch {}
      setLoggedIn(true);
      setError("");
    } else {
      setError("Password errata. Solo il personale dello studio può accedere.");
    }
  }

  function handleLogout() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
    setLoggedIn(false);
    setInputPassword("");
  }

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto mt-10 mb-6">
        <Card className="shadow-lg border-border/60">
          <CardHeader className="text-center pb-2">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-7 h-7 text-primary" />
            </div>
            <CardTitle className="font-heading text-xl">Area Riservata Staff</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Inserisci la password per accedere</p>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <Input
              type="password"
              placeholder="Password"
              value={inputPassword}
              onChange={(e) => setInputPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="text-base py-5 text-center tracking-widest"
            />
            {error && (
              <p className="text-sm text-destructive flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
              </p>
            )}
            <Button className="w-full py-5" onClick={handleLogin}>
              Accedi
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <StaffDashboard staffName="Staff" onLogout={handleLogout} />;
}

function StaffDashboard({ staffName, onLogout }) {
  const today = new Date();
  const todayStr = format(today, "yyyy-MM-dd");
  const weekStart = format(startOfWeek(today, { weekStartsOn: 1 }), "yyyy-MM-dd");
  const weekEnd = format(endOfWeek(today, { weekStartsOn: 1 }), "yyyy-MM-dd");
  const monthStart = format(startOfMonth(today), "yyyy-MM-dd");
  const monthEnd = format(endOfMonth(today), "yyyy-MM-dd");

  const { data: allAppointments = [], refetch: refetchAppts } = useQuery({
    queryKey: ["staff-appointments"],
    queryFn: () => base44.entities.Appointment.list("-date", 500),
  });

  const { data: allPrescriptions = [], refetch: refetchPrescriptions } = useQuery({
    queryKey: ["staff-prescriptions"],
    queryFn: () => base44.entities.PrescriptionRequest.list("-date", 500),
  });

  const [refreshing, setRefreshing] = useState(false);

  async function handleRefresh() {
    setRefreshing(true);
    await Promise.all([refetchAppts(), refetchPrescriptions()]);
    setRefreshing(false);
  }

  const todayAppts = allAppointments.filter(a => a.date === todayStr && a.status !== "cancellato");
  const weekAppts = allAppointments.filter(a => a.date >= weekStart && a.date <= weekEnd && a.status !== "cancellato");
  const monthAppts = allAppointments.filter(a => a.date >= monthStart && a.date <= monthEnd && a.status !== "cancellato");
  const pendingPrescriptions = allPrescriptions.filter(p => p.status === "in_attesa");
  const weekPrescriptions = allPrescriptions.filter(p => p.date >= weekStart && p.date <= weekEnd);

  const doctorStats = ["Eva Lo Greco", "Stanza 2 (visite)", "Stanza 3 (prescrizioni)"].map(name => ({
    name,
    today: allAppointments.filter(a => a.doctor === name && a.date === todayStr && a.status !== "cancellato").length,
    month: allAppointments.filter(a => a.doctor === name && a.date >= monthStart && a.date <= monthEnd && a.status !== "cancellato").length,
  }));

  return (
    <div className="mb-10 mt-8 max-w-5xl mx-auto px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-2xl font-bold text-foreground">
            👋 Ciao, {staffName}
          </h3>
          <p className="text-sm text-muted-foreground">Pannello Staff — {format(today, "EEEE d MMMM yyyy")}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 mr-1 ${refreshing ? "animate-spin" : ""}`} />
            Aggiorna
          </Button>
          <Button variant="ghost" size="sm" onClick={onLogout} className="text-muted-foreground">
            <LogOut className="w-4 h-4 mr-1" /> Esci
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Calendar className="w-5 h-5 text-primary" />} label="Oggi" value={todayAppts.length} sub="appuntamenti" color="bg-primary/10" />
        <StatCard icon={<TrendingUp className="w-5 h-5 text-accent" />} label="Questa settimana" value={weekAppts.length} sub="appuntamenti" color="bg-accent/10" />
        <StatCard icon={<Users className="w-5 h-5 text-chart-4" />} label="Questo mese" value={monthAppts.length} sub="appuntamenti" color="bg-chart-4/10" />
        <StatCard icon={<Clock className="w-5 h-5 text-destructive" />} label="Prescrizioni" value={pendingPrescriptions.length} sub="in attesa" color="bg-destructive/10" />
      </div>

      {/* Doctor Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {doctorStats.map(d => (
          <Card key={d.name} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <p className="font-semibold text-foreground text-sm mb-2">{d.name}</p>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Oggi: <strong className="text-foreground">{d.today}</strong></span>
                <span className="text-muted-foreground">Mese: <strong className="text-foreground">{d.month}</strong></span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border/60 rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Azioni rapide</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <ActionButton to="/admin/verifica" icon={<CheckCircle2 className="w-5 h-5" />} label="Verifica prenotazioni" />
          <ActionButton to="/admin/prescrizioni" icon={<Wifi className="w-5 h-5" />} label="Prescrizioni online" badge={pendingPrescriptions.length} />
          <ActionButton to="/admin/blocchi" icon={<CalendarOff className="w-5 h-5" />} label="Blocco disponibilità" />
          <ActionButton to="/admin/promemoria" icon={<Bell className="w-5 h-5" />} label="Promemoria" />
          <ActionButton to="/bacheca" icon={<Megaphone className="w-5 h-5" />} label="Bacheca annunci" />
          <ActionButton to="/assistente" icon={<Pill className="w-5 h-5" />} label="Assistente AI" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub, color }) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardContent className="p-4">
        <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center mb-3`}>
          {icon}
        </div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{sub}</p>
        <p className="text-xs font-medium text-foreground mt-0.5">{label}</p>
      </CardContent>
    </Card>
  );
}

function ActionButton({ to, icon, label, badge }) {
  return (
    <Link to={to}>
      <div className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer relative">
        <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground shrink-0">
          {icon}
        </div>
        <span className="text-sm font-medium text-foreground leading-tight">{label}</span>
        {badge > 0 && (
          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center font-bold">
            {badge}
          </span>
        )}
      </div>
    </Link>
  );
}