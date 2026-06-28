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
import { cn } from "@/lib/utils";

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
    timeline: "5–7 dager",
    description:
      "Perfekt for deg som trenger en enkel, profesjonell nettside raskt.",
    features: [
      "Inntil 5 sider",
      "Responsivt design",
      "Grunnleggende SEO-oppsett",
      "Mobilvennlig",
      "SSL-sertifikat",
    ],
    highlighted: false,
  },
  {
    id: "vekst",
    name: "Vekst",
    price: "9 900 kr",
    timeline: "7–10 dager",
    description:
      "For bedrifter som ønsker å vokse og få flere kunder på nett.",
    features: [
      "Alt i Kickstart",
      "Inntil 10 sider",
      "Avansert SEO og Google-optimalisering",
      "Kontaktskjema med e-postvarsling",
      "Ytelsesoptimalisering (95+ Lighthouse)",
      "Google Analytics-integrasjon",
    ],
    highlighted: true,
  },
  {
    id: "komplett",
    name: "Komplett",
    price: "19 900 kr",
    timeline: "10–14 dager",
    description:
      "Den komplette digitale pakken for ambisiøse bedrifter.",
    features: [
      "Alt i Vekst",
      "Ubegrenset antall sider",
      "E-handel eller booking-system",
      "Skreddersydde funksjoner",
      "CMS for enkel innholdsredigering",
      "Prioritert support i 3 måneder",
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
  { feature: "E-handel / booking", kickstart: false, vekst: false, komplett: true },
  { feature: "CMS", kickstart: false, vekst: false, komplett: true },
];

const faqs = [
  {
    q: "Hvor lang tid tar det?",
    a: "Kickstart 5–7 dager, Vekst 7–10 dager, Komplett 10–14 dager — avhengig av innhold og tilbakemeldinger.",
  },
  {
    q: "Hva trenger dere fra meg?",
    a: "Logo, kort bedriftsbeskrivelse, eventuelle bilder og hvilken pakke du ønsker. Resten tar vi oss av.",
  },
  {
    q: "Er prisen fast?",
    a: "Ja. Pakkeprisene inkluderer design, utvikling og grunnleggende oppsett. Hosting og domene avtales separat.",
  },
];

function renderCell(value: boolean | string) {
  if (typeof value === "string") return value;
  return value ? (
    <Check className="size-4 text-brand-success" aria-label="Inkludert" />
  ) : (
    <span className="text-muted-foreground">—</span>
  );
}

export default function TjenesterPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="Tjenester"
          title="Tre pakker. Én tydelig leveranse."
          description="Velg nivået som matcher ambisjon og budsjett — uten unødvendig kompleksitet."
        />

        <Section variant="white" className="!pt-12">
          <Container>
            <div className="space-y-0">
              {packages.map((pkg) => (
                <article
                  key={pkg.id}
                  id={pkg.id}
                  className={cn(
                    "grid gap-8 border-t border-border py-12 lg:grid-cols-12",
                    pkg.highlighted && "bg-accent/20 px-6 lg:px-8"
                  )}
                >
                  <div className="lg:col-span-4">
                    <p className="eyebrow">Pakke</p>
                    <h2 className="mt-2 text-3xl font-bold text-brand-navy">
                      {pkg.name}
                    </h2>
                    <p className="mt-2 text-3xl font-bold tabular-nums text-primary">
                      {pkg.price}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Levering: {pkg.timeline}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {pkg.description}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-brand-navy"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-success" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-end lg:col-span-3 lg:justify-end">
                    <Button asChild className="min-h-11 w-full lg:w-auto">
                      <Link href="/kontakt">Velg {pkg.name}</Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <SectionHeader title="Sammenligning" />
            <div className="overflow-x-auto border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Funksjon</TableHead>
                    <TableHead>Kickstart</TableHead>
                    <TableHead className="text-primary">Vekst</TableHead>
                    <TableHead>Komplett</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonRows.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="pl-6 font-medium">
                        {row.feature}
                      </TableCell>
                      <TableCell>{renderCell(row.kickstart)}</TableCell>
                      <TableCell>{renderCell(row.vekst)}</TableCell>
                      <TableCell>{renderCell(row.komplett)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Container>
        </Section>

        <Section variant="white">
          <Container>
            <SectionHeader eyebrow="FAQ" title="Vanlige spørsmål" />
            <Accordion type="single" collapsible className="max-w-2xl">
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
          </Container>
        </Section>

        <CtaBanner
          title="Usikker på pakke?"
          description="Vi anbefaler riktig nivå basert på mål, innhold og tidslinje."
          primaryLabel="Book samtale"
          primaryHref="/kontakt"
        />
      </main>
      <Footer />
    </>
  );
}
