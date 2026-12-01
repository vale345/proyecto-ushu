import { useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { localize, type Language } from "./content";
import { studioAssistant, type Message } from "./assistant-provider";

export default function Chat({ language }: { language: Language }) {
  const t = (en: string, es: string) => localize([en, es], language);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  function close() { setOpen(false); launcher.current?.focus(); }
  async function ask(text: string) {
    const message = text.trim();
    if (!message || pending) return;
    const history = messages;
    setMessages([...history, { role: "user", text: message }]);
    setPending(true);
    try {
      const reply = await studioAssistant({ message, history, language });
      setMessages((current) => [...current, { role: "assistant", text: reply }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", text: t("Please try again.", "Inténtalo de nuevo.") }]);
    } finally { setPending(false); }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (input.current) { void ask(input.current.value); input.current.value = ""; }
  }

  return <aside className="ma-chat" onKeyDown={(event) => { if (open && event.key === "Escape") close(); }}>
    {open && <section id="ma-chat-panel" className="ma-chat-panel" aria-label={t("Studio assistant", "Asistente del estudio")}>
      <div className="ma-chat-head"><div><strong>Maison Aura</strong><small>{t("Studio assistant · Demo", "Asistente del estudio · Demo")}</small></div><button className="ma-icon" onClick={close} aria-label={t("Close assistant", "Cerrar asistente")} autoFocus><X size={21} /></button></div>
      <div className="ma-chat-log" role="log" aria-label={t("Conversation", "Conversación")} ref={(element) => { if (element) element.scrollTop = element.scrollHeight; }}>
        <p>{t("Welcome to Maison Aura. How can I help you plan your visit?", "Te damos la bienvenida a Maison Aura. ¿En qué puedo ayudarte?")}</p>
        {messages.map((message, index) => <p className={message.role} key={index}>{message.text}</p>)}
        {pending && <p>{t("One moment…", "Un momento…")}</p>}
      </div>
      <div className="ma-chat-prompts">{[t("Treatments & prices", "Tratamientos y precios"), t("Opening hours", "Horarios"), t("Book a visit", "Reservar turno")].map((prompt) => <button key={prompt} disabled={pending} onClick={() => void ask(prompt)}>{prompt}</button>)}</div>
      <form onSubmit={submit}><input ref={input} maxLength={300} aria-label={t("Your message", "Tu mensaje")} placeholder={t("Ask a question…", "Escribe tu consulta…")} /><button className="ma-icon" disabled={pending} aria-label={t("Send message", "Enviar mensaje")}><Send size={18} /></button></form>
    </section>}
    <button ref={launcher} className="ma-launcher" onClick={() => open ? close() : setOpen(true)} aria-expanded={open} aria-controls={open ? "ma-chat-panel" : undefined} aria-label={open ? t("Close assistant", "Cerrar asistente") : t("Open assistant", "Abrir asistente")}>{open ? <X size={24} /> : <MessageCircle size={24} strokeWidth={1.6} />}</button>
  </aside>;
}