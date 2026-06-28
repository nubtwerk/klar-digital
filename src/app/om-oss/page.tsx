import Link from "next/link";
import {
  Check,
  Sparkles,
  Lightbulb,
  Zap,
  Target,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss — Klar Digital",
  description:
    "Lær mer om Klar Digital — et norsk digitalbyrå som hjelper lokale bedrifter med å vokse på nett.",
};

const values = [
  {
    icon: Sparkles,
    title: "Enkelhet",
    description:
      "Vi fjerner det unødvendige. Hvert element på nettsiden din har en jobb å gjøre.",
  },
  {
    icon: Lightbulb,
    title: "Klarhet",
    description:
      "Tydelig kommunikasjon, ren design og ingen sjargong. Vi snakker ditt språk.",
  },
  {
    icon: Zap,
    title: "Hastighet",
    description:
      "Rask levering, raske nettsider og raske beslutninger. Vi verdsetter tiden din.",
  },
  {
    icon: Target,
    title: "Profesjonalitet",
    description:
      "Polert og tilgjengelig. Aldri stivt, aldri sløvt. Alltid pålitelig.",
  },
];

const reasons = [
  {
    title: "Rask levering",
    desc: "De fleste nettsider er klare på under 7 dager.",
  },
  {
    title: "Faste priser",
    desc: "Ingen timepriser eller overraskelser. Du vet hva du betaler.",
  },
  {
    title: "Norsk kvalitet",
    desc: "Designet og utviklet i Norge, for norske bedrifter.",
  },
  {
    title: "Personlig oppfølging",
    desc: "Du får en fast kontaktperson gjennom hele prosessen.",
  },
];

export default function OmOssPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          title="Om Klar Digital"
          description="Vi er et norsk digitalbyrå med én klar misjon: hjelpe lokale bedrifter med å lykkes på nett."
        />

        <Section variant="white">
          <Container>
            <div className="mx-auto max-w-3xl">
              <SectionHeader
                title="Vår historie"
                align="left"
                className="mb-8"
              />
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Klar Digital ble grunnlagt med en enkel observasjon: altfor
                  mange lokale bedrifter sliter med å få en profesjonell digital
                  tilstedeværelse. Enten er løsningene for dyre, for
                  kompliserte, eller tar for lang tid.
                </p>
                <p>
                  Vi bestemte oss for å gjøre det annerledes. Ved å kombinere
                  moderne teknologi med skandinavisk designfilosofi leverer vi
                  nettsider som ser profesjonelle ut, laster raskt og — viktigst
                  av alt — gir resultater.
                </p>
                <p>
                  Vår tilnærming er enkel: vi lytter til dine behov, designer en
                  løsning som passer, og leverer den på rekordtid. Ingen
                  overraskelser, ingen skjulte kostnader, bare ren verdi.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <SectionHeader
              eyebrow="Verdier"
              title="Våre verdier"
              description="Alt vi gjør er forankret i fire kjerneverdier."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <Card key={v.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-accent">
                      <v.icon className="size-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg text-brand-navy">
                      {v.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-relaxed">
                      {v.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="white">
          <Container>
            <div className="mx-auto max-w-3xl">
              <SectionHeader title="Hvorfor velge Klar Digital?" />
              <div className="grid gap-6 sm:grid-cols-2">
                {reasons.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand-success" />
                    <div>
                      <h3 className="font-semibold text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeader
                title="Teamet"
                description="Vi er et lite, dedikert team med stor lidenskap for digital verdiskaping. Mer info kommer snart."
              />
              <Button asChild size="lg" className="min-h-11">
                <Link href="/kontakt">Bli kjent med oss</Link>
              </Button>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="La oss snakke sammen"
          description="Book en gratis konsultasjon og finn ut hvordan vi kan hjelpe din bedrift."
          primaryLabel="Ta kontakt"
          primaryHref="/kontakt"
        />
      </main>

      <Footer />
    </>
  );
}
