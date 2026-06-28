import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe,
  Rocket,
  TrendingUp,
  Clock,
  Users,
  Gauge,
  Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import HeroVisual from "@/components/HeroVisual";
import ContactForm from "@/components/ContactForm";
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

const services = [
  {
    icon: Globe,
    title: "Kickstart",
    price: "4 900 kr",
    description:
      "Perfekt for deg som trenger en enkel, profesjonell nettside raskt. Inkluderer design, utvikling og grunnleggende SEO.",
    href: "/tjenester#kickstart",
  },
  {
    icon: TrendingUp,
    title: "Vekst",
    price: "9 900 kr",
    description:
      "For bedrifter som vil vokse. Alt i Kickstart pluss avansert SEO, kontaktskjema og ytelsesoptimalisering.",
    href: "/tjenester#vekst",
  },
  {
    icon: Rocket,
    title: "Komplett",
    price: "19 900 kr",
    description:
      "Den komplette digitale pakken. Alt i Vekst pluss e-handel, booking-system eller skreddersydde funksjoner.",
    href: "/tjenester#komplett",
  },
];

const stats = [
  { icon: Clock, value: "7 dager", label: "Leveringstid" },
  { icon: Users, value: "50+", label: "Fornøyde kunder" },
  { icon: Gauge, value: "95+", label: "Lighthouse-score" },
  { icon: Smartphone, value: "100%", label: "Mobilvennlig" },
];

const steps = [
  {
    number: "01",
    title: "Gratis konsultasjon",
    description:
      "Vi starter med en uforpliktende samtale for å forstå dine behov og mål.",
  },
  {
    number: "02",
    title: "Design og strategi",
    description:
      "Vi lager et skreddersydd forslag med design, struktur og innholdsstrategi.",
  },
  {
    number: "03",
    title: "Utvikling",
    description:
      "Vi bygger nettsiden din med fokus på hastighet, SEO og brukervennlighet.",
  },
  {
    number: "04",
    title: "Lansering og oppfølging",
    description:
      "Vi lanserer nettsiden og gir deg opplæring så du kan oppdatere selv.",
  },
];

const testimonials = [
  {
    quote:
      "Klar Digital leverte nettsiden vår på under en uke. Profesjonelt, raskt og til en veldig god pris.",
    author: "Maria Hansen",
    role: "Daglig leder, Hansen Bakeri",
  },
  {
    quote:
      "Etter at vi fikk ny nettside har vi fått dobbelt så mange henvendelser. Fantastisk jobb!",
    author: "Erik Johansen",
    role: "Eier, Johansen Elektro",
  },
  {
    quote:
      "Endelig en nettside vi er stolte av. Klar Digital forsto nøyaktig hva vi trengte.",
    author: "Lise Berg",
    role: "Grunnlegger, Berg Interiør",
  },
];

const comparisonRows = [
  ["Responsivt design", true, true, true],
  ["Grunnleggende SEO", true, true, true],
  ["Kontaktskjema", false, true, true],
  ["Avansert SEO", false, true, true],
  ["Ytelsesoptimalisering", false, true, true],
  ["E-handel / booking", false, false, true],
  ["Skreddersydde funksjoner", false, false, true],
  ["Prioritert support", false, false, true],
] as const;

function CheckCell({ included }: { included: boolean }) {
  return included ? (
    <Check className="mx-auto size-5 text-brand-success" aria-label="Inkludert" />
  ) : (
    <span className="text-muted-foreground/40" aria-label="Ikke inkludert">
      —
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="hero-gradient hero-grid relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.2),transparent_55%)]" />
          <Container className="relative">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <Badge className="mb-6 border-blue-400/30 bg-brand-navy-light text-blue-200 hover:bg-brand-navy-light">
                  Profesjonell digital tilstedeværelse
                </Badge>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Nettsider som leverer{" "}
                  <span className="text-brand-warm">resultater</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                  Vi hjelper lokale bedrifter med å vokse digitalt. Få en
                  profesjonell nettside som tiltrekker kunder og bygger tillit —
                  levert på under 7 dager.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="min-h-11 px-8">
                    <Link href="#kontakt">Kom i gang i dag</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-11 border-white/30 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href="/tjenester">Se våre tjenester</Link>
                  </Button>
                </div>
              </div>
              <HeroVisual />
            </div>
          </Container>
        </section>

        {/* Stats */}
        <section className="border-y border-primary/20 bg-primary">
          <Container>
            <div className="grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="mx-auto mb-2 size-5 text-blue-200" />
                  <p className="text-2xl font-bold text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Services */}
        <Section variant="white" id="tjenester">
          <Container>
            <SectionHeader
              eyebrow="Pakker"
              title="Våre pakker"
              description="Velg pakken som passer din bedrift. Alle inkluderer responsivt design, SEO-grunnlag og personlig oppfølging."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="flex flex-col transition-shadow hover:shadow-md"
                >
                  <CardHeader>
                    <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-accent">
                      <service.icon className="size-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-brand-navy">
                      {service.title}
                    </CardTitle>
                    <p className="text-2xl font-bold text-primary">
                      {service.price}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-sm leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="ghost" size="sm">
                      <Link href={service.href}>
                        Les mer
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild variant="outline" size="lg" className="min-h-11">
                <Link href="/tjenester">Se alle detaljer</Link>
              </Button>
            </div>
          </Container>
        </Section>

        {/* Process */}
        <Section variant="gray" id="prosess">
          <Container>
            <SectionHeader
              eyebrow="Prosess"
              title="Slik jobber vi"
              description="Fra første samtale til ferdig nettside — en enkel prosess i fire steg."
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="text-center">
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Pricing comparison */}
        <Section variant="white" id="priser">
          <Container>
            <SectionHeader
              eyebrow="Priser"
              title="Sammenlign pakker"
              description="Alle pakker inkluderer grunnleggende funksjoner. Oppgrader for mer avanserte løsninger."
            />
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
                    {comparisonRows.map(([feature, kick, vekst, komplett]) => (
                      <TableRow key={feature}>
                        <TableCell className="pl-6 font-medium">
                          {feature}
                        </TableCell>
                        <TableCell className="text-center">
                          <CheckCell included={kick} />
                        </TableCell>
                        <TableCell className="text-center">
                          <CheckCell included={vekst} />
                        </TableCell>
                        <TableCell className="text-center">
                          <CheckCell included={komplett} />
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50">
                      <TableCell className="pl-6 font-semibold">Pris</TableCell>
                      <TableCell className="text-center font-bold text-primary">
                        4 900 kr
                      </TableCell>
                      <TableCell className="text-center font-bold text-primary">
                        9 900 kr
                      </TableCell>
                      <TableCell className="text-center font-bold text-primary">
                        19 900 kr
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <div className="mt-8 text-center">
              <Button asChild size="lg" className="min-h-11">
                <Link href="/tjenester">Velg din pakke</Link>
              </Button>
            </div>
          </Container>
        </Section>

        {/* Testimonials */}
        <Section variant="gray" id="anmeldelser">
          <Container>
            <SectionHeader
              eyebrow="Anmeldelser"
              title="Hva kundene sier"
              description="Vi er stolte av å levere resultater som gjør en forskjell."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.author} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col pt-6">
                    <blockquote className="flex-1 italic leading-relaxed text-brand-navy">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <footer className="mt-6 border-t pt-4">
                      <cite className="not-italic">
                        <span className="block text-sm font-semibold text-brand-navy">
                          {t.author}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t.role}
                        </span>
                      </cite>
                    </footer>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="Klar for å vokse digitalt?"
          description="Ta kontakt i dag og få en gratis konsultasjon. Vi hjelper deg å finne den beste løsningen for din bedrift."
          primaryLabel="Send oss en melding"
          primaryHref="#kontakt"
          secondaryLabel="Kontaktside"
          secondaryHref="/kontakt"
        />

        {/* Contact */}
        <Section variant="white" id="kontakt">
          <Container>
            <div className="mx-auto max-w-xl">
              <SectionHeader
                title="Ta kontakt"
                description="Fyll ut skjemaet så tar vi kontakt innen 24 timer."
              />
              <ContactForm />
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
