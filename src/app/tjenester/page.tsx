import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tjenester — Klar Digital",
  description:
    "Velg den pakken som passer din bedrift. Fra enkel nettside til komplett digital løsning.",
};

const packages = [
  {
    id: "kickstart",
    name: "Kickstart",
    price: "4 900 kr",
    description:
      "Perfekt for deg som trenger en enkel, profesjonell nettside raskt.",
    features: [
      "Inntil 5 sider",
      "Responsivt design",
      "Grunnleggende SEO-oppsett",
      "Mobilvennlig",
      "SSL-sertifikat",
      "Leveringstid: 5–7 dager",
    ],
    highlighted: false,
  },
  {
    id: "vekst",
    name: "Vekst",
    price: "9 900 kr",
    description:
      "For bedrifter som ønsker å vokse og få flere kunder på nett.",
    features: [
      "Alt i Kickstart",
      "Inntil 10 sider",
      "Avansert SEO og Google-optimalisering",
      "Kontaktskjema med e-postvarsling",
      "Ytelsesoptimalisering (95+ Lighthouse)",
      "Google Analytics-integrasjon",
      "Leveringstid: 7–10 dager",
    ],
    highlighted: true,
  },
  {
    id: "komplett",
    name: "Komplett",
    price: "19 900 kr",
    description:
      "Den komplette digitale pakken for ambisiøse bedrifter.",
    features: [
      "Alt i Vekst",
      "Ubegrenset antall sider",
      "E-handel eller booking-system",
      "Skreddersydde funksjoner",
      "CMS for enkel innholdsredigering",
      "Prioritert support i 3 måneder",
      "Leveringstid: 10–14 dager",
    ],
    highlighted: false,
  },
];

const comparisonRows = [
  { feature: "Antall sider", kickstart: "5", vekst: "10", komplett: "Ubegrenset" },
  { feature: "Responsivt design", kickstart: true, vekst: true, komplett: true },
  { feature: "Grunnleggende SEO", kickstart: true, vekst: true, komplett: true },
  { feature: "Avansert SEO", kickstart: false, vekst: true, komplett: true },
  { feature: "Kontaktskjema", kickstart: false, vekst: true, komplett: true },
  { feature: "Ytelsesoptimalisering", kickstart: false, vekst: true, komplett: true },
  { feature: "Google Analytics", kickstart: false, vekst: true, komplett: true },
  { feature: "E-handel / booking", kickstart: false, vekst: false, komplett: true },
  { feature: "CMS", kickstart: false, vekst: false, komplett: true },
  { feature: "Skreddersydde funksjoner", kickstart: false, vekst: false, komplett: true },
  { feature: "Prioritert support", kickstart: false, vekst: false, komplett: true },
];

const faqs = [
  {
    q: "Hvor lang tid tar det å få nettsiden ferdig?",
    a: "De fleste nettsider leveres på 5–14 dager avhengig av pakke. Kickstart tar typisk 5–7 dager, Vekst 7–10 dager, og Komplett 10–14 dager.",
  },
  {
    q: "Hva trenger dere fra meg for å komme i gang?",
    a: "Vi trenger logo (eller godkjenning til tekstlogo), eventuelle bilder, en kort beskrivelse av bedriften og hvilken pakke du ønsker. Resten tar vi oss av.",
  },
  {
    q: "Kan jeg oppdatere nettsiden selv etterpå?",
    a: "Ja. Med Komplett-pakken får du CMS for enkel redigering. For Kickstart og Vekst kan vi hjelpe med oppdateringer mot en liten timepris.",
  },
  {
    q: "Er det skjulte kostnader?",
    a: "Nei. Prisene våre er faste og inkluderer design, utvikling og grunnleggende oppsett. Hosting og domene er separate, men vi hjelper deg å sette det opp.",
  },
  {
    q: "Hva skjer etter lansering?",
    a: "Du får en opplæring i hvordan nettsiden fungerer, og vi tilbyr vedlikeholdsavtaler for løpende support og oppdateringer.",
  },
];

function renderCell(value: boolean | string) {
  if (typeof value === "string") {
    return <span className="text-sm font-medium">{value}</span>;
  }
  return value ? (
    <Check className="mx-auto size-5 text-brand-success" aria-label="Inkludert" />
  ) : (
    <span className="text-muted-foreground/40" aria-label="Ikke inkludert">
      —
    </span>
  );
}

export default function TjenesterPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          title="Våre tjenester"
          description="Vi tilbyr tre pakker tilpasset ulike behov og budsjetter. Alle inkluderer personlig oppfølging og norsk kvalitet."
        />

        <Section variant="white" className="!pt-0">
          <Container>
            <div className="grid gap-8 md:grid-cols-3 lg:-mt-16">
              {packages.map((pkg) => (
                <Card
                  key={pkg.id}
                  id={pkg.id}
                  className={
                    pkg.highlighted
                      ? "relative border-2 border-primary shadow-lg shadow-primary/10"
                      : ""
                  }
                >
                  {pkg.highlighted && (
                    <Badge className="absolute -top-3 left-6">Mest populær</Badge>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-brand-navy">
                      {pkg.name}
                    </CardTitle>
                    <p className="text-3xl font-bold text-primary">{pkg.price}</p>
                    <CardDescription>{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-success" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      asChild
                      size="lg"
                      variant={pkg.highlighted ? "default" : "outline"}
                      className="min-h-11 w-full"
                    >
                      <Link href="/kontakt">Velg {pkg.name}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <SectionHeader title="Detaljert sammenligning" />
            <Card>
              <CardContent className="overflow-x-auto p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">Funksjon</TableHead>
                      <TableHead className="text-center">Kickstart</TableHead>
                      <TableHead className="text-center text-primary">
                        Vekst
                      </TableHead>
                      <TableHead className="text-center">Komplett</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparisonRows.map((row) => (
                      <TableRow key={row.feature}>
                        <TableCell className="pl-6">{row.feature}</TableCell>
                        <TableCell className="text-center">
                          {renderCell(row.kickstart)}
                        </TableCell>
                        <TableCell className="text-center">
                          {renderCell(row.vekst)}
                        </TableCell>
                        <TableCell className="text-center">
                          {renderCell(row.komplett)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Container>
        </Section>

        <Section variant="white">
          <Container>
            <SectionHeader
              eyebrow="FAQ"
              title="Ofte stilte spørsmål"
              description="Finner du ikke svaret? Ta gjerne kontakt — vi hjelper deg gjerne."
            />
            <div className="mx-auto max-w-2xl">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={faq.q} value={`item-${i}`}>
                    <AccordionTrigger className="text-left font-medium text-brand-navy">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="Usikker på hvilken pakke?"
          description="Ta kontakt for en gratis og uforpliktende konsultasjon. Vi hjelper deg å finne riktig løsning."
          primaryLabel="Kontakt oss"
          primaryHref="/kontakt"
        />
      </main>

      <Footer />
    </>
  );
}
