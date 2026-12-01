import type { Metadata } from "next";
import { DigitalMenu } from "../../../../features/oliva-fuego/site";

export const metadata: Metadata = {
  title: "Digital Menu — Oliva & Fuego",
  description: "Browse the fictional Mediterranean menu by category, dietary preference and price.",
};
export default async function Page({ searchParams }: { searchParams: Promise<{lang?: string}> }) {
  return <DigitalMenu initial={(await searchParams).lang === "es" ? "es" : "en"} />;
}
