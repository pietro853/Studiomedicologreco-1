import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";

export default function Contatti() {
  const [form, setForm] = useState({ nome: "", email: "", messaggio: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.messaggio) return;
    setLoading(true);
    await base44.integrations.Core.SendEmail({
      to: "studiomedicologreco@gmail.com",
      subject: `Messaggio dal sito - ${form.nome}`,
      body: `Nome: ${form.nome}\nEmail: ${form.email}\n\nMessaggio:\n${form.messaggio}`,
    });
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-5">
          <Link to="/" className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2 text-base font-medium">
            <ArrowLeft className="w-5 h-5" />
            Torna alla Home
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-6">
          <Mail className="w-8 h-8 text-primary" />
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Contatti
          </h1>
        </div>

        {/* Info contatti */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-foreground mb-1">Indirizzo</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Viale Europa 1/a, Teano (CE)
              </p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
            <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-foreground mb-1">Email</p>
              <a
                href="mailto:evalogreco@gmail.com"
                className="text-base text-primary hover:underline"
              >
                evalogreco@gmail.com
              </a>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 sm:col-span-2">
            <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-foreground mb-1">Orari di apertura</p>
              <p className="text-base text-muted-foreground">Lunedì: 14:00 – 17:00</p>
              <p className="text-base text-muted-foreground">Martedì: 09:00 – 11:30</p>
              <p className="text-base text-muted-foreground">Mercoledì: 17:00 – 20:00</p>
              <p className="text-base text-muted-foreground">Giovedì: 09:00 – 11:30</p>
              <p className="text-base text-muted-foreground">Venerdì: 09:00 – 11:30</p>
              <p className="text-base text-muted-foreground mt-2">Sabato e Domenica: chiuso</p>
            </div>
          </div>
        </div>

        {/* Modulo contatto */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-foreground mb-6">
            Invia un messaggio
          </h2>

          {sent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xl font-semibold text-foreground mb-2">Messaggio inviato!</p>
              <p className="text-muted-foreground">Risponderemo il prima possibile.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-base font-medium text-foreground mb-2">Nome e Cognome *</label>
                <Input
                  placeholder="Es. Mario Rossi"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="h-12 text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-base font-medium text-foreground mb-2">Indirizzo Email *</label>
                <Input
                  type="email"
                  placeholder="Es. mario.rossi@email.it"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-12 text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-base font-medium text-foreground mb-2">Messaggio *</label>
                <textarea
                  placeholder="Scrivi qui il tuo messaggio..."
                  value={form.messaggio}
                  onChange={(e) => setForm({ ...form, messaggio: e.target.value })}
                  rows={5}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto text-base h-12 px-8">
                {loading ? "Invio in corso..." : "Invia Messaggio"}
              </Button>
            </form>
          )}
        </div>

        {/* Footer links */}
        <div className="mt-14 pt-6 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link to="/guide-sanitarie" className="hover:text-primary transition-colors">Guide Sanitarie</Link>
          <Link to="/chi-siamo" className="hover:text-primary transition-colors">Chi siamo</Link>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}