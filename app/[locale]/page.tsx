import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Inventory from "@/components/Inventory";
import WhyChoose from "@/components/WhyChoose";
import ContactBand from "@/components/ContactBand";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Suspense fallback={null}>
        <Hero />
      </Suspense>
      <HowItWorks />
      <Suspense fallback={null}>
        <Inventory />
      </Suspense>
      <WhyChoose />
      <ContactBand />
    </>
  );
}
