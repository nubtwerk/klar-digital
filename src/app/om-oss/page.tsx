import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss — Klar Digital",
  description:
    "Lær mer om Klar Digital — et norsk digitalbyrå som hjelper lokale bedrifter med å vokse på nett.",
};

const values = [
  {
    title: "Enkelhet",
    description:
      "Hvert element på nettsiden skal ha én jobb. Vi fjerner støy.",
  },
  {
    title: "Klarhet",
    description:
      "Direkte kommunikasjon og tydelig struktur — uten sjargong.",
  },
  {
    title: "Hastighet",
    description:
      "Rask leveranse og raske nettsider. Tiden din er verdifull.",
  },
  {
    title: "Profesjonalitet",
    description:
      "Polert og tilgjengelig. Aldri stivt, aldri sløvt.",
  },
];

export default function OmOssPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="Om oss"
          title="Et lite byrå med én klar oppgave"
          description="Hjelpe norske småbedrifter med en digital tilstedeværelse som faktisk fungerer."
        />

        <Section variant="white">
          <Container>
            <div className="editorial-grid">
              <div className="lg:col-span-5">
                <SectionHeader
                  title="Vår historie"
                  className="mb-0"
                />
              </div>
              <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Altfor mange lokale bedrifter sliter med nettsider som er for
                  dyre, for kompliserte eller tar for lang tid. Klar Digital ble
                  startet for å gjøre det annerledes.
                </p>
                <p>
                  Vi kombinerer moderne teknologi med skandinavisk
                  designdisiplin — og leverer nettsider som ser profesjonelle ut,
                  laster raskt og gir resultater.
                </p>
                <p>
                  Ingen overraskelser, ingen skjulte kostnader. Bare tydelig
                  verdi levert raskt.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <SectionHeader
              eyebrow="Verdier"
              title="Dette styrer alt vi bygger"
            />
            <div className="grid gap-0 border-t border-border md:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="border-b border-border py-8 md:odd:pr-10 md:even:border-l md:even:pl-10"
                >
                  <h3 className="text-xl font-semibold text-brand-navy">
                    {v.title}
                  </h3>
                  <p className="prose-width mt-3 text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="white">
          <Container>
            <div className="editorial-grid items-center">
              <div className="lg:col-span-7">
                <SectionHeader
                  title="Hvorfor velge oss?"
                  description="Faste priser, norsk kvalitet og én kontaktperson gjennom hele prosessen."
                  className="mb-0"
                />
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Button asChild className="min-h-11">
                  <Link href="/kontakt">Ta kontakt</Link>
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="La oss snakke sammen"
          description="Book en gratis konsultasjon og finn ut hva som passer din bedrift."
          primaryLabel="Book samtale"
          primaryHref="/kontakt"
        />
      </main>
      <Footer />
    </>
  );
}
