import { allergyNotice, allergenText, bookingNotice, categories, diets, dishes, hours, partyLimit, say, type Category, type Dish, type Language } from "./data";

export type Reply = { text: string; links?: ("menu" | "booking")[] };
export type Exchange = { question: string; reply: Reply; topic?: string };
export type AssistantProvider = (input: { question: string; history: readonly Exchange[]; language: Language }) => Promise<{ reply: Reply; topic?: string }>;

const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const byId = (id: string) => dishes.find((dish) => dish.id === id);
const aliases: ReadonlyArray<[RegExp, string]> = [
  [/octopus|pulpo/, "octopus"], [/sea bream|dorada/, "bream"], [/pappardelle|mushroom|setas/, "pappardelle"],
  [/cauliflower|coliflor/, "cauliflower"], [/burrata/, "burrata"], [/sorbet/, "sorbet"],
  [/hummus/, "hummus"], [/rigatoni/, "rigatoni"], [/cordero|lamb/, "lamb"],
  [/vermentino|costa clara/, "white"], [/grenache|garnacha|piedra rosa/, "rose"], [/monastrell|ladera negra/, "red"], [/cava|brisa brut/, "sparkling"],
];
const categoryAliases: ReadonlyArray<[RegExp, Category]> = [
  [/starter|entrada/, "starters"], [/main|principal/, "mains"], [/pasta/, "pasta"],
  [/dessert|postre/, "desserts"], [/drink|bebida/, "drinks"], [/wine|vino/, "wine"],
];

export const localAssistant: AssistantProvider = async ({question, history, language}) => {
  const query = normalize(question);
  const t = (en: string, es: string) => say(language, [en, es]);
  const price = /price|cost|much|precio|cuesta|valor/.test(query);
  const allergy = /allerg|alerg|gluten|wheat|sesame|dairy|soya|sulfite|sulphite|sulfito|(?:tree )?nuts?\b|frutos secos|molusc|mollusc|leche|trigo|sesamo|\beggs?\b|huevo/.test(query);
  const recommendation = /recommend|recomiend|recomend|suggest|suger|signature|especialidad/.test(query);
  const isVegan = /vegan|plant.based/.test(query);
  const isVegetarian = /vegetarian/.test(query);
  const glutenFree = /gluten.free|sin gluten/.test(query);
  const category = categoryAliases.find(([pattern]) => pattern.test(query))?.[1];
  const named = dishes.find((dish) => dish.name.some((name) => query.includes(normalize(name)))) ??
    byId(aliases.find(([pattern]) => pattern.test(query))?.[1] ?? "");
  const lastTopic = history.findLast((exchange) => exchange.topic)?.topic;
  const explicitFollowUp = /\bit\b|what about it|ese plato|este plato|that dish|es vegan|es vegetarian/.test(query);
  const contextual = !category && (explicitFollowUp || (!isVegan && !isVegetarian && !glutenFree && (price || allergy)));
  const dish = named ?? (contextual && lastTopic ? byId(lastTopic) : undefined);
  const menu = (): Reply["links"] => ["menu"];
  const line = (item: Dish) => say(language, item.name) + " · USD " + item.price;
  if (dish) {
    const details = [line(dish) + ". " + say(language, dish.description)];
    if (allergy) details.push(t("Demo allergens: ", "Alérgenos de demo: ") + allergenText(dish, language) + ". " + say(language, allergyNotice));
    if (isVegan || isVegetarian || glutenFree) details.push(
      t("Dietary labels in the demo: ", "Etiquetas alimentarias de demo: ") +
      (dish.diets.length ? dish.diets.map((diet) => say(language, diets[diet])).join(", ") : t("none listed.", "ninguna indicada.")),
    );
    return { topic: dish.id, reply: { text: details.join("\n\n"), links: menu() } };
  }
  if (/guest|people|party|comensal|persona|grupo/.test(query)) {
    return { reply: { text: t("The demo form accepts 1–" + partyLimit + " guests. It shows eligible time slots after you pick a date.", "El formulario admite de 1 a " + partyLimit + " comensales y muestra horarios de demo al elegir una fecha."), links: ["booking"] } };
  }
  if (/hour|open|close|when|what time|schedule|horario|abre|cierra|cuando|monday|lunes/.test(query)) {
    return { reply: { text: say(language, hours) + ". " + t("Last seating at 21:00.", "Último turno a las 21:00."), links: ["booking"] } };
  }
  if (/book|reservation|table|available|reserv|mesa|disponib/.test(query) && !category) {
    return { reply: { text: t("Choose a date, time and party size in the booking form. Live availability is not tracked.", "Elige fecha, horario y cantidad de comensales en el formulario. La disponibilidad real no se consulta.") + " " + say(language, bookingNotice), links: ["booking"] } };
  }
  if (category || isVegan || isVegetarian || glutenFree || recommendation) {
    const matching = dishes.filter((item) => (!category || item.category === category) && (!isVegan || item.diets.includes("vegan")) &&
      (!isVegetarian || item.diets.includes("vegetarian")) && (!glutenFree || item.diets.includes("gf")));
    const selections = recommendation && !category && !isVegan && !isVegetarian && !glutenFree
      ? matching.filter((item) => item.image) : matching;
    return { topic: selections.length === 1 ? selections[0].id : undefined, reply: {
      text: (selections.length ? (category ? say(language, categories[category]) : t("From the menu", "Del menú")) + "\n" +
        selections.slice(0, 5).map(line).join("\n") : t("No listed items match those preferences.", "No hay opciones que coincidan con esas preferencias.")) +
        (allergy ? "\n\n" + say(language, allergyNotice) : ""), links: menu(),
    } };
  }
  if (allergy) return { reply: { text: say(language, allergyNotice) + " " + t("Name a dish and I’ll look up its listed allergens.", "Indica un plato y consultaré los alérgenos que figuran en la carta."), links: menu() } };
  if (price || /menu|carta|dish|plato/.test(query)) {
    return { reply: { text: t("The digital menu lists all dishes and their USD prices. Ask about a specific dish or category.", "La carta digital muestra todos los platos y sus precios en USD. Pregunta por un plato o categoría."), links: menu() } };
  }
  return { reply: { text: t("I can help with menu items, prices, dietary filters, demo allergens, opening hours and table requests. Which would you like to explore?", "Puedo ayudarte con platos, precios, filtros alimentarios, alérgenos de demo, horarios y solicitudes de mesa. ¿Qué te interesa?"), links: ["menu","booking"] } };
};
