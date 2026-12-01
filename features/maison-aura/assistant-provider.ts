import { localize, studioHours, treatments, type Language } from "./content";

export type Message = { role: "user" | "assistant"; text: string };
export type AssistantProvider = (input: { message: string; history: readonly Message[]; language: Language }) => Promise<string>;

export const studioAssistant: AssistantProvider = async ({ message, history, language }) => {
  const text = message.toLowerCase();
  const previous = history.findLast((item) => item.role === "user" && treatments.some((treatment) => treatment.terms.test(item.text.toLowerCase())))?.text.toLowerCase() ?? "";
  const mentioned = treatments.filter((item) => item.terms.test(text));
  const followUp = /price|cost|much|long|duration|last|precio|cuesta|cuánto|cuanto|duración|dura|minute|minuto/.test(text);
  const selected = mentioned.length ? mentioned : followUp ? treatments.filter((item) => item.terms.test(previous)) : [];
  const listing = /service|treatment|price|cost|much|servicio|tratamiento|precio|cuesta/.test(text);
  const parts: string[] = [];
  if (selected.length || listing) {
    parts.push(...(selected.length ? selected : treatments).map((item) =>
      localize(item.name, language) + " · " + item.duration + " min · US$" + item.price + ". " + localize(item.description, language)));
  }
  if (/hour|time|open|close|week|availability|hora|horario|abre|cierra|disponib/.test(text)) parts.push(localize(studioHours, language) + ".");
  if (/book|appoint|reserv|turno|cita/.test(text)) parts.push(localize(["Use the booking form to choose your treatment, date and time. Requests are simulated.", "Usa el formulario para elegir tratamiento, fecha y horario. Las solicitudes son simuladas."], language));
  return parts.join("\n\n") || localize(["I can help with treatments, prices, opening hours and demo bookings. Try asking about the Signature Facial.", "Puedo ayudarte con tratamientos, precios, horarios y reservas de demostración. Prueba preguntando por el Facial Signature."], language);
};