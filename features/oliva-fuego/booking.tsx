"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { bookingNotice, bookingSlots, dateKey, hours, partyLimit, say, tables, type Language } from "./data";

const empty = { date: "", time: "", party: "2", name: "", email: "", table: "any", requests: "" };
type Request = typeof empty;
export default function Booking({ language }: { language: Language }) {
  const [value, setValue] = useState(empty);
  const [stage, setStage] = useState<"edit" | "review" | "done">("edit");
  const [error, setError] = useState(false);
  const t = (en: string, es: string) => say(language, [en, es]);
  const slots = bookingSlots(value.date);
  function field(key: keyof Request, next: string) {
    setError(false);
    setValue((current) => ({ ...current, [key]: next, ...(key === "date" ? { time: "" } : {}) }));
  }
  function valid() {
    const count = Number(value.party);
    return !!value.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim()) &&
      Number.isInteger(count) && count >= 1 && count <= partyLimit && Object.hasOwn(tables, value.table) &&
      bookingSlots(value.date).includes(value.time);
  }
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid()) { setError(true); return; }
    setStage("review");
  }
  function confirm() {
    if (!valid()) { setStage("edit"); setError(true); return; }
    setStage("done");
  }
  const displayedDate = value.date ? new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(value.date + "T12:00:00")) : "";
  const formError = error && <p className="of-error" role="alert">{t("Check your name, email and available date and time.", "Revisa el nombre, el correo y elige una fecha y hora disponibles.")}</p>;

  return <div className="of-book-card">
    {stage === "edit" ? <form onSubmit={review}>
      <div className="of-form-grid">
        <label>{t("Date", "Fecha")}<input type="date" required min={dateKey()} suppressHydrationWarning value={value.date} onChange={(event) => field("date", event.target.value)} /></label>
        <label>{t("Time", "Horario")}<select required disabled={!slots.length} value={slots.includes(value.time) ? value.time : ""} onChange={(event) => field("time", event.target.value)}>
          <option value="">{t("Select time", "Elige un horario")}</option>{slots.map((slot) => <option key={slot}>{slot}</option>)}
        </select></label>
        {value.date && !slots.length && <p className="of-span of-note" role="status">{t("No demo times for this date. Try another day.", "No hay horarios de demostración para esta fecha. Elige otro día.")}</p>}
        <label>{t("Guests", "Comensales")}<select value={value.party} onChange={(event) => field("party", event.target.value)}>{Array.from({length:partyLimit}, (_, index) => <option key={index + 1}>{index + 1}</option>)}</select></label>
        <label>{t("Table preference", "Preferencia de mesa")}<select value={value.table} onChange={(event) => field("table", event.target.value)}>{Object.entries(tables).map(([key, copy]) => <option key={key} value={key}>{say(language, copy)}</option>)}</select></label>
        <label>{t("Full name", "Nombre completo")}<input autoComplete="name" value={value.name} onChange={(event) => field("name", event.target.value)} required maxLength={100} /></label>
        <label>{t("Email", "Correo electrónico")}<input type="email" autoComplete="email" value={value.email} onChange={(event) => field("email", event.target.value)} required maxLength={254} /></label>
        <label className="of-span">{t("Special requests (optional)", "Solicitudes especiales (opcional)")}<textarea rows={3} value={value.requests} onChange={(event) => field("requests", event.target.value)} maxLength={350} /></label>
      </div>
      <p className="of-note">{t("Times use your device’s time zone. Last seating at 21:00.", "Los horarios usan la zona horaria de tu dispositivo. Último turno a las 21:00.")}</p>
      {formError}<button className="of-btn" type="submit">{t("Review request", "Revisar solicitud")}</button>
    </form> : <div aria-live="polite">
      <h3>{stage === "review" ? t("Review your table", "Revisa tu reserva") : t("Demo reservation confirmed", "Reserva de demostración confirmada")}</h3>
      {stage === "done" && <CheckCircle2 className="of-check" size={30} aria-hidden />}
      <dl className="of-summary">
        <div><dt>{t("Date and time", "Fecha y horario")}</dt><dd>{displayedDate} · {value.time}</dd></div>
        <div><dt>{t("Guests", "Comensales")}</dt><dd>{value.party}</dd></div>
        <div><dt>{t("Name and email", "Nombre y correo")}</dt><dd>{value.name.trim()} · {value.email.trim()}</dd></div>
        <div><dt>{t("Table preference", "Preferencia de mesa")}</dt><dd>{say(language, tables[value.table as keyof typeof tables])}</dd></div>
        {value.requests.trim() && <div><dt>{t("Special requests", "Solicitudes especiales")}</dt><dd>{value.requests.trim()}</dd></div>}
      </dl>
      {stage === "review" ? <div className="of-actions">
        <button type="button" className="of-btn" onClick={confirm}>{t("Confirm demo request", "Confirmar solicitud de demo")}</button>
        <button type="button" className="of-link" onClick={() => setStage("edit")}>{t("Edit details", "Editar datos")}</button>
      </div> : <button type="button" className="of-link" onClick={() => { setValue(empty); setStage("edit"); }}>{t("Start another request", "Iniciar otra solicitud")}</button>}
    </div>}
    <p className="of-note">{say(language, bookingNotice)} {say(language, hours)}.</p>
  </div>;
}
