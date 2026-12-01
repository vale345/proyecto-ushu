export type Language = "en" | "es";
export type Localized = readonly [string, string];
export const localize = (value: Localized, language: Language) => value[language === "en" ? 0 : 1];

export const treatments = [
  { id: "facial", name: ["The Signature Facial", "Facial Signature"], description: ["A tailored cleanse, gentle exfoliation and facial massage finished with a hydrating mask.", "Limpieza personalizada, exfoliación suave y masaje facial con una mascarilla hidratante."], duration: 60, price: 120, image: "hero", terms: /facial|face|skin|rostro|piel/ },
  { id: "massage", name: ["Restorative Massage", "Masaje restaurador"], description: ["Slow, deliberate bodywork to ease everyday tension, with pressure adjusted to your preference.", "Maniobras lentas para aliviar la tensión cotidiana, con una presión adaptada a tus preferencias."], duration: 75, price: 145, image: "body", terms: /massage|masaje|tensión|tension/ },
  { id: "ritual", name: ["The Body Ritual", "Ritual corporal"], description: ["A botanical body polish, warm towels and a nourishing oil finish.", "Exfoliación corporal botánica, toallas tibias y un acabado con aceite nutritivo."], duration: 90, price: 165, image: "studio", terms: /ritual|body|corporal|exfolia/ },
] as const;

export const professionals = [
  { name: "Sophie Laurent", image: "sophie-laurent", role: ["Facial specialist", "Especialista en faciales"], description: ["Sophie builds each facial around how your skin feels that day.", "Sophie adapta cada facial a cómo se siente tu piel ese día."] },
  { name: "Maya Chen", image: "maya-chen", role: ["Massage and body therapist", "Terapeuta de masaje y cuidado corporal"], description: ["Maya uses slow, attentive touch and tailors each session to your preferred pressure.", "Maya trabaja con maniobras lentas y adapta cada sesión a la presión que prefieras."] },
] as const;

export const hours = { open: 10, close: 19, firstDay: 2, lastDay: 6 };
export const studioHours = ["Tuesday–Saturday, 10:00–19:00", "Martes a sábado, 10:00–19:00"] as const;
export const faqs: readonly { question: Localized; answer: Localized }[] = [
  { question: ["When is the studio open?", "¿Cuándo abre el estudio?"], answer: studioHours },
  { question: ["How early should I arrive?", "¿Con cuánta anticipación debo llegar?"], answer: ["Please arrive 10 minutes early for a brief consultation before your treatment.", "Te pedimos llegar 10 minutos antes para una breve consulta previa al tratamiento."] },
  { question: ["Can I request a treatment for sensitive skin?", "¿Puedo solicitar un tratamiento para piel sensible?"], answer: ["Mention any sensitivities during your consultation so your facial specialist can adapt the products and techniques.", "Comenta cualquier sensibilidad durante la consulta para que tu especialista pueda adaptar los productos y las técnicas."] },
  { question: ["Does my request confirm an appointment?", "¿Mi solicitud confirma un turno?"], answer: ["This is a fictional studio. The booking form shows a simulated confirmation and no appointment is created.", "Este estudio es ficticio. El formulario muestra una confirmación simulada y no genera un turno real."] },
];

export function calendarDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function availableTimes(date: string, duration: number, now = new Date()) {
  const day = new Date(date + "T12:00:00").getDay();
  const today = calendarDate(now);
  if (!date || !duration || date < today || !Number.isFinite(day) || day < hours.firstDay || day > hours.lastDay) return [];
  const times: string[] = [];
  const currentMinute = now.getHours() * 60 + now.getMinutes();
  for (let minute = hours.open * 60; minute + duration <= hours.close * 60; minute += 30) {
    if (date === today && minute <= currentMinute) continue;
    times.push(String(Math.floor(minute / 60)).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0"));
  }
  return times;
}