import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { cars, getCar } from "@/data/cars";
import { routing } from "@/i18n/routing";
import CarDetail from "@/components/CarDetail";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cars.map((car) => ({ locale, slug: car.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = getCar(slug);
  if (!car) return {};
  return { title: `${car.year} ${car.make} ${car.model} · Djama Auto` };
}

export default async function CarPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const car = getCar(slug);
  if (!car) notFound();
  return <CarDetail car={car} />;
}
