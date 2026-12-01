"use client";

import Image from "next/image";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { allergyNotice, allergenText, categories, diets, dishes, say, type Category, type Diet, type Language } from "./data";

export function Photo({ name, alt, sizes, preload = false }: { name: string; alt: string; sizes: string; preload?: boolean }) {
  return <Image src={"/oliva-fuego/" + name + ".jpg"} fill sizes={sizes} alt={alt} preload={preload} />;
}

export default function Menu({ language, compact = false }: { language: Language; compact?: boolean }) {
  const [category, setCategory] = useState<Category | "all">("all");
  const [preferences, setPreferences] = useState<Diet[]>([]);
  const t = (en: string, es: string) => say(language, [en, es]);
  const shown = dishes.filter((dish) => (category === "all" || dish.category === category) &&
    preferences.every((preference) => dish.diets.includes(preference)));
  const price = new Intl.NumberFormat(language === "en" ? "en-US" : "es-ES", {
    style: "currency", currency: "USD", currencyDisplay: "code", maximumFractionDigits: 0,
  });
  const CategoryHeading = compact ? "h2" : "h3";
  const DishHeading = compact ? "h3" : "h4";

  return <div className={compact ? "of-menu of-menu-compact" : "of-menu"}>
    <div className="of-filter-bar">
      <div className="of-categories" role="group" aria-label={t("Menu categories", "Categorías del menú")}>
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>{t("All", "Todo")}</button>
        {(Object.keys(categories) as Category[]).map((key) => <button type="button" key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>{say(language, categories[key])}</button>)}
      </div>
      <fieldset className="of-preferences">
        <legend><SlidersHorizontal size={15} aria-hidden />{t("Dietary preferences", "Preferencias alimentarias")}</legend>
        {(Object.keys(diets) as Diet[]).map((key) => <label key={key}>
          <input type="checkbox" checked={preferences.includes(key)} onChange={(event) => {
            setPreferences(event.target.checked ? [...preferences, key] : preferences.filter((item) => item !== key));
          }} />{say(language, diets[key])}
        </label>)}
      </fieldset>
    </div>
    <p className="of-note">{say(language, allergyNotice)}</p>
    <p className="sr-only" role="status">{shown.length === 1 ? t("1 menu item", "1 opción del menú") : t(shown.length + " menu items", shown.length + " opciones del menú")}</p>
    {!shown.length && <div className="of-empty">
      <p>{t("No dishes match these filters.", "No hay opciones que coincidan con los filtros.")}</p>
      <button className="of-link" type="button" onClick={() => { setCategory("all"); setPreferences([]); }}>{t("Clear filters", "Limpiar filtros")}</button>
    </div>}
    {(Object.keys(categories) as Category[]).map((key) => {
      const items = shown.filter((dish) => dish.category === key);
      if (!items.length) return null;
      return <section key={key} className="of-menu-group" aria-label={say(language, categories[key])}>
        <CategoryHeading className="of-category-title">{say(language, categories[key])}</CategoryHeading>
        <div className="of-menu-grid">{items.map((dish) => <article className="of-dish" key={dish.id}>
          {dish.image && <div className="of-dish-photo"><Photo name={dish.image} alt={say(language, dish.name)} sizes={compact ? "(max-width: 600px) 35vw, 200px" : "(max-width: 650px) 36vw, 150px"} /></div>}
          <div className="of-dish-text">
            <div className="of-dish-title"><DishHeading>{say(language, dish.name)}</DishHeading><span>{price.format(dish.price)}</span></div>
            <p className="of-dish-description">{say(language, dish.description)}</p>
            <div className="of-dish-meta">
              {dish.diets.length > 0 && <p className="of-tag">{dish.diets.map((diet) => say(language, diets[diet])).join(" · ")}</p>}
              <details><summary>{t("Allergens", "Alérgenos")}</summary><p>{allergenText(dish, language)}</p></details>
            </div>
          </div>
        </article>)}</div>
      </section>;
    })}
  </div>;
}
