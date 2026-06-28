import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import HeroVisual from "@/components/HeroVisual";
import PricingRow from "@/components/PricingRow";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";

const packages = [
  {
    name: "Kickstart",
    price: "4 900 kr",
    summary:
      "Enkel, profesjonell nettside for bedrifter som trenger å komme raskt på nett.",
    href: "/tjenester#kickstart",
  },
  {
    name: "Vekst",
    price: "9 900 kr",
    summary:
      "For bedrifter som vil ta flere henvendelser med SEO, skjema og bedre ytelse.",
    href: "/tjenester#vekst",
    featured: true,
  },
  {
    name: "Komplett",
    price: "19 900 kr",
    summary:
      "Skreddersydde funksjoner, booking eller e-handel — alt du trenger for å vokse.",
    href: "/tjenester#komplett",
  },
];

const steps = [
  {
    step: "01",
    title: "Kort samtale",
    body: "Vi kartlegger behov, mål og tidslinje på 20 minutter.",
  },
  {
    step: "02",
    title: "Forslag klart",
    body: "Du får struktur, innhold og designretning før vi bygger.",
  },
  {
    step: "03",
    title: "Bygg og QA",
    body: "Vi utvikler, tester mobil og ytelse, og justerer detaljer.",
  },
  {
    step: "04",
    title: "Lansering",
    body: "Nettsiden går live med opplæring og oppfølging.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero — asymmetric editorial split */}
        <section className="border-b border-border bg-brand-navy pt-28 lg:pt-36">
          <Container>
            <div className="editorial-grid items-center pb-16 lg:pb-24">
              <div className="lg:col-span-7 fade-in">
                <p className="eyebrow mb-5 text-slate-400">
                  Digitalbyrå · Norge
                </p>
                <h1 className="display-xl text-white">
                  Nettsider som{" "}
                  <span className="text-brand-warm">faktisk</span> skaper
                  henvendelser
                </h1>
                <p className="prose-width mt-6 text-lg leading-relaxed text-slate-300">
                  Vi hjelper lokale bedrifter med en tydelig digital profil —
                  levert på dager, ikke måneder.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="min-h-11 px-8">
                    <Link href="/kontakt">Book gratis samtale</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-11 border-white/25 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href="/tjenester">Se pakker og priser</Link>
                  </Button>
                </div>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-400">
                      Levering
                    </dt>
                    <dd className="mt-1 text-xl font-bold text-white">7 dager</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-400">
                      Kunder
                    </dt>
                    <dd className="mt-1 text-xl font-bold text-white">50+</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-400">
                      Lighthouse
                    </dt>
                    <dd className="mt-1 text-xl font-bold text-white">95+</dd>
                  </div>
                </dl>
              </div>
              <div className="lg:col-span-5">
                <HeroVisual />
              </div>
            </div>
          </Container>
        </section>

        {/* Packages — border rows, not card grid */}
        <Section variant="white" id="tjenester">
          <Container>
            <SectionHeader
              eyebrow="Pakker"
              title="Velg nivået som passer bedriften"
              description="Faste priser. Ingen skjulte kostnader. Personlig oppfølging inkludert."
            />
            <div className="border-b border-border">
              {packages.map((pkg) => (
                <PricingRow key={pkg.name} {...pkg} />
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/tjenester"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Sammenlign alle funksjoner
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Container>
        </Section>

        {/* Process — vertical timeline */}
        <Section variant="gray" id="prosess">
          <Container>
            <div className="editorial-grid">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Prosess"
                  title="Fra første samtale til lansering"
                  description="En enkel flyt uten unødvendige møter eller scope creep."
                  className="mb-0"
                />
              </div>
              <div className="lg:col-span-7">
                <ol className="space-y-0">
                  {steps.map((item, index) => (
                    <li
                      key={item.step}
                      className="grid gap-4 border-t border-border py-8 md:grid-cols-[4rem_1fr]"
                    >
                      <span className="text-sm font-bold tabular-nums text-primary">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-brand-navy">
                          {item.title}
                        </h3>
                        <p className="prose-width mt-2 text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                      {index < steps.length - 1 && null}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Container>
        </Section>

        {/* Single featured testimonial */}
        <Section variant="white">
          <Container>
            <div className="editorial-grid items-start">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-6">Kundeuttalelse</p>
                <blockquote className="display-lg font-medium leading-tight text-brand-navy">
                  &ldquo;Klar Digital leverte nettsiden vår på under en uke.
                  Profesjonelt, raskt og til en pris som faktisk ga mening.&rdquo;
                </blockquote>
              </div>
              <div className="lg:col-span-5 lg:pt-16">
                <p className="text-base font-semibold text-brand-navy">
                  Maria Hansen
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Daglig leder, Hansen Bakeri
                </p>
                <p className="prose-width mt-6 text-sm leading-relaxed text-muted-foreground">
                  Etter lansering fikk bakeriet flere henvendelser via nettsiden
                  allerede første måned — uten ekstra annonsering.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="Klar for en nettside du er stolt av?"
          description="Book en uforpliktende samtale. Vi svarer med anbefalt pakke og tidsplan."
          primaryLabel="Book samtale"
          primaryHref="/kontakt"
        />

        <Section variant="white" id="kontakt">
          <Container>
            <div className="editorial-grid">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Kontakt"
                  title="Fortell oss om bedriften din"
                  description="Vi svarer innen 24 timer med forslag til neste steg."
                  className="mb-0"
                />
              </div>
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
