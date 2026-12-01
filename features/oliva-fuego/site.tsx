"use client";

import { useEffect, useState } from "react";
import { Flame, Menu as MenuIcon, Plus, X } from "lucide-react";
import Booking from "./booking";
import Menu, { Photo } from "./menu";
import { Assistant, LanguageButton, Qr } from "./widgets";
import { base, dishes, faqs, hours, say, type Language } from "./data";

function useLanguage(initial: Language) {
  const [language, setLanguage] = useState(initial);
  useEffect(() => {
    document.documentElement.lang = language;
    return () => { document.documentElement.lang = "en"; };
  }, [language]);
  function change(next: Language) {
    const url = new URL(window.location.href);
    if (next === "es") url.searchParams.set("lang", "es");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
    setLanguage(next);
  }
  return {language, change, suffix: language === "es" ? "?lang=es" : ""};
}
function Wordmark({ href }: {href:string}) {
  return <a className="of-wordmark" href={href} aria-label="Oliva & Fuego"><Flame size={22} strokeWidth={1.45} aria-hidden />Oliva <i>&amp;</i> Fuego</a>;
}
const signature = dishes.find((dish) => dish.id === "octopus")!;

export default function Restaurant({ initial }: { initial: Language }) {
  const {language, change, suffix} = useLanguage(initial);
  const [open, setOpen] = useState(false);
  const t = (en:string, es:string) => say(language, [en,es]);
  const links = [["story",t("Our story","Historia")],["menu",t("Menu","Carta")],["experience",t("Experience","Experiencia")],["gallery",t("Gallery","Galería")]];
  const gallery = [
    ["interior", t("A Mediterranean dining room at dusk", "Salón mediterráneo al anochecer")],
    ["plate", t("Fresh pasta with wild mushrooms", "Pasta fresca con setas silvestres")],
    ["table", t("A candlelit table set with linen and ceramic plates", "Una mesa a la luz de las velas con lino y platos de cerámica")],
    ["ingredients", t("Figs, lemons, olives and herbs on a board", "Higos, limones, aceitunas y hierbas sobre una tabla")],
    ["detail", t("A dish being finished at the kitchen pass", "Un plato en preparación justo antes del servicio")],
  ];
  return <div className="of" id="of-top" lang={language}>
    <a className="of-skip" href="#of-content">{t("Skip to content","Saltar al contenido")}</a>
    <header className="of-header"><div className="of-shell of-header-row">
      <Wordmark href="#of-top" />
      <nav className="of-nav" aria-label={t("Main navigation","Navegación principal")}>{links.map(([id,label]) => <a key={id} href={"#"+id}>{label}</a>)}</nav>
      <div className="of-header-actions flex items-center"><LanguageButton language={language} change={change} />
        <a className="of-btn of-header-book" href="#booking">{t("Reserve a table","Reservar mesa")}</a>
        <button type="button" className="of-icon of-nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="of-mobile-nav" aria-label={open ? t("Close menu","Cerrar navegación") : t("Open navigation","Abrir navegación")}>{open ? <X /> : <MenuIcon />}</button>
      </div>
    </div>
    <nav className="of-mobile" id="of-mobile-nav" hidden={!open} aria-label={t("Mobile navigation","Navegación móvil")} onKeyDown={(event) => { if(event.key === "Escape") setOpen(false); }}>
      {[...links,["booking",t("Reserve a table","Reservar mesa")]].map(([id,label]) => <a key={id} href={"#"+id} onClick={() => setOpen(false)}>{label}</a>)}
    </nav></header>
    <main id="of-content">
      <section className="of-hero" aria-labelledby="of-title">
        <div className="of-hero-image"><Photo name="hero" alt={t("Wood-fired sea bream served with charred citrus","Dorada a la leña servida con cítricos asados")} sizes="100vw" preload /></div>
        <div className="of-shell of-hero-inner">
          <p className="of-eyebrow">{t("CONTEMPORARY MEDITERRANEAN · DEMO","MEDITERRÁNEO CONTEMPORÁNEO · DEMO")}</p>
          <h1 id="of-title">{t("From the", "Del mar")}<br/><em>{t("sea to the fire.", "al fuego.")}</em></h1>
          <p className="of-hero-intro">{t("A seasonal table shaped by the Mediterranean, the warmth of the hearth and the pleasure of eating together.", "Una mesa de temporada marcada por el Mediterráneo, el calor de la brasa y el placer de comer juntos.")}</p>
          <div className="of-actions"><a className="of-btn" href="#menu">{t("Explore the menu","Explorar la carta")}</a><a className="of-btn of-btn-outline" href="#booking">{t("Reserve a table","Reservar una mesa")}</a></div>
        </div>
      </section>

      <section className="of-section of-shell of-story" id="story">
        <div className="of-story-photo"><Photo name="story" alt={t("A chef cooking over open embers","Un cocinero trabajando sobre brasas")} sizes="(max-width: 720px) 90vw, 44vw" /></div>
        <div className="of-story-copy"><p className="of-eyebrow">{t("OUR STORY","NUESTRA HISTORIA")}</p>
          <h2>{t("The coast.", "La costa.")}<br/><em>{t("The hearth.", "La brasa.")}</em></h2>
          <p>{t("Oliva & Fuego takes its cue from Mediterranean coastal kitchens, where the day’s catch, good olive oil and a hot grill are all you need to start dinner.", "Oliva & Fuego se inspira en las cocinas de la costa mediterránea, donde la pesca del día, un buen aceite de oliva y una parrilla caliente marcan el comienzo de la cena.")}</p>
          <p>{t("We build the menu around vegetables in season, hand-cut pasta and fish cooked whole. There’s a seat at the counter for a view of the kitchen, or a quieter table in the dining room for a long dinner.", "La carta gira en torno a verduras de temporada, pastas cortadas a mano y pescados cocinados enteros. Puedes elegir la barra para ver la cocina o una mesa en el salón para una cena tranquila.")}</p>
        </div>
      </section>

      <section className="of-menu-section" id="menu"><div className="of-section of-shell">
        <div className="of-section-head"><div><p className="of-eyebrow">{t("THE MENU","LA CARTA")}</p><h2>{t("At the", "A la")} <em>{t("table.", "mesa.")}</em></h2></div>
        <div className="of-menu-actions"><a className="of-link" href={base+"/menu"+suffix}>{t("Open digital menu","Abrir menú digital")}</a><Qr language={language} /></div></div>
        <Menu language={language} />
      </div></section>

      <section id="experience" className="of-experience"><div className="of-section of-shell of-feature">
        <div className="of-feature-copy"><p className="of-eyebrow">{t("CHEF’S SELECTION","SELECCIÓN DEL CHEF")}</p>
          <h2>{t("A dinner worth", "Una cena para")} <em>{t("lingering over.", "quedarse.")}</em></h2>
          <h3>{say(language,signature.name)} <span>USD {signature.price}</span></h3>
          <p>{say(language,signature.description)}</p>
          <p>{t("Start with warm citrus olives to share. For something from the hearth, try the charred octopus or the whole sea bream with rosemary and lemon.", "Empieza con aceitunas tibias con cítricos para compartir. De la brasa, prueba el pulpo o la dorada entera con romero y limón.")}</p>
          <a className="of-link" href="#booking">{t("Plan your dinner","Planea tu cena")}</a>
        </div>
        <div className="of-feature-photo"><Photo name="signature" alt={t("Charred octopus with crisp potatoes and parsley oil","Pulpo a la brasa con papas crujientes y aceite de perejil")} sizes="(max-width: 720px) 90vw, 48vw" /></div>
      </div></section>

      <section className="of-section of-shell of-chef" id="chef">
        <div className="of-chef-photo"><Photo name="chef" alt={t("Illustrative portrait of chef Mateo Serrano","Retrato ilustrativo del chef Mateo Serrano")} sizes="(max-width: 720px) 90vw, 37vw" /></div>
        <div><p className="of-eyebrow">{t("IN THE KITCHEN","EN LA COCINA")}</p><h2>Mateo <em>Serrano.</em></h2>
          <p>{t("Mateo’s cooking draws on the coastal markets and family kitchens of Spain and southern Italy. He starts with what’s in season and uses the fire for texture and depth.", "La cocina de Mateo se inspira en los mercados costeros y las cocinas familiares de España y el sur de Italia. Parte de lo que está en temporada y usa el fuego para aportar textura y profundidad.")}</p>
          <blockquote>“{t("When the ingredient is right, you can leave it room to speak.", "Cuando el ingrediente es bueno, puedes dejar que hable por sí mismo.")}”</blockquote>
          <p className="of-note">{t("Fictional chef · AI-generated portrait","Chef ficticio · Retrato generado con IA")}</p>
        </div>
      </section>

      <section className="of-gallery" id="gallery"><div className="of-section of-shell">
        <p className="of-eyebrow">{t("GALLERY","GALERÍA")}</p><h2>{t("Inside", "Dentro de")} <em>Oliva &amp; Fuego.</em></h2>
        <div className="of-gallery-grid">{gallery.map(([name, alt], index) => <div key={name}><Photo name={name} alt={alt} sizes={index===0 ? "(max-width: 650px) 90vw, 43vw" : "(max-width: 650px) 45vw, 23vw"} /></div>)}</div>
      </div></section>

      <section className="of-booking" id="booking"><div className="of-section of-shell of-book-grid"><div>
        <p className="of-eyebrow">{t("RESERVATIONS","RESERVAS")}</p><h2>{t("A table", "Una mesa")}<br/><em>{t("for dinner.", "para cenar.")}</em></h2>
        <p>{t("Choose a date, time and table preference, then review your request before confirming.", "Elige fecha, horario y preferencia de mesa. Podrás revisar tu solicitud antes de confirmarla.")}</p>
      </div><Booking language={language} /></div></section>

      <section className="of-section of-shell of-faq" id="faq"><div><p className="of-eyebrow">{t("FAQ", "PREGUNTAS FRECUENTES")}</p><h2>{t("Good to", "Antes de")} <em>{t("know.", "venir.")}</em></h2></div><div>
        {faqs.map(([question,answer]) => <details key={question[0]}><summary>{say(language,question)}<Plus size={18} aria-hidden /></summary><p>{say(language,answer)}</p></details>)}
      </div></section>
    </main>
    <footer className="of-footer"><div className="of-shell">
      <div className="of-footer-grid"><div><Wordmark href="#of-top" /><p>{t("Fictional Mediterranean restaurant","Restaurante mediterráneo ficticio")}</p></div>
      <div><strong>{t("Explore","Explorar")}</strong>{links.map(([id,label]) => <a key={id} href={"#"+id}>{label}</a>)}<a href="#faq">{t("FAQ", "Preguntas frecuentes")}</a></div>
      <div><strong>{t("Plan a visit","Planifica tu visita")}</strong><p>{say(language,hours)}</p><a href="#booking">{t("Reserve a table","Reservar una mesa")}</a><p>{t("Fictional contact","Contacto ficticio")} · hola@olivafuego.example</p></div></div>
      <div className="of-footer-line"><span>Oliva &amp; Fuego</span><span>Demo website designed by USHU</span></div>
    </div></footer>
    <Assistant language={language} key={language} />
  </div>;
}

export function DigitalMenu({ initial }: { initial: Language }) {
  const {language,change,suffix} = useLanguage(initial);
  const t = (en:string, es:string) => say(language, [en,es]);
  return <div className="of of-digital" lang={language}>
    <a className="of-skip" href="#of-content">{t("Skip to menu","Saltar a la carta")}</a>
    <header className="of-header"><div className="of-shell of-header-row"><Wordmark href={base+suffix} /><LanguageButton language={language} change={change} /></div></header>
    <main className="of-shell of-digital-main" id="of-content">
      <div className="of-digital-title"><div><p className="of-eyebrow">{t("OLIVA & FUEGO · DEMO","OLIVA & FUEGO · DEMO")}</p><h1>{t("The", "La")} <em>{t("menu.","carta.")}</em></h1></div><a className="of-link" href={base+suffix}>{t("Restaurant","Restaurante")}</a></div>
      <Menu compact language={language} />
    </main>
    <footer className="of-footer"><div className="of-shell of-footer-line"><a href={base+suffix}>Oliva &amp; Fuego</a><span>Demo website designed by USHU</span></div></footer>
  </div>;
}
