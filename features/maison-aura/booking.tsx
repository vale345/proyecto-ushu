import { useState, type FormEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { availableTimes, calendarDate, localize, treatments, type Language } from "./content";

export default function Booking({ language, treatment, setTreatment }: { language: Language; treatment: string; setTreatment: (id: string) => void }) {
  const t = (en: string, es: string) => localize([en, es], language);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [confirmation, setConfirmation] = useState<{ id: string; date: string; time: string }>();
  const [invalid, setInvalid] = useState(false);
  const times = date ? availableTimes(date, treatments.find((item) => item.id === treatment)?.duration ?? 0) : [];
  const chosenTime = times.includes(time) ? time : "";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!String(new FormData(form).get("name")).trim() || !availableTimes(date, treatments.find((item) => item.id === treatment)?.duration ?? 0).includes(chosenTime)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setConfirmation({ id: treatment, date, time: chosenTime });
    form.reset();
    setTreatment("");
    setDate("");
    setTime("");
  }

  return <form className="ma-book-form" onSubmit={submit}>
    <div className="ma-fields">
      <label>{t("Full name", "Nombre completo")}<input name="name" autoComplete="name" required maxLength={100} placeholder={t("Your name", "Tu nombre")} /></label>
      <label>{t("Email address", "Correo electrónico")}<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
      <label className="ma-span">{t("Treatment", "Tratamiento")}<span className="ma-select"><select required value={treatment} onChange={(event) => { setTreatment(event.target.value); setTime(""); }}>
        <option value="">{t("Select a treatment", "Elige un tratamiento")}</option>
        {treatments.map((item) => <option key={item.id} value={item.id}>{localize(item.name, language)} · US${item.price}</option>)}
      </select><ChevronDown size={16} aria-hidden /></span></label>
      <label>{t("Preferred date", "Fecha preferida")}<input required type="date" min={calendarDate()} value={date} onChange={(event) => { setDate(event.target.value); setTime(""); }} /></label>
      <label>{t("Preferred time", "Horario preferido")}<span className="ma-select"><select required disabled={!times.length} value={chosenTime} onChange={(event) => setTime(event.target.value)} aria-describedby="ma-slot-note">
        <option value="">{t("Select a time", "Elige un horario")}</option>
        {times.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
      </select><ChevronDown size={16} aria-hidden /></span></label>
    </div>
    <p className="ma-form-note" id="ma-slot-note">{date && treatment && !times.length ? t("No times available. Try another date.", "No hay horarios disponibles. Prueba otra fecha.") : t("Tuesday–Saturday · Times shown in your device’s time zone.", "Martes a sábado · Horarios en la zona horaria de tu dispositivo.")}</p>
    <button className="ma-button" type="submit">{t("Request appointment", "Solicitar turno")}</button>
    {invalid && <p role="alert">{t("Enter your name and choose an available time.", "Introduce tu nombre y elige un horario disponible.")}</p>}
    <div role="status" className="ma-confirmation">{confirmation && <>
      <p><Check size={18} aria-hidden />{t("Demo request confirmed", "Solicitud de demostración confirmada")}</p>
      <span>{localize(treatments.find((item) => item.id === confirmation.id)!.name, language)} · {new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(confirmation.date + "T12:00:00"))} · {confirmation.time}</span>
    </>}</div>
  </form>;
}