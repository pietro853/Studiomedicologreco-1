import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import MessageBubble from "@/components/chat/MessageBubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, Loader2, MessageCircle, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";

export default function AssistanteChat() {
  const { isAuthenticated, navigateToLogin } = useAuth();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [initError, setInitError] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    const init = async () => {
      try {
        const conv = await base44.agents.createConversation({
          agent_name: "booking_assistant",
          metadata: { name: "Nuova conversazione" },
        });
        setConversation(conv);
      } catch (e) {
        console.error("Errore inizializzazione assistente:", e);
        setInitError(true);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [isAuthenticated]);

  useEffect(() => {
    if (!conversation?.id) return;
    const unsub = base44.agents.subscribeToConversation(conversation.id, (data) => {
      setMessages(data.messages || []);
    });
    return unsub;
  }, [conversation?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !conversation || sending) return;
    const text = input.trim();
    setInput("");
    setSending(true);
    await base44.agents.addMessage(conversation, { role: "user", content: text });
    setSending(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isTyping = messages.length > 0 && messages[messages.length - 1]?.role === "user";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col max-w-2xl w-full mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-5 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Torna alla Home
        </Link>

        {/* Title */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
            <MessageCircle className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-foreground">Assistente Prenotazioni</h2>
            <p className="text-sm text-muted-foreground">Scrivi per prenotare, spostare o cancellare un appuntamento</p>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 bg-card border border-border rounded-2xl shadow-md flex flex-col overflow-hidden" style={{ minHeight: "400px", maxHeight: "60vh" }}>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loading && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}

            {!loading && !isAuthenticated && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8 px-4">
                <LogIn className="w-10 h-10 text-primary/50" />
                <div>
                  <p className="font-medium text-foreground mb-1">Accesso richiesto</p>
                  <p className="text-sm text-muted-foreground">Per usare l'assistente è necessario essere registrati.</p>
                </div>
                <Button onClick={navigateToLogin} className="gap-2">
                  <LogIn className="w-4 h-4" /> Accedi
                </Button>
              </div>
            )}

            {!loading && initError && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3 py-8">
                <p className="text-destructive text-sm">Errore nel caricamento dell'assistente. Ricaricare la pagina.</p>
                <Button variant="outline" onClick={() => window.location.reload()}>Ricarica</Button>
              </div>
            )}

            {!loading && messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3 py-8">
                <MessageCircle className="w-12 h-12 text-primary/30" />
                <p className="text-muted-foreground text-sm max-w-xs">
                  Salve! Come posso aiutarla?<br />
                  Scriva per prenotare o gestire un appuntamento.
                </p>
                <div className="grid grid-cols-1 gap-2 mt-2 w-full max-w-xs">
                  {[
                    "Voglio prenotare una visita",
                    "Devo spostare il mio appuntamento",
                    "Voglio cancellare una prenotazione",
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setInput(s)}
                      className="text-sm text-left px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}

            {(sending || isTyping) && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="text-primary-foreground text-xs font-bold">AI</span>
                </div>
                <div className="bg-card border border-border rounded-2xl px-4 py-3 shadow-sm">
                  <div className="flex gap-1.5 items-center h-5">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-3 flex gap-2 bg-background/50">
            <Input
              placeholder="Scrivi qui il suo messaggio..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={sending || loading}
              className="text-base py-5"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || sending || loading}
              className="px-4 py-5 shrink-0"
            >
              {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}