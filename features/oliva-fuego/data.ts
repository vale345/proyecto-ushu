export type Language = "en" | "es";
export type Copy = readonly [string, string];
export const say = (language: Language, copy: Copy) => copy[language === "en" ? 0 : 1];
export const base = "/demos/oliva-fuego";
export const categories = {
  starters: ["Starters", "Entradas"], mains: ["Mains", "Principales"], pasta: ["Pasta", "Pastas"],
  desserts: ["Desserts", "Postres"], drinks: ["Drinks", "Bebidas"], wine: ["Wine", "Vinos"],
} as const;
export const diets = { vegetarian: ["Vegetarian", "Vegetariano"], vegan: ["Vegan", "Vegano"], gf: ["Gluten-free", "Sin gluten"] } as const;
export const allergens = {
  wheat: ["Wheat", "Trigo"], dairy: ["Milk", "Leche"], egg: ["Egg", "Huevo"],
  fish: ["Fish", "Pescado"], mollusc: ["Molluscs", "Moluscos"], nuts: ["Tree nuts", "Frutos secos"],
  sesame: ["Sesame", "Sésamo"], sulphites: ["Sulphites", "Sulfitos"],
} as const;
export type Category = keyof typeof categories;
export type Diet = keyof typeof diets;
type Allergen = keyof typeof allergens;

export type Dish = {
  id: string; category: Category; name: Copy; description: Copy; price: number;
  diets: readonly Diet[]; allergens: readonly Allergen[]; image?: string;
};
const plant = ["vegetarian", "vegan", "gf"] as const;
const veg = ["vegetarian"] as const;
const gf = ["gf"] as const;
const vegGf = ["vegetarian", "gf"] as const;
type DishRow = [string, Copy, Copy, number, readonly Diet[], readonly Allergen[], string?];
function group(category: Category, rows: DishRow[]): Dish[] {
  return rows.map(([id, name, description, price, diets, allergens, image]) => ({ id, category, name, description, price, diets, allergens, image }));
}
export const dishes = [
  ...group("starters", [
    ["olives", ["Warm citrus olives","Aceitunas tibias con cítricos"], ["Green and black olives, orange peel, fennel seed.","Aceitunas verdes y negras, piel de naranja y semillas de hinojo."], 8, plant, []],
    ["burrata", ["Burrata & fire-roasted peppers","Burrata y pimientos a la brasa"], ["Creamy burrata, sweet peppers, basil oil.","Burrata cremosa, pimientos dulces y aceite de albahaca."], 16, vegGf, ["dairy"]],
    ["hummus", ["Smoked aubergine hummus","Hummus de berenjena ahumada"], ["Chickpeas, charred aubergine, tahini and flatbread.","Garbanzos, berenjena a la brasa, tahini y pan plano."], 13, ["vegetarian","vegan"], ["sesame","wheat"]],
    ["anchovies", ["Marinated anchovies","Anchoas marinadas"], ["White anchovies, pickled shallot and grilled sourdough.","Anchoas blancas, chalota encurtida y masa madre a la parrilla."], 14, [], ["fish","wheat"]],
  ]),
  ...group("mains", [
    ["octopus", ["Charred octopus","Pulpo a la brasa"], ["Crisp potatoes, smoked paprika and parsley oil.","Papas crujientes, pimentón ahumado y aceite de perejil."], 36, gf, ["mollusc"], "signature"],
    ["bream", ["Wood-fired sea bream","Dorada a la leña"], ["Whole sea bream with charred lemon, rosemary and fennel.","Dorada entera con limón asado, romero e hinojo."], 34, gf, ["fish"], "hero"],
    ["lamb", ["Slow-roasted lamb shoulder","Paleta de cordero asada"], ["Rosemary jus, white beans and grilled spring onion.","Jugo de romero, alubias blancas y cebolla tierna a la parrilla."], 39, gf, []],
    ["cauliflower", ["Charred cauliflower steak","Coliflor a la brasa"], ["Green lentils, tahini and preserved lemon.","Lentejas verdes, tahini y limón en conserva."], 25, plant, ["sesame"]],
  ]),
  ...group("pasta", [
    ["pappardelle", ["Wild mushroom pappardelle","Pappardelle de setas silvestres"], ["Hand-cut ribbons, browned butter and thyme.","Pasta cortada a mano, mantequilla avellanada y tomillo."], 27, veg, ["wheat","egg","dairy"], "pasta"],
    ["rigatoni", ["Rigatoni alla norma","Rigatoni alla norma"], ["Roasted aubergine, tomato, basil and almond crumble.","Berenjena asada, tomate, albahaca y migas de almendra."], 23, ["vegetarian","vegan"], ["wheat","nuts"]],
    ["ravioli", ["Lemon ricotta ravioli","Ravioles de ricota y limón"], ["Fresh ricotta, lemon zest and sage butter.","Ricota fresca, ralladura de limón y mantequilla de salvia."], 26, veg, ["wheat","egg","dairy"]],
    ["orzo", ["Seafood orzo","Orzo marinero"], ["Mussels, squid and saffron tomato broth.","Mejillones, calamar y caldo de tomate al azafrán."], 30, [], ["wheat","mollusc","fish"]],
  ]),
  ...group("desserts", [
    ["cake", ["Olive oil cake","Bizcocho de aceite de oliva"], ["Orange blossom syrup and whipped yogurt.","Almíbar de azahar y yogur batido."], 11, veg, ["wheat","egg","dairy"]],
    ["sorbet", ["Blood orange sorbet","Sorbete de naranja sanguina"], ["Blood orange, mint and a little sea salt.","Naranja sanguina, menta y un toque de sal marina."], 9, plant, []],
    ["panna", ["Vanilla panna cotta","Panna cotta de vainilla"], ["Vanilla cream, roasted figs and honey.","Crema de vainilla, higos asados y miel."], 12, gf, ["dairy"]],
    ["mousse", ["Dark chocolate mousse","Mousse de chocolate amargo"], ["Dark chocolate, olive oil and sea salt.","Chocolate amargo, aceite de oliva y sal marina."], 12, vegGf, ["egg","dairy"]],
  ]),
  ...group("drinks", [
    ["spritz", ["Bitter orange spritz","Spritz de naranja amarga"], ["Bitter orange aperitif, sparkling wine and soda.","Aperitivo de naranja amarga, espumoso y soda."], 15, gf, ["sulphites"]],
    ["lemonade", ["Rosemary lemonade","Limonada de romero"], ["Fresh lemon, rosemary syrup and sparkling water.","Limón fresco, almíbar de romero y agua con gas."], 8, plant, []],
    ["tonic", ["Fig leaf tonic","Tónica de hoja de higuera"], ["Fig leaf cordial, lime and tonic water. Alcohol-free.","Cordial de hoja de higuera, lima y agua tónica. Sin alcohol."], 9, plant, []],
    ["coffee", ["Espresso","Espresso"], ["Double shot with cocoa and toasted almond notes.","Café doble con notas de cacao y almendra tostada."], 5, plant, []],
  ]),
  ...group("wine", [
    ["white", ["Costa Clara · Vermentino","Costa Clara · Vermentino"], ["White by the glass. Citrus, sea salt and a dry finish.","Blanco por copa. Cítricos, sal marina y final seco."], 13, gf, ["sulphites"]],
    ["rose", ["Piedra Rosa · Grenache rosé","Piedra Rosa · Rosado de garnacha"], ["Rosé by the glass. Red berries and wild herbs.","Rosado por copa. Frutos rojos y hierbas silvestres."], 14, gf, ["sulphites"]],
    ["red", ["Ladera Negra · Monastrell","Ladera Negra · Monastrell"], ["Red by the glass. Black plum, pepper and soft tannins.","Tinto por copa. Ciruela negra, pimienta y taninos suaves."], 16, gf, ["sulphites"]],
    ["sparkling", ["Brisa Brut · Cava","Brisa Brut · Cava"], ["Sparkling by the glass. Green apple and fine bubbles.","Espumoso por copa. Manzana verde y burbuja fina."], 15, gf, ["sulphites"]],
  ]),
];
export const allergyNotice: Copy = ["Fictional allergen and dietary information for this demo. Do not use it as real dietary guidance.", "La información de alérgenos y dietas es ficticia. No debe utilizarse como orientación alimentaria real."];
export const allergenText = (dish: Dish, language: Language) => dish.allergens.length
  ? dish.allergens.map((key) => say(language, allergens[key])).join(", ")
  : say(language, ["None listed in this demo", "Ninguno indicado en esta demo"]);

export const hours: Copy = ["Tuesday–Sunday, 17:30–22:30", "Martes a domingo, 17:30–22:30"];
export const partyLimit = 8;
export const bookingNotice: Copy = ["Demo only. No real reservation is made and no email is sent.", "Solo demostración. No se realiza una reserva real ni se envía un correo."];
export const tables = {
  any: ["Any table", "Cualquier mesa"], dining: ["Main dining room", "Salón principal"],
  window: ["By the window", "Junto a la ventana"], bar: ["Chef’s counter", "Barra del chef"],
} as const;
export function dateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
export function bookingSlots(value: string, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < dateKey(now)) return [];
  const date = new Date(value + "T12:00:00");
  if (!Number.isFinite(date.getTime()) || dateKey(date) !== value || date.getDay() === 1) return [];
  const minutes = now.getHours() * 60 + now.getMinutes();
  return Array.from({ length: 8 }, (_, index) => 1050 + index * 30)
    .filter((minute) => value !== dateKey(now) || minute > minutes)
    .map((minute) => Math.floor(minute / 60) + ":" + String(minute % 60).padStart(2, "0"));
}
export const faqs: ReadonlyArray<[Copy, Copy]> = [
  [["When is the restaurant open?", "¿Cuándo abre el restaurante?"], hours],
  [["How many guests can I add?", "¿Cuántos comensales puedo incluir?"], ["The demo form accepts groups of one to eight.", "El formulario de demostración admite grupos de una a ocho personas."]],
  [["Are there plant-based options?", "¿Hay opciones de origen vegetal?"], ["Use the vegan and vegetarian filters in the menu. Dietary and allergen information is illustrative.", "Usa los filtros vegano y vegetariano del menú. Los datos de dietas y alérgenos son ilustrativos."]],
  [["Do you host private events?", "¿Organizan eventos privados?"], ["The fictional restaurant concept includes private dinners in the main dining room. The demo form is for standard tables.", "El concepto ficticio incluye cenas privadas en el salón principal. El formulario de demo está pensado para mesas estándar."]],
  [["Can I request a window table?", "¿Puedo pedir una mesa junto a la ventana?"], ["Yes. Select a table preference in the demo form. It is recorded as a preference on the review screen.", "Sí. Elige una preferencia en el formulario de demo y aparecerá en el resumen."]],
];
