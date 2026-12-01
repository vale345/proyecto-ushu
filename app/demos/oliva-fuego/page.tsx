import type { Metadata } from "next";
import Restaurant from "../../../features/oliva-fuego/site";

export const metadata: Metadata = {
  title: "Oliva & Fuego — Contemporary Mediterranean Restaurant",
  description: "Explore the seasonal menu and a simulated table booking for Oliva & Fuego, a fictional Mediterranean restaurant.",
};
export default async function Page({ searchParams }: { searchParams: Promise<{lang?: string}> }) {
  return <Restaurant initial={(await searchParams).lang === "es" ? "es" : "en"} />;
}
