import React, { useState } from "react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Pin, Plus, Trash2, Megaphone } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { format } from "date-fns";
import { it } from "date-fns/locale";

export default function Bacheca() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", is_pinned: false });

  const { data: announcements = [], isLoading } = useQuery({
    queryKey: ["announcements"],
    queryFn: () => base44.entities.Announcement.filter({ is_active: true }, "-created_date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Announcement.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
      setForm({ title: "", content: "", is_pinned: false });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Announcement.update(id, { is_active: false }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["announcements"] }),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    createMutation.mutate(form);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">Bacheca</h2>
              <p className="text-sm text-muted-foreground">Comunicazioni dello studio</p>
            </div>
          </div>
          {isAdmin && (
            <Button onClick={() => setShowForm(!showForm)} size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              Nuovo annuncio
            </Button>
          )}
        </div>

        {isAdmin && showForm && (
          <Card className="mb-6 border-primary/30">
            <CardContent className="p-5">
              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  placeholder="Titolo dell'annuncio"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <Textarea
                  placeholder="Testo dell'annuncio..."
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={4}
                />
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_pinned}
                      onChange={(e) => setForm({ ...form, is_pinned: e.target.checked })}
                      className="rounded"
                    />
                    In evidenza
                  </label>
                  <div className="flex gap-2 ml-auto">
                    <Button type="button" variant="outline" size="sm" onClick={() => setShowForm(false)}>Annulla</Button>
                    <Button type="submit" size="sm" disabled={createMutation.isPending}>Pubblica</Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-lg font-medium">Nessun annuncio al momento</p>
            <p className="text-sm mt-1">Gli aggiornamenti dello studio appariranno qui.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((ann) => (
              <Card key={ann.id} className={`border-border/60 shadow-sm ${ann.is_pinned ? "border-primary/40 bg-primary/5" : ""}`}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {ann.is_pinned && (
                          <Badge className="bg-primary/10 text-primary border-primary/20 gap-1 text-xs">
                            <Pin className="w-3 h-3" /> In evidenza
                          </Badge>
                        )}
                        <h3 className="font-semibold text-foreground">{ann.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">{ann.content}</p>
                      <p className="text-xs text-muted-foreground mt-3">
                        {format(new Date(ann.created_date), "d MMMM yyyy", { locale: it })}
                      </p>
                    </div>
                    {isAdmin && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive shrink-0"
                        onClick={() => deleteMutation.mutate(ann.id)}
                      >
                        <Trash2 className="w-4 h-4" />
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