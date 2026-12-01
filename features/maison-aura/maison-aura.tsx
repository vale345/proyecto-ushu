"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Asterisk, Clock3, Globe2, Menu, Plus, X } from "lucide-react";
import Booking from "./booking";
import Chat from "./chat";
import { faqs, localize, professionals, studioHours, treatments, type Language } from "./content";

function Photo({ name, alt, sizes, preload = false }: { name: string; alt: string; sizes: string; preload?: boolean }) {
  return <Image src={"/maison-aura/" + name + ".jpg"} alt={alt} fill sizes={sizes} preload={preload} />;
}

export default function MaisonAura() {
  const [language, setLanguage] = useState<Language>("en");
  const [menu, setMenu] = useState(false);
  const [treatment, setTreatment] = useState("");
  const t = (en: string, es: string) => localize([en, es], language);
  const nav = [
    ["treatments", t("Treatments", "Tratamientos")],
    ["studio", t("The Studio", "El estudio")],
    ["team", t("Our Team", "Equipo")],
    ["gallery", t("Gallery", "Galería")],
  ];

  useEffect(() => {
    document.documentElement.lang = language;
    return () => { document.documentElement.lang = "en"; };
  }, [language]);

  return <div className="ma" id="top">
    <a className="ma-skip" href="#content">{t("Skip to content", "Saltar al contenido")}</a>
    <header className="ma-header">
      <div className="ma-shell ma-header-inner">
        <a href="#top" className="ma-wordmark" aria-label="Maison Aura"><Asterisk size={25} strokeWidth={1.15} aria-hidden />Maison Aura<span>{t("SKIN & BODY STUDIO", "ESTUDIO FACIAL Y CORPORAL")}</span></a>
        <nav className="ma-desktop-nav" aria-label={t("Main navigation", "Navegación principal")}>{nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</nav>
        <div className="ma-header-actions flex items-center">
          <button className="ma-language" onClick={() => setLanguage(language === "en" ? "es" : "en")} aria-label={t("Switch to Spanish", "Cambiar a inglés")}><Globe2 size={16} aria-hidden />{t("ES", "EN")}</button>
          <a className="ma-button ma-header-book" href="#booking">{t("Book a visit", "Reservar turno")}</a>
          <button className="ma-icon ma-menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="ma-mobile-nav" aria-label={menu ? t("Close menu", "Cerrar menú") : t("Open menu", "Abrir menú")}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav id="ma-mobile-nav" className="ma-mobile-nav" hidden={!menu} aria-label={t("Mobile navigation", "Navegación móvil")} onKeyDown={(event) => { if (event.key === "Escape") setMenu(false); }}>
        {[...nav, ["booking", t("Book a visit", "Reservar turno")]].map(([id, label]) => <a key={id} href={"#" + id} onClick={() => setMenu(false)}>{label}</a>)}
      </nav>
    </header>

    <main id="content">
      <section className="ma-hero" aria-labelledby="ma-hero-title">
        <div className="ma-hero-copy">
          <p className="ma-kicker"><span />{t("A BOUTIQUE BEAUTY STUDIO", "ESTUDIO BOUTIQUE DE BELLEZA")}</p>
          <h1 id="ma-hero-title">{t("Beauty at a", "Belleza a")}<br /><em>{t("slower pace.", "otro ritmo.")}</em></h1>
          <p className="ma-intro">{t("Bespoke facials, restorative massage and considered body rituals. A little time to feel more like yourself.", "Faciales personalizados, masajes restauradores y rituales corporales. Un momento para volver a sentirte como tú.")}</p>
          <div className="ma-hero-actions"><a className="ma-button" href="#booking">{t("Book your treatment", "Reserva tu tratamiento")}</a><a className="ma-text-link" href="#treatments">{t("Explore treatments", "Ver tratamientos")}</a></div>
        </div>
        <div className="ma-hero-photo"><Photo name="hero" alt={t("A client receiving a facial treatment", "Una clienta durante un tratamiento facial")} sizes="(max-width: 760px) 100vw, 55vw" preload /></div>
      </section>
      <div className="ma-ribbon"><span>{t("Bespoke facials", "Faciales personalizados")}</span><Asterisk aria-hidden /><span>{t("Restorative massage", "Masajes restauradores")}</span><Asterisk aria-hidden /><span>{t("Botanical body care", "Cuidado corporal botánico")}</span></div>

      <section className="ma-shell ma-section" id="treatments">
        <div className="ma-section-heading"><div><p className="ma-kicker">{t("THE TREATMENT MENU", "MENÚ DE TRATAMIENTOS")}</p><h2>{t("Choose your", "Elige tu")} <em>{t("ritual.", "ritual.")}</em></h2></div><p>{t("Each visit begins with a conversation, so your treatment can be shaped around what you need that day.", "Cada visita empieza con una conversación para adaptar el tratamiento a lo que necesites ese día.")}</p></div>
        <div className="ma-treatment-grid">{treatments.map((item) => <article className="ma-treatment" key={item.id}>
          <div className="ma-treatment-photo"><Photo name={item.image} alt="" sizes="(max-width: 760px) 90vw, 33vw" /></div>
          <div className="ma-treatment-top"><h3>{localize(item.name, language)}</h3><span>US${item.price}</span></div>
          <p className="ma-duration"><Clock3 size={15} aria-hidden />{item.duration} min</p>
          <p>{localize(item.description, language)}</p>
          <a className="ma-text-link" href="#booking" onClick={() => setTreatment(item.id)}>{t("Select treatment", "Elegir tratamiento")}<span className="sr-only"> · {localize(item.name, language)}</span></a>
        </article>)}</div>
      </section>

      <section className="ma-studio" id="studio"><div className="ma-studio-photo"><Photo name="studio-interior" alt={t("A treatment room prepared for a massage", "Sala preparada para un masaje")} sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="ma-studio-copy">
        <p className="ma-kicker">{t("THE STUDIO", "EL ESTUDIO")}</p><h2>{t("Room to", "Espacio para")} <em>{t("exhale.", "respirar.")}</em></h2>
        <p>{t("Maison Aura is an intimate studio for face and body care. We make time to listen before each treatment and leave a few quiet minutes at the end so you can return to your day at your own pace.", "Maison Aura es un estudio íntimo de cuidado facial y corporal. Nos tomamos el tiempo de escucharte antes de cada tratamiento y dejamos unos minutos de calma al final para que retomes tu día a tu ritmo.")}</p>
        <p className="ma-duration"><Clock3 size={17} aria-hidden />{localize(studioHours, language)}</p>
      </div></section>

      <section className="ma-shell ma-section" id="team"><div className="ma-section-heading"><div><p className="ma-kicker">{t("OUR TEAM", "NUESTRO EQUIPO")}</p><h2>{t("Meet your", "Conoce a tus")} <em>{t("specialists.", "especialistas.")}</em></h2></div><p>{t("Fictional profiles · AI-generated portraits.", "Perfiles ficticios · Retratos generados con IA.")}</p></div>
        <div className="ma-team-grid">{professionals.map((person) => <article key={person.name}><div className="ma-portrait"><Photo name={person.image} alt="" sizes="(max-width: 560px) 90vw, 40vw" /></div><h3>{person.name}</h3><p className="ma-role">{localize(person.role, language)}</p><p>{localize(person.description, language)}</p></article>)}</div>
      </section>

      <section className="ma-gallery" id="gallery"><div className="ma-shell ma-section"><p className="ma-kicker">{t("GALLERY", "GALERÍA")}</p><h2>{t("Inside", "Dentro de")} <em>Maison Aura.</em></h2><div className="ma-gallery-grid">
        <div><Photo name="gallery-lounge" alt={t("A linen lounge chair beside a ceramic cup in the waiting area", "Una butaca de lino junto a una taza de cerámica en la sala de espera")} sizes="(max-width: 560px) 88vw, 36vw" /></div>
        <div><Photo name="gallery-linen" alt={t("Folded linen and a handmade terracotta bowl", "Lino doblado y un cuenco de terracota artesanal")} sizes="(max-width: 560px) 44vw, 27vw" /></div>
        <div><Photo name="gallery-oil" alt={t("Hands pouring body oil into a ceramic dish", "Manos vertiendo aceite corporal en un plato de cerámica")} sizes="(max-width: 560px) 44vw, 27vw" /></div>
      </div></div></section>

      <section className="ma-testimonials"><div className="ma-shell ma-section"><Asterisk size={35} strokeWidth={1} aria-hidden /><h2>{t("After the", "Después del")} <em>{t("ritual.", "ritual.")}</em></h2><p className="ma-kicker">{t("FICTIONAL TESTIMONIALS · DEMO CONTENT", "TESTIMONIOS FICTICIOS · CONTENIDO DEMOSTRATIVO")}</p><div className="ma-quotes">
        <blockquote><p>“{t("Sophie asked how my skin had been feeling and adjusted the facial as we went. I appreciated being able to take my time afterwards.", "Sophie me preguntó cómo había sentido mi piel y fue adaptando el facial durante la sesión. Me gustó poder tomarme mi tiempo al terminar.")}”</p><cite>— Elise M.</cite></blockquote>
        <blockquote><p>“{t("Maya checked the pressure early on and got it just right. I’d book the longer massage again.", "Maya me preguntó por la presión al principio y la ajustó justo como me gusta. Volvería a reservar el masaje largo.")}”</p><cite>— Nora B.</cite></blockquote>
      </div></div></section>

      <section className="ma-booking" id="booking"><div className="ma-shell ma-section ma-book-grid"><div><p className="ma-kicker">{t("APPOINTMENTS", "TURNOS")}</p><h2>{t("Make time", "Haz tiempo")}<br /><em>{t("for yourself.", "para ti.")}</em></h2><p>{t("Choose a treatment and a time that suits you. This demo simulates your request without sending your details.", "Elige un tratamiento y el horario que te convenga. Esta demo simula tu solicitud sin enviar tus datos.")}</p></div><Booking key="booking" language={language} treatment={treatment} setTreatment={setTreatment} /></div></section>

      <section className="ma-shell ma-section ma-faq" id="faq"><div><p className="ma-kicker">FAQ</p><h2>{t("Before", "Antes de")} <em>{t("you visit.", "tu visita.")}</em></h2></div><div>{faqs.map((item) => <details key={item.question[0]}><summary>{localize(item.question, language)}<Plus size={19} aria-hidden /></summary><p>{localize(item.answer, language)}</p></details>)}</div></section>
    </main>

    <footer className="ma-footer"><div className="ma-shell"><div className="ma-footer-grid"><div><a className="ma-wordmark" href="#top"><Asterisk size={25} strokeWidth={1.15} aria-hidden />Maison Aura<span>{t("SKIN & BODY STUDIO", "ESTUDIO FACIAL Y CORPORAL")}</span></a></div><div><strong>{t("Explore", "Explorar")}</strong>{nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</div><div><strong>{t("Plan a visit", "Planifica tu visita")}</strong><p>{localize(studioHours, language)}</p><a href="#booking">{t("Request an appointment", "Solicitar un turno")}</a><a href="#faq">{t("Frequently asked questions", "Preguntas frecuentes")}</a></div></div><div className="ma-footer-bottom"><span>{t("Maison Aura · Fictional beauty studio", "Maison Aura · Estudio de belleza ficticio")}</span><span>Demo website designed by USHU</span></div></div></footer>
    <Chat key={language} language={language} />
  </div>;
}
