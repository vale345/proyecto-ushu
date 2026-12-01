"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { MessageCircle, QrCode, Send, X } from "lucide-react";
import { base, say, type Language } from "./data";
import { localAssistant, type Exchange } from "./assistant";

export function LanguageButton({ language, change }: { language: Language; change: (language: Language) => void }) {
  return <button className="of-lang" type="button" onClick={() => change(language === "en" ? "es" : "en")}
    aria-label={say(language, ["Switch to Spanish", "Cambiar a inglés"])}>{language === "en" ? "ES" : "EN"}</button>;
}

export function Qr({ language }: { language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState("");
  const [failed, setFailed] = useState(false);
  const [url, setUrl] = useState("");
  const t = (en: string, es: string) => say(language, [en, es]);
  async function open() {
    const address = new URL(base + "/menu" + (language === "es" ? "?lang=es" : ""), window.location.origin).href;
    setUrl(address);
    setImage("");
    setFailed(false);
    dialog.current?.showModal();
    try {
      const qr = await import("qrcode");
      setImage(await qr.toDataURL(address, {width: 272, margin: 4, errorCorrectionLevel: "M"}));
    } catch { setFailed(true); }
  }
  return <>
    <button type="button" className="of-link of-qr-action" onClick={() => void open()}><QrCode size={19} aria-hidden />{t("Show menu QR", "Ver QR del menú")}</button>
    <dialog className="of-qr" ref={dialog} aria-labelledby="of-qr-title">
      <form method="dialog"><button type="submit" className="of-icon" aria-label={t("Close QR", "Cerrar QR")}><X size={21} /></button></form>
      <h2 id="of-qr-title">{t("Scan the menu", "Escanea el menú")}</h2>
      {image ? <Image src={image} unoptimized width={272} height={272} alt={t("QR code for the digital menu", "Código QR del menú digital")} /> :
        <p role="status">{failed ? t("Could not create the QR code. Use the menu link below.", "No se pudo crear el QR. Usa el enlace al menú.") : t("Generating QR code…", "Generando el código QR…")}</p>}
      <a className="of-link" href={url || base + "/menu"}>{t("Open digital menu", "Abrir menú digital")}</a>
    </dialog>
  </>;
}

export function Assistant({language}: {language: Language}) {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Exchange[]>([]);
  const [pending, setPending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = (en:string, es:string) => say(language, [en,es]);
  function close() { setOpen(false); trigger.current?.focus(); }
  async function ask(question: string) {
    if (!question.trim() || pending) return;
    setPending(true);
    try {
      const result = await localAssistant({question, history, language});
      setHistory((current) => [...current, {question, ...result}]);
    } catch {
      setHistory((current) => [...current, {question, reply: {text: t("Please try again.", "Inténtalo de nuevo.")}}]);
    } finally { setPending(false); }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (input.current) { void ask(input.current.value); input.current.value = ""; }
  }
  return <aside className="of-assistant" onKeyDown={(event) => { if (open && event.key === "Escape") close(); }}>
    {open && <section className="of-chat" id="of-assistant-panel" aria-label={t("Dining assistant","Asistente gastronómico")}>
      <header><div><strong>Oliva &amp; Fuego</strong><small>{t("Dining assistant · Demo", "Asistente gastronómico · Demo")}</small></div>
        <button type="button" autoFocus className="of-icon" onClick={close} aria-label={t("Close assistant", "Cerrar asistente")}><X size={20} /></button></header>
      <div className="of-chat-log" role="log" aria-label={t("Conversation", "Conversación")} ref={(element) => { if(element) element.scrollTop = element.scrollHeight; }}>
        <p>{t("Welcome. Ask me about the menu or planning a visit.", "Te damos la bienvenida. Pregunta por la carta o cómo planear tu visita.")}</p>
        {history.map((exchange, index) => <div className="of-exchange" key={index}>
          <p className="of-chat-question">{exchange.question}</p><p>{exchange.reply.text}</p>
          {exchange.reply.links?.map((link) => <a key={link} className="of-link" href={link === "booking" ? "#booking" : base + "/menu" + (language === "es" ? "?lang=es" : "")} onClick={close}>
            {link === "booking" ? t("Reserve a table","Reservar una mesa") : t("Digital menu","Menú digital")}
          </a>)}
        </div>)}
        {pending && <p>{t("One moment…","Un momento…")}</p>}
      </div>
      <div className="of-prompts">{[t("Chef recommendations","Recomendaciones del chef"),t("Vegan options","Opciones veganas"),t("Opening hours","Horarios")].map((prompt) => <button type="button" disabled={pending} onClick={() => void ask(prompt)} key={prompt}>{prompt}</button>)}</div>
      <form onSubmit={submit}><input ref={input} maxLength={260} aria-label={t("Your message","Tu mensaje")} placeholder={t("Ask about the menu…","Pregunta sobre la carta…")} /><button type="submit" className="of-icon" disabled={pending} aria-label={t("Send message","Enviar mensaje")}><Send size={19} /></button></form>
    </section>}
    <button type="button" ref={trigger} className="of-launch" onClick={() => open ? close() : setOpen(true)} aria-expanded={open}
      aria-controls={open ? "of-assistant-panel" : undefined} aria-label={open ? t("Close assistant","Cerrar asistente") : t("Open dining assistant","Abrir asistente gastronómico")}>
      {open ? <X size={23} /> : <MessageCircle size={23} />}
    </button>
  </aside>;
}
