import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Activity, Pill, FlaskConical, Stethoscope, Heart, Brain, Apple, Wind, Thermometer, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const ARTICLES = [
  {
    id: "prepararsi-visita",
    icon: Stethoscope,
    title: "Come prepararsi a una visita medica",
    summary: "Prepararsi correttamente a una visita medica è fondamentale per ottenere una diagnosi precisa e ridurre lo stress. Ecco cosa portare e come comunicare con il medico.",
    category: "Visite Mediche",
  },
  {
    id: "pressione-alta",
    icon: Activity,
    title: "Pressione alta: cosa fare nella vita quotidiana",
    summary: "La pressione alta è una condizione molto comune, soprattutto con l'avanzare dell'età. Consigli pratici per gestirla ogni giorno con alimentazione, sport e controlli regolari.",
    category: "Cuore e Circolazione",
  },
  {
    id: "esami-sangue",
    icon: FlaskConical,
    title: "Esami del sangue: guida semplice",
    summary: "Gli esami del sangue aiutano a controllare lo stato di salute generale. Ecco come prepararsi, cosa aspettarsi e come interpretare i risultati insieme al medico.",
    category: "Esami Diagnostici",
  },
  {
    id: "medico-base",
    icon: BookOpen,
    title: "Quando rivolgersi al medico di base",
    summary: "Il medico di base è il primo punto di riferimento per la salute. Scopri quando contattarlo, come prepararti alla visita e come comunicare al meglio i tuoi sintomi.",
    category: "Prevenzione",
  },
  {
    id: "farmaci-sicurezza",
    icon: Pill,
    title: "Farmaci: uso corretto e sicurezza",
    summary: "L'uso corretto dei farmaci è fondamentale per evitare rischi. Consigli su dosi, interazioni, conservazione e cosa evitare assolutamente.",
    category: "Farmaci",
  },
  {
    id: "colesterolo",
    icon: Heart,
    title: "Colesterolo alto: cause, rischi e come ridurlo",
    summary: "Il colesterolo alto è uno dei principali fattori di rischio cardiovascolare. Scopri le cause, i valori di riferimento e le abitudini quotidiane che fanno la differenza.",
    category: "Cuore e Circolazione",
  },
  {
    id: "diabete-prevenzione",
    icon: Apple,
    title: "Diabete di tipo 2: prevenzione e stile di vita",
    summary: "Il diabete di tipo 2 spesso si può prevenire o ritardare con semplici cambiamenti nello stile di vita. Alimentazione, attività fisica e controlli regolari sono fondamentali.",
    category: "Prevenzione",
  },
  {
    id: "stress-salute",
    icon: Brain,
    title: "Stress e salute: come il corpo reagisce e cosa fare",
    summary: "Lo stress cronico può influenzare negativamente il sistema immunitario, il cuore e il benessere generale. Riconoscere i segnali e imparare a gestirlo è essenziale.",
    category: "Benessere",
  },
  {
    id: "influenza-raffreddore",
    icon: Thermometer,
    title: "Influenza e raffreddore: differenze e come curarsi",
    summary: "Spesso confuse, influenza e raffreddore sono malattie diverse. Ecco come riconoscerle, curarle correttamente e sapere quando è necessario il medico.",
    category: "Malattie Comuni",
  },
  {
    id: "apnee-notturne",
    icon: Wind,
    title: "Apnee notturne: sintomi, rischi e cosa fare",
    summary: "Le apnee notturne sono un disturbo del sonno spesso sottovalutato. Ronzii, stanchezza diurna e mal di testa mattutini possono essere i primi segnali da non ignorare.",
    category: "Sonno e Respiro",
  },
];

const CATEGORIES = ["Tutte", ...Array.from(new Set(ARTICLES.map(a => a.category)))];

export default function GuideSanitarie() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tutte");

  const filtered = ARTICLES.filter(a => {
    const matchCat = selectedCategory === "Tutte" || a.category === selectedCategory;
    const matchSearch = search === "" ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center gap-4">
          <Link to="/" className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2 text-base font-medium">
            <ArrowLeft className="w-5 h-5" />
            Torna alla Home
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Titolo */}
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-8 h-8 text-primary" />
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Guide Sanitarie
          </h1>
        </div>
        <p className="text-lg text-muted-foreground mb-3 leading-relaxed">
          Articoli informativi su salute, benessere e prevenzione, scritti in modo semplice e chiaro per i nostri pazienti.
        </p>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-8 text-sm text-amber-900 leading-relaxed">
          ⚠️ <strong>Disclaimer medico:</strong> Le informazioni presenti in questa sezione hanno scopo puramente informativo e non sostituiscono in alcun modo il parere, la diagnosi o la terapia del proprio medico di fiducia.
        </div>

        {/* Ricerca */}
        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cerca argomento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-11"
          />
        </div>

        {/* Filtri categoria */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articoli */}
        <div className="space-y-5">
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-10">Nessun articolo trovato.</p>
          )}
          {filtered.map((article) => {
            const Icon = article.icon;
            return (
              <Link
                key={article.id}
                to={`/guide-sanitarie/${article.id}`}
                className="block bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide mb-1 block">{article.category}</span>
                    <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer links */}
        <div className="mt-14 pt-6 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link to="/chi-siamo" className="hover:text-primary transition-colors">Chi siamo</Link>
          <Link to="/contatti" className="hover:text-primary transition-colors">Contatti</Link>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}