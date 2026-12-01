import type { Metadata } from "next";
import MaisonAura from "../../../features/maison-aura/maison-aura";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./studio.css";

const siteUrl = process.env.MAISON_AURA_SITE_URL;
const title = "Maison Aura — Skin & Body Studio";
const description = "Explore bespoke facials, restorative massage and body rituals at Maison Aura, a fictional beauty studio.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: {
    type: "website",
    title,
    description,
    images: siteUrl ? ["/maison-aura/hero.jpg"] : undefined,
  },
};
export default function Page() { return <MaisonAura />; }